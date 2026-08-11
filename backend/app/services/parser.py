import pandas as pd

REQUIRED_COLUMNS = [
    "transaction_id",
    "amount",
    "date"
]


def parse_csv(file_path):
    df = pd.read_csv(file_path)

    missing = [
        column
        for column in REQUIRED_COLUMNS
        if column not in df.columns
    ]

    if missing:
        raise ValueError(
            f"Missing columns: {', '.join(missing)}"
        )

    return df