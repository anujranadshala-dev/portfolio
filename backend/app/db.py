import sqlite3
from contextlib import closing
from datetime import UTC, datetime

from app.config import DB_PATH

SCHEMA = """
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
)
"""


def _connect() -> sqlite3.Connection:
    return sqlite3.connect(DB_PATH)


def init_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(_connect()) as conn, conn:
        conn.execute(SCHEMA)


def save_message(name: str, email: str, subject: str, message: str) -> int:
    with closing(_connect()) as conn, conn:
        cur = conn.execute(
            "INSERT INTO messages (name, email, subject, message, created_at) "
            "VALUES (?, ?, ?, ?, ?)",
            (name, email, subject, message, datetime.now(UTC).isoformat()),
        )
        return cur.lastrowid
