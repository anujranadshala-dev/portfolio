# Portfolio

Personal portfolio website: an **Angular 22** frontend and a **Python FastAPI** backend.

```
portfolio/
├── frontend/              Angular 22 app (zoneless, standalone, signals)
│   ├── proxy.conf.json    dev proxy: /api → http://localhost:8000
│   └── src/app/
│       ├── core/          models, PortfolioService (httpResource), ThemeService
│       ├── layout/        header (nav + theme toggle), footer
│       ├── sections/      hero, about, skills, experience, projects, contact
│       └── shared/        icon component (inline SVG)
├── backend/               FastAPI app
│   ├── app/data/portfolio.json   ← ALL site content lives here
│   ├── app/routers/       /api/portfolio, /api/projects, /api/contact
│   ├── app/db.py          contact messages stored in SQLite
│   └── tests/             pytest
├── resume/                Resume source (content.js) + generated Word/PDF
└── .github/workflows/ci.yml      lint + test + build on every push/PR
```

## Updating the resume

1. Edit `resume/content.js`, then run `cd resume && npm install && npm run build`.
   This regenerates `Anuj-Rana-Resume.docx` and `resume.html`.
2. Print the PDF with Edge (no Word or LibreOffice needed):
   ```powershell
   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer `
     "--print-to-pdf=C:\portfolio\resume\Anuj-Rana-Resume.pdf" "file:///C:/portfolio/resume/resume.html"
   ```
3. Copy the PDF to `frontend/public/` so the website's **Résumé** button serves the new version.

Keep `resume/content.js` and `backend/app/data/portfolio.json` in sync.

## Run locally

**Backend** (terminal 1)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
fastapi dev app/main.py         # http://localhost:8000/docs
```

**Frontend** (terminal 2)

```bash
cd frontend
npm install
npm start                       # http://localhost:4200
```

## Editing your content

Edit `backend/app/data/portfolio.json` (profile, skills, experience, projects).
It is validated by the Pydantic models in `backend/app/models.py`, and the API returns camelCase JSON.

## API

| Method | Path                         | Description                          |
| ------ | ---------------------------- | ------------------------------------ |
| GET    | `/api/portfolio`             | All site content in one request      |
| GET    | `/api/projects?featured=true`| Projects, optionally filtered        |
| POST   | `/api/contact`               | Validated contact form → SQLite      |
| GET    | `/api/health`                | Health check                         |

Interactive docs: http://localhost:8000/docs

## Tests

```bash
cd backend  && pytest -q && ruff check .
cd frontend && npx ng test --watch=false
```

> **Windows note:** run frontend tests from a path with an uppercase drive letter
> (`C:\portfolio\frontend`, not `c:\portfolio\frontend`). Otherwise Vitest fails with
> "failed to find the runner".

## Contact form email

Every contact message is saved to SQLite **and** emailed to you through Gmail SMTP. Email is
skipped if no password is set, and the message is still saved.

1. Turn on **2-Step Verification** for your Google account.
2. Create an **App Password**: https://myaccount.google.com/apppasswords
3. Copy `backend/.env.example` to `backend/.env` and set `SMTP_USER`, `SMTP_PASSWORD`
   and `CONTACT_TO_EMAIL`. `.env` is git-ignored, so never commit it.
4. Restart the backend.

Reply-To is set to the visitor's address, so pressing **Reply** answers them directly.
Each visitor can send at most `CONTACT_RATE_LIMIT` messages per hour (default 5).

## Configuration

| Env var            | Default                 | Purpose                         |
| ------------------ | ----------------------- | ------------------------------- |
| `CORS_ORIGINS`     | `http://localhost:4200` | Comma-separated allowed origins |
| `PORTFOLIO_DB_PATH`| `backend/messages.db`   | SQLite file for contact messages|
