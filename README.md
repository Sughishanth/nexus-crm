# Nexus CRM — Enterprise CRM System

A full-stack Enterprise CRM for managing Leads, Customers, and Deals.

- **`CRM.API/`** — .NET 8 Web API backend (JWT auth, EF Core + PostgreSQL, Repository pattern)
- **`crm-frontend/`** — React + Vite frontend (React Router, Axios, Recharts)

## Quick start

### 1. Backend
```bash
cd CRM.API
dotnet restore
# Update appsettings.json with your PostgreSQL connection string
dotnet ef migrations add InitialCreate   # skip if Migrations/ already has one
dotnet ef database update
dotnet run
```
See `CRM.API/README.md` for full setup details and the API endpoint table.

### 2. Frontend
```bash
cd crm-frontend
npm install
# Confirm API_BASE_URL in src/utils/constants.js matches your backend's URL
npm run dev
```
See `crm-frontend/README.md` for more details.

### 3. Use it
Open the frontend (`http://localhost:5173`), register an account, then:
Lead → Convert to Customer → Create Deal → check Dashboard.

## Tech stack
| Layer | Tech |
|---|---|
| Backend | .NET 8, EF Core, Npgsql (PostgreSQL), JWT auth |
| Frontend | React 18, Vite, React Router, Axios, Recharts |
| Database | PostgreSQL |

## Project structure
```
CRM Project/
├── CRM.API/          → backend (see its own README for API docs)
└── crm-frontend/      → frontend (see its own README for app structure)
```
