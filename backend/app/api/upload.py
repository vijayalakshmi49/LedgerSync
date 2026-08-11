from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.parser import parse_csv
from app.database import SessionLocal
from app.models.transaction import Transaction
import os

router = APIRouter(
    prefix="/api/v1",
    tags=["Upload"]
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


def save_transactions(file_path, source):

    try:
        df = parse_csv(file_path)
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    db = SessionLocal()

    try:
        # Remove existing records for this source
        db.query(Transaction).filter(
            Transaction.source == source
        ).delete()

        db.commit()

        inserted = 0

        for _, row in df.iterrows():

            transaction = Transaction(
                transaction_id=str(row["transaction_id"]),
                amount=float(row["amount"]),
                transaction_date=str(row["date"]),
                source=source
            )

            db.add(transaction)
            inserted += 1

        db.commit()

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    finally:
        db.close()

    return inserted


@router.post("/upload/internal")
async def upload_internal(file: UploadFile = File(...)):

    if not file.filename.endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are allowed."
        )

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    inserted = save_transactions(file_path, "internal")

    return {
        "message": "Internal transactions uploaded successfully",
        "filename": file.filename,
        "rows_inserted": inserted
    }


@router.post("/upload/gateway")
async def upload_gateway(file: UploadFile = File(...)):

    if not file.filename.endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are allowed."
        )

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    inserted = save_transactions(file_path, "gateway")

    return {
        "message": "Gateway transactions uploaded successfully",
        "filename": file.filename,
        "rows_inserted": inserted
    }