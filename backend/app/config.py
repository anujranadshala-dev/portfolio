import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent

# Local secrets live in backend/.env (git-ignored). On a host, set real env vars instead.
load_dotenv(BASE_DIR.parent / ".env")

DATA_FILE = BASE_DIR / "data" / "portfolio.json"

# Comma-separated list of origins allowed to call the API from a browser.
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")
    if o.strip()
]

# --- Contact form email (SMTP). The form returns an error until these are set. ---
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_STARTTLS = os.getenv("SMTP_STARTTLS", "true").lower() != "false"  # false only for local test servers
SMTP_USER = os.getenv("SMTP_USER", "")
# Google shows app passwords as "abcd efgh ijkl mnop"; the spaces are only for display.
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "").replace(" ", "")
CONTACT_TO_EMAIL = os.getenv("CONTACT_TO_EMAIL", "")

# Max contact messages per visitor (IP) per hour. Best-effort on serverless hosts:
# each new instance starts with a fresh count.
CONTACT_RATE_LIMIT = int(os.getenv("CONTACT_RATE_LIMIT", "5"))
