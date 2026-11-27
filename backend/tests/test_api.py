import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr("app.db.DB_PATH", tmp_path / "test.db")
    from app.main import app

    with TestClient(app) as c:
        yield c


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_portfolio_shape(client):
    data = client.get("/api/portfolio").json()
    assert {"profile", "skills", "experience", "projects"} <= data.keys()
    assert data["profile"]["name"]
    assert "yearsOfExperience" in data["profile"]


def test_featured_filter(client):
    projects = client.get("/api/projects", params={"featured": True}).json()
    assert all(p["featured"] for p in projects)


def test_contact_ok(client):
    res = client.post(
        "/api/contact",
        json={"name": "Jane", "email": "jane@example.com", "message": "Hello there, nice site!"},
    )
    assert res.status_code == 201
    assert res.json()["ok"] is True


def test_contact_validation(client):
    res = client.post("/api/contact", json={"name": "J", "email": "bad", "message": "hi"})
    assert res.status_code == 422
