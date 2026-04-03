# Finance Dashboard UI

A clean and interactive finance dashboard built for tracking personal financial activity. Includes an overview of balance and spending, a full transactions explorer, and an insights section — all powered by mock data with no backend required.

## Setup & Run

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Dashboard
- Summary cards — Total Balance, Total Income, Total Expenses
- Monthly area chart showing income vs expenses trend
- Donut chart showing category-wise spending breakdown
- Recent transactions preview with quick navigation

### Transactions
- Table with Date, Description, Category, Type, and Amount columns
- Search by description keyword
- Filter by transaction type (Income / Expense) and category
- Sort by date or amount
- Scrollable with sticky table header
- Admin role can add new transactions via a modal form

### Insights
- Savings rate based on income vs total expenses
- Top spending category
- Month-over-month expense comparison with percentage change
- Biggest single expense
- Category-wise spending progress bars
- Top 3 biggest expenses with ranking

### Role-Based UI
Use the **Role** dropdown in the top bar to switch between:
- **Viewer** — read-only, no add controls shown
- **Admin** — "+ Add Transaction" button appears to add new entries

### Dark Mode
Toggle via the moon/sun icon in the top-right corner.

## Tech Stack

- **React + Vite** — UI and build tooling
- **Tailwind CSS** — utility-first styling and dark mode
- **Recharts** — area chart and donut chart
- **Lucide React** — icons

## Approach

State is managed entirely with React's built-in `useState` — no external library needed. All data is defined in `src/data.js` as a static array of 25+ transactions across 3 months.

The role-based UI is simulated on the frontend using a simple state toggle — no backend or auth logic required, as per the assignment scope.

## Project Structure

```
frontend/
├── src/
│   ├── data.js                  # Mock transactions data
│   ├── App.jsx                  # Root component, all state lives here
│   └── components/
│       ├── Sidebar.jsx          # Left navigation
│       ├── Header.jsx           # Top bar (role + dark mode)
│       ├── SummaryCards.jsx     # Balance, income, expense cards
│       ├── BalanceChart.jsx     # Monthly area chart
│       ├── SpendingChart.jsx    # Category donut chart
│       ├── Transactions.jsx     # Transactions table + filters
│       ├── Insights.jsx         # Spending stats and breakdown
│       └── AddModal.jsx         # Add transaction modal (admin)
├── index.html
├── vite.config.js
└── package.json
```
