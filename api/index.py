"""Vercel entrypoint: exposes the FastAPI app in backend/ as a single serverless function.

vercel.json rewrites every /api/* request here; FastAPI then routes it normally.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))

from app.main import app

__all__ = ["app"]
