from app.database import SessionLocal
from app.models.transaction import Transaction


def reconcile_transactions():

    db = SessionLocal()

    internal = db.query(Transaction).filter(
        Transaction.source == "internal"
    ).all()

    gateway = db.query(Transaction).filter(
        Transaction.source == "gateway"
    ).all()

    gateway_dict = {}

    for txn in gateway:
        gateway_dict[txn.transaction_id] = txn

    matched = []
    amount_mismatch = []
    missing_in_gateway = []

    for txn in internal:

        if txn.transaction_id in gateway_dict:

            g = gateway_dict[txn.transaction_id]

            if txn.amount == g.amount:
                matched.append(txn.transaction_id)
            else:
                amount_mismatch.append(txn.transaction_id)

        else:
            missing_in_gateway.append(txn.transaction_id)

    db.close()

    return {
        "matched": matched,
        "amount_mismatch": amount_mismatch,
        "missing_in_gateway": missing_in_gateway
    }