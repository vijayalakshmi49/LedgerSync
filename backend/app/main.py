from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.api.upload import router as upload_router
from app.api.reconcile import router as reconcile_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="LedgerSync API",
    description="Automated Financial Reconciliation & Anomaly Detection Platform",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3002",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# API routes
app.include_router(upload_router)
app.include_router(reconcile_router)


@app.get("/")
async def root():
    return {
        "application": "LedgerSync",
        "status": "running"
    }