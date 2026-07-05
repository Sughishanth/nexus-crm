# Nexus CRM — Frontend

A React + Vite frontend for the Enterprise CRM system, matching the `CRM.API` backend (Auth, Leads, Customers, Deals, Dashboard).

## Stack
- React 18 + Vite
- React Router v6
- Axios (with JWT interceptor + auto-logout on 401)
- Recharts (dashboard charts)
- Plain CSS design system (`src/styles.css`) — no CSS framework dependency

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Point the frontend at your API**
   Open `src/utils/constants.js` and set `API_BASE_URL` to match your running CRM.API instance, e.g.:
   ```js
   export const API_BASE_URL = 'https://localhost:5101/api';
   ```
   (Match the port shown in your backend's `launchSettings.json` / terminal output when you run it.)

3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:5173`.

## If you hit CORS or SSL errors
- The backend already has `AllowAll` CORS enabled for development, so cross-origin requests from `localhost:5173` should work out of the box.
- If your backend runs on `https://localhost:5101` with a self-signed dev certificate, your browser may block requests until you trust it once — visit the API's Swagger URL directly in the browser and accept the certificate warning, or run `dotnet dev-certs https --trust` on the backend machine.

## App structure

- `api/` — one file per resource, all requests go through `api/axios.js` (attaches the JWT automatically, redirects to `/login` on 401)
- `context/AuthContext.jsx` + `hooks/useAuth.js` — auth state, login/register/logout
- `components/common/ProtectedRoute.jsx` — guards all authenticated routes
- `layouts/MainLayout.jsx` — sidebar + navbar shell wrapping every protected page
- `routes/AppRoutes.jsx` — all route definitions
- `pages/` — one folder per feature area, each with list/create/edit pages

## Login flow
1. Go to `/register` to create the first user (this hits `POST /api/auth/register` on your backend).
2. You're redirected straight into the dashboard — the JWT is stored and attached to every subsequent request.
3. Use `/login` for returning sessions.

## Typical flow to test end-to-end
1. Register/login.
2. Create a Lead.
3. Convert the Lead to a Customer (button in the Leads table).
4. Create a Deal against that Customer.
5. Check the Dashboard — stats and charts should update to reflect the new data.
