import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

DATA_FILE = BASE_DIR / "data" / "portfolio.json"
DB_PATH = Path(os.getenv("PORTFOLIO_DB_PATH", BASE_DIR.parent / "messages.db"))

# Comma-separated list of origins allowed to call the API from a browser.
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")
    if o.strip()
]
