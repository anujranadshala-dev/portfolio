from functools import lru_cache

from fastapi import APIRouter

from app.config import DATA_FILE
from app.models import Portfolio, Project

router = APIRouter(tags=["portfolio"])


@lru_cache
def load_portfolio() -> Portfolio:
    return Portfolio.model_validate_json(DATA_FILE.read_text(encoding="utf-8"))


@router.get("/portfolio", response_model=Portfolio)
def get_portfolio() -> Portfolio:
    """Everything the site needs in a single request."""
    return load_portfolio()


@router.get("/projects", response_model=list[Project])
def get_projects(featured: bool | None = None) -> list[Project]:
    projects = load_portfolio().projects
    if featured is not None:
        projects = [p for p in projects if p.featured == featured]
    return projects
