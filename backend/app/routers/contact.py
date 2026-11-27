import logging

from fastapi import APIRouter, status

from app.db import save_message
from app.models import ContactMessage, ContactResponse

router = APIRouter(tags=["contact"])
log = logging.getLogger(__name__)


@router.post(
    "/contact",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
)
def submit_contact(payload: ContactMessage) -> ContactResponse:
    if payload.website:
        # Honeypot triggered: pretend success so bots don't retry.
        log.info("Dropped spam contact message from %s", payload.email)
        return ContactResponse(ok=True, detail="Thanks! Your message was sent.")

    msg_id = save_message(
        payload.name.strip(),
        str(payload.email),
        payload.subject.strip(),
        payload.message.strip(),
    )
    log.info("Stored contact message #%s from %s", msg_id, payload.email)
    return ContactResponse(ok=True, detail="Thanks! Your message was sent.")
