# The Last Mind | آخرین ذهن

A story-driven puzzle adventure built as an Eitaa Mini App.

## Repository structure

This repository is a monorepo: frontend, backend, game content, and project documentation live together.

### Team ownership

| Owner | Primary folders | Responsibility |
|---|---|---|
| Project lead (you) | `frontend/src/game/`, `backend/`, `frontend/src/app/`, `shared/` | Core game rules, stage flow, state, progression, API/backend, integration |
| Saeed | `content/`, `docs/game-design/` | Puzzle content, puzzle explanations, difficulty, per-puzzle time/score metadata, boss puzzle concepts, narrative content |
| Amirhossein | `frontend/src/ui/`, `frontend/src/styles/`, `frontend/public/assets/` | UI screens/components, styling, visual assets, responsive layout and animation |

**Important:** Ownership is about the primary area of work, not permission enforcement. Git branches do not technically prevent a contributor from editing another folder. Use pull-request review and the rules in `CONTRIBUTING.md`.

## Technology

- Frontend: React + TypeScript + Vite
- Backend: Python + FastAPI
- Initial content: JSON files under `content/`
- Database: not wired in this starter scaffold; PostgreSQL can be introduced when backend persistence is implemented.

## Getting started

### Frontend

Requirements: Node.js 20+ and npm.

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL.

### Backend

Requirements: Python 3.11+.

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

API health check: `http://127.0.0.1:8000/health`
API docs: `http://127.0.0.1:8000/docs`

## Environment

Copy `backend/.env.example` to `backend/.env` when backend settings are needed.
Do not commit real secrets or credentials.

## Development rule

Do not work directly on `main`. Create a feature branch, keep changes focused, pull the latest `main` before starting, and open a pull request when ready.

Suggested branches:

- `feature/game-core` — project lead
- `feature/puzzle-content` — Saeed
- `feature/game-ui` — Amirhossein

## Integration contract

- Puzzle content is authored in `content/puzzles/` and validated against the TypeScript/Python data contracts before use.
- UI components in `frontend/src/ui/` should receive data and callbacks through props. They should not independently implement game rules.
- Game rules belong in `frontend/src/game/` and authoritative validation belongs in `backend/`.
- Shared interfaces and constants belong in `shared/`. Changes there require coordination with the project lead.
- Do not import files across ownership boundaries using fragile relative paths. Use the agreed aliases or public exports.

See `docs/architecture/BOUNDARIES.md` and `CONTRIBUTING.md`.
