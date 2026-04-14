# Budget1 — Logiciel de Suivi Budgétaire Intelligent (Sénégal & UEMOA)

Ce dépôt contient une implémentation **MVP complète et extensible** alignée sur le cahier des charges “Suivi budgétaire intelligent — Édition Sénégal & UEMOA — v3.0 (Avril 2026)”.

## Démarrage (local)

Prérequis:
- Option A: Docker Desktop (recommandé)
- Option B: sans Docker (Windows) via PowerShell

Lancer:

```bash
docker compose up --build
```

Accès:
- Frontend: `http://localhost:5173`
- API (Swagger): `http://localhost:8000/docs`

Identifiants de démo (seed):
- admin@budget.local / Admin123!

## Structure

- `backend/`: API FastAPI + PostgreSQL (SQLAlchemy/Alembic), RBAC, workflow, audit immuable, exports, IA baseline
- `frontend/`: PWA React/TypeScript + Tailwind + i18n (fr/wolof/en)

## Démarrage sans Docker (Windows)

Backend:

```powershell
cd backend
.\dev.ps1
```

Frontend:

```powershell
cd frontend
.\dev.ps1
```

