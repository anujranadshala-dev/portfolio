import logging
import smtplib
import ssl
from email.message import EmailMessage

from app import config

log = logging.getLogger(__name__)


def email_enabled() -> bool:
    return bool(config.SMTP_USER and config.SMTP_PASSWORD and config.CONTACT_TO_EMAIL)


def _one_line(text: str) -> str:
    """Collapse whitespace so user input can't break email headers."""
    return " ".join(text.split())


def build_contact_email(name: str, email: str, subject: str, message: str) -> EmailMessage:
    msg = EmailMessage()
    topic = _one_line(subject) or "New message"
    msg["Subject"] = f"[Portfolio] {topic} (from {_one_line(name)})"[:200]
    msg["From"] = config.SMTP_USER  # Gmail only sends as the logged-in account
    msg["To"] = config.CONTACT_TO_EMAIL
    msg["Reply-To"] = email  # hit "Reply" to answer the visitor directly
    msg.set_content(
        f"New message from your portfolio contact form\n\n"
        f"Name:    {name}\n"
        f"Email:   {email}\n"
        f"Subject: {subject or '-'}\n\n"
        f"{message}\n"
    )
    return msg


def send_contact_email(name: str, email: str, subject: str, message: str) -> None:
    """Runs as a background task: never raises, only logs."""
    if not email_enabled():
        log.warning("Email not configured (see backend/.env.example); message saved to DB only.")
        return
    msg = build_contact_email(name, email, subject, message)
    try:
        with smtplib.SMTP(config.SMTP_HOST, config.SMTP_PORT, timeout=15) as smtp:
            smtp.ehlo()
            if config.SMTP_STARTTLS:
                smtp.starttls(context=ssl.create_default_context())
                smtp.ehlo()  # features must be re-read after switching to TLS
            if smtp.has_extn("auth"):  # Gmail always requires login; local test servers don't
                smtp.login(config.SMTP_USER, config.SMTP_PASSWORD)
            smtp.send_message(msg)
        log.info("Contact email sent to %s", config.CONTACT_TO_EMAIL)
    except Exception:
        log.exception("Failed to send contact email (message is still saved in the DB)")
