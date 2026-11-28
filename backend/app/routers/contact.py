import logging
import time
from collections import defaultdict, deque

from fastapi import APIRouter, HTTPException, Request, status

from app import config
from app.mailer import send_contact_email
from app.models import ContactMessage, ContactResponse

router = APIRouter(tags=["contact"])
log = logging.getLogger(__name__)

WINDOW_SECONDS = 3600
_recent: dict[str, deque[float]] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    # Behind Vercel's proxy the real visitor IP is the first entry of X-Forwarded-For.
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _check_rate_limit(ip: str) -> None:
    """Simple in-memory limiter: protects your inbox from floods."""
    now = time.monotonic()
    hits = _recent[ip]
    while hits and now - hits[0] > WINDOW_SECONDS:
        hits.popleft()
    if len(hits) >= config.CONTACT_RATE_LIMIT:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many messages. Please try again later or email me directly.",
        )
    hits.append(now)


@router.post(
    "/contact",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
)
def submit_contact(payload: ContactMessage, request: Request) -> ContactResponse:
    if payload.website:
        # Honeypot triggered: pretend success so bots don't retry.
        log.info("Dropped spam contact message")
        return ContactResponse(ok=True, detail="Thanks! Your message was sent.")

    _check_rate_limit(_client_ip(request))

    # No database: the email IS the record, so send it before replying and
    # tell the visitor if it fails (they can then email directly).
    try:
        send_contact_email(
            payload.name.strip(),
            str(payload.email),
            payload.subject.strip(),
            payload.message.strip(),
        )
    except Exception:
        log.exception("Failed to send contact email")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Sorry, your message couldn't be sent. Please email me directly.",
        ) from None

    return ContactResponse(ok=True, detail="Thanks! Your message was sent.")
