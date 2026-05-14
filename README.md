# Expense Tracker

A full-stack expense tracking web application built with Node.js, Express, PostgreSQL, and React.

![Expense Tracker Screenshot](screenshot.png)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| HTTP Client | Axios |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Environment | dotenv |

---

## Features

- Add expenses with amount, category, date, and note
- Filter expenses by category and date range
- Summary cards showing total spent per category
- Input validation on both client and server
- Global error handling — no raw database errors exposed
- REST API with proper HTTP status codes

---

## Project Structure

```
Expense Tracker/
├── server/                  # Backend
│   ├── src/
│   │   ├── controllers/
│   │   │   └── expenses.controller.js
│   │   ├── db/
│   │   │   └── index.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   └── expenses.routes.js
│   │   └── index.js
│   ├── .env
│   └── package.json
└── client/                  # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── ExpenseForm.jsx
    │   │   ├── ExpenseFilters.jsx
    │   │   ├── ExpenseTable.jsx
    │   │   └── SummaryCards.jsx
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd expense-tracker
```

### 2. Database setup

Open `psql` and run:

```sql
CREATE DATABASE expense_tracker;
\c expense_tracker

CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  category VARCHAR(50) NOT NULL CHECK (category IN ('food', 'transport', 'utilities', 'entertainment', 'other')),
  note TEXT,
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3. Backend setup

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```
PORT=3000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/expense_tracker
```

Start the server:

```bash
npm run dev
```

### 4. Frontend setup

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses (supports `?category`, `?from`, `?to`) |
| GET | `/api/expenses/summary` | Get total spent per category |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

### Example POST body

```json
{
  "amount": 45.50,
  "category": "food",
  "note": "Lunch",
  "date": "2026-05-15"
}
```

### Valid categories

`food` · `transport` · `utilities` · `entertainment` · `other`

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port the Express server runs on (default: 3000) |
| `DATABASE_URL` | PostgreSQL connection string |

---

## Author

Tejas Kalla
