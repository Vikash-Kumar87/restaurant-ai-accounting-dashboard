# Restaurant Accounting Dashboard

## Project Overview
Restaurant Accounting Dashboard is a modern SaaS-style frontend product UI built for restaurant finance operations.

It simulates a real fintech workflow with:
- executive-level revenue and cash visibility
- operational modules for Orders and Inventory
- analytics and reporting dashboards
- AI-inspired assistant features (forecasting, categorization, chatbot, business insights)

This project is frontend-only and uses local mock data (no backend).

## Tech Stack
- React.js (with TypeScript)
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React icons
- Vite

## Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Screenshots
Add your UI screenshots in a folder like `docs/screenshots/`, then update these links.

- Dashboard
  - ![Dashboard](docs/screenshots/dashboard.png)
- Orders
  - ![Orders](docs/screenshots/orders.png)
- Inventory
  - ![Inventory](docs/screenshots/inventory.png)
- Reports
  - ![Reports](docs/screenshots/reports.png)
- AI Assistant
  - ![AI Assistant](docs/screenshots/ai-assistant.png)

## AI Features
- AI Sales Forecast
  - 7-day predicted revenue visualization
  - confidence-style forecasting card and insight text
- AI Expense Categorization
  - rule-based text classification for accounting categories
  - confidence score with animated result panel
- AI Chat Assistant
  - floating chatbot with rule-based financial replies
  - typing animation simulation for assistant responses
- AI Business Insights
  - recommendation cards based on demand, inventory, and cost trends

## Future Improvements
- Integrate real backend APIs for orders, inventory, and accounting ledgers
- Add authentication and role-based access for admin/accountant/cashier
- Add persistent chat memory and LLM-backed assistant responses
- Add export options (CSV/PDF) for reports and tables
- Add real-time alerts and websocket-based live dashboard updates
- Optimize bundle with route-level code splitting and lazy-loaded charts
