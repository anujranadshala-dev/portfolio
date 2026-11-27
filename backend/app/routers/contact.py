import logging
import time
from collections import defaultdict, deque

from fastapi import APIRouter, BackgroundTasks, HTTPException, Request, status

from app import config
from app.db import save_message
from app.mailer import send_contact_email
from app.models import ContactMessage, ContactResponse

router = APIRouter(tags=["contact"])
log = logging.getLogger(__name__)

WINDOW_SECONDS = 3600
_recent: dict[str, deque[float]] = defaultdict(deque)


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
def submit_contact(
    payload: ContactMessage, request: Request, background: BackgroundTasks
) -> ContactResponse:
    if payload.website:
        # Honeypot triggered: pretend success so bots don't retry.
        log.info("Dropped spam contact message from %s", payload.email)
        return ContactResponse(ok=True, detail="Thanks! Your message was sent.")

    _check_rate_limit(request.client.host if request.client else "unknown")

    name, email = payload.name.strip(), str(payload.email)
    subject, message = payload.subject.strip(), payload.message.strip()

    msg_id = save_message(name, email, subject, message)
    log.info("Stored contact message #%s from %s", msg_id, email)

    # Sent after the response goes out, so the visitor doesn't wait on SMTP.
    background.add_task(send_contact_email, name, email, subject, message)
    return ContactResponse(ok=True, detail="Thanks! Your message was sent.")
