from typing import ClassVar

import pytest
from fastapi.testclient import TestClient

VALID = {"name": "Jane", "email": "jane@example.com", "message": "Hello there, nice site!"}


@pytest.fixture
def sent(monkeypatch):
    """Capture emails instead of sending them (tests must never hit real SMTP)."""
    calls = []
    monkeypatch.setattr(
        "app.routers.contact.send_contact_email", lambda *args: calls.append(args)
    )
    return calls


@pytest.fixture
def client(sent):
    from app.main import app
    from app.routers import contact

    contact._recent.clear()
    with TestClient(app) as c:
        yield c


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_portfolio_shape(client):
    data = client.get("/api/portfolio").json()
    assert {"profile", "skills", "experience", "projects", "education"} <= data.keys()
    assert data["profile"]["name"]
    assert "yearsOfExperience" in data["profile"]


def test_featured_filter(client):
    projects = client.get("/api/projects", params={"featured": True}).json()
    assert all(p["featured"] for p in projects)


def test_contact_ok_sends_email(client, sent):
    res = client.post("/api/contact", json={**VALID, "subject": "Job offer"})
    assert res.status_code == 201
    assert res.json()["ok"] is True
    assert sent == [("Jane", "jane@example.com", "Job offer", "Hello there, nice site!")]


def test_contact_honeypot_sends_nothing(client, sent):
    res = client.post("/api/contact", json={**VALID, "website": "spam.example"})
    assert res.status_code == 201
    assert sent == []


def test_contact_validation(client, sent):
    res = client.post("/api/contact", json={"name": "J", "email": "bad", "message": "hi"})
    assert res.status_code == 422
    assert sent == []


def test_contact_email_failure_is_reported(client, monkeypatch):
    def boom(*args):
        raise OSError("SMTP down")

    monkeypatch.setattr("app.routers.contact.send_contact_email", boom)
    res = client.post("/api/contact", json=VALID)
    assert res.status_code == 503
    assert "email me directly" in res.json()["detail"]


def test_rate_limit_uses_forwarded_ip(client, monkeypatch):
    monkeypatch.setattr("app.config.CONTACT_RATE_LIMIT", 1)
    a = {"X-Forwarded-For": "1.1.1.1, 10.0.0.1"}
    b = {"X-Forwarded-For": "2.2.2.2, 10.0.0.1"}
    assert client.post("/api/contact", json=VALID, headers=a).status_code == 201
    assert client.post("/api/contact", json=VALID, headers=a).status_code == 429
    assert client.post("/api/contact", json=VALID, headers=b).status_code == 201


def test_contact_rate_limit(client, monkeypatch):
    monkeypatch.setattr("app.config.CONTACT_RATE_LIMIT", 2)
    codes = [client.post("/api/contact", json=VALID).status_code for _ in range(3)]
    assert codes == [201, 201, 429]


def test_email_headers_are_safe(monkeypatch):
    from app import mailer

    monkeypatch.setattr("app.config.SMTP_USER", "me@gmail.com")
    monkeypatch.setattr("app.config.CONTACT_TO_EMAIL", "me@gmail.com")
    msg = mailer.build_contact_email(
        "Eve\nBcc: victim@example.com", "eve@example.com", "Hi\r\nthere", "Body"
    )
    assert msg["Bcc"] is None
    assert "\n" not in msg["Subject"]
    assert msg["Reply-To"] == "eve@example.com"
    assert msg["From"] == "me@gmail.com"


class FakeGmail:
    """Mimics smtplib.SMTP talking to Gmail: AUTH only advertised after EHLO over TLS."""

    calls: ClassVar[list[str]] = []

    def __init__(self, *args, **kwargs):
        self.features: dict = {}
        self.tls = False
        FakeGmail.calls = []

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    def ehlo(self):
        FakeGmail.calls.append("ehlo")
        self.features = {"auth": "LOGIN PLAIN"} if self.tls else {"starttls": ""}

    def starttls(self, context=None):
        FakeGmail.calls.append("starttls")
        self.tls, self.features = True, {}  # like smtplib: features reset after TLS

    def has_extn(self, name):
        return name in self.features

    def login(self, user, password):
        FakeGmail.calls.append("login")

    def send_message(self, msg):
        if "login" not in FakeGmail.calls:
            raise AssertionError("530 Authentication Required")
        FakeGmail.calls.append("send")


def test_send_logs_in_to_gmail_before_sending(monkeypatch):
    from app import mailer

    monkeypatch.setattr("app.config.SMTP_USER", "me@gmail.com")
    monkeypatch.setattr("app.config.SMTP_PASSWORD", "abcdabcdabcdabcd")
    monkeypatch.setattr("app.config.CONTACT_TO_EMAIL", "me@gmail.com")
    monkeypatch.setattr("app.config.SMTP_STARTTLS", True)
    monkeypatch.setattr("smtplib.SMTP", FakeGmail)
    mailer.send_contact_email("Jane", "jane@example.com", "Hi", "Hello there")
    assert FakeGmail.calls == ["ehlo", "starttls", "ehlo", "login", "send"]


def test_send_fails_loudly_when_not_configured(monkeypatch):
    from app import mailer

    monkeypatch.setattr("app.config.SMTP_PASSWORD", "")
    monkeypatch.setattr("smtplib.SMTP", lambda *a, **k: pytest.fail("should not connect"))
    with pytest.raises(mailer.EmailNotConfiguredError):
        mailer.send_contact_email("Jane", "jane@example.com", "", "Hello there")
