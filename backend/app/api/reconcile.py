from fastapi import APIRouter
from app.services.engine import reconcile_transactions

router = APIRouter(
    prefix="/api/v1",
    tags=["Reconciliation"]
)

@router.get("/reconcile")
def reconcile():
    return reconcile_transactions()