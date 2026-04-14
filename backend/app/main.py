from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.settings import settings
from app.db import init_db
from app.routers import health, auth, budget, audit, procurement, revenue, admin, ai, exports, kpi


app = FastAPI(
    title="Budget1 API",
    version="0.1.0",
    openapi_url="/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.cors_origins.split(",") if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def _startup() -> None:
    init_db()


app.include_router(health.router)
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(budget.router, prefix="/budget")
app.include_router(audit.router, prefix="/audit")
app.include_router(procurement.router, prefix="/procurement")
app.include_router(revenue.router, prefix="/revenue")
app.include_router(admin.router, prefix="/admin")
app.include_router(ai.router, prefix="/ai")
app.include_router(exports.router, prefix="/exports")
app.include_router(kpi.router, prefix="/kpi")

