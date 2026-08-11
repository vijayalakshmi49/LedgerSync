from sqlalchemy import Column, Integer, String, Float, UniqueConstraint

from app.database import Base


class Transaction(Base):
    __tablename__ = "transactions"

    __table_args__ = (
        UniqueConstraint(
            "transaction_id",
            "source",
            name="uix_transaction_source"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    transaction_id = Column(String, index=True)

    amount = Column(Float)

    transaction_date = Column(String)

    source = Column(String)