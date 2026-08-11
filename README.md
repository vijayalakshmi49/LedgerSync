# LedgerSync

## Automated Financial Reconciliation & Anomaly Detection Platform

LedgerSync is a web-based financial reconciliation system that compares internal transaction records with gateway transaction records and automatically identifies matched transactions, amount mismatches, and transactions missing from the gateway.

## Features

- Upload Internal transaction CSV files
- Upload Gateway transaction CSV files
- Automated transaction reconciliation
- Identify matched transactions
- Detect amount mismatches
- Detect transactions missing in the gateway
- REST API using FastAPI
- Interactive dashboard
- SQLite database for transaction storage
- Swagger UI for API testing

## Tech Stack

### Backend

- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pandas
- Uvicorn

### Frontend

- React
- Next.js
- Axios
- JavaScript
- HTML/CSS

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Swagger UI

## How It Works

1. Select the Internal transaction CSV file.
2. Upload the Internal CSV through the dashboard.
3. Select the Gateway transaction CSV file.
4. Upload the Gateway CSV.
5. Run the reconciliation process.
6. LedgerSync compares the transactions.
7. The reconciliation engine categorizes transactions into:
   - Matched
   - Amount Mismatch
   - Missing in Gateway
8. The results are displayed on the dashboard.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/upload/internal` | Upload Internal transactions |
| POST | `/api/v1/upload/gateway` | Upload Gateway transactions |
| GET | `/api/v1/reconcile` | Run reconciliation |

## Example Reconciliation Result

```json
{
  "matched": [
    "TXN001",
    "TXN004"
  ],
  "amount_mismatch": [
    "TXN002"
  ],
  "missing_in_gateway": [
    "TXN003",
    "TXN005"
  ]
}
```

## Running the Backend

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Start the FastAPI server:

```bash
python -m uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

## Running the Frontend

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Then open the localhost URL shown in the terminal.

## Project Structure

```text
LedgerSync/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── upload.py
│   │   │   └── reconcile.py
│   │   ├── models/
│   │   ├── services/
│   │   ├── database.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── styles/
│   ├── package.json
│   └── tailwind.config.js
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Project Purpose

LedgerSync reduces the manual effort involved in comparing large numbers of financial transactions and helps identify reconciliation issues quickly.

## Future Enhancements

- Authentication and user management
- Export reconciliation reports
- Advanced anomaly detection
- Transaction filtering and search
- PostgreSQL database support
- Cloud deployment

## Project Status

Completed portfolio project demonstrating full-stack development, REST API development, database integration, CSV processing, and automated financial transaction reconciliation.