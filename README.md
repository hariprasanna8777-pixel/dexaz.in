# Dexaz Studio — Website

This repository contains the frontend and backend for the Dexaz Studio marketing site. The frontend is a Vite + React + TypeScript project, and the backend is Node.js + Express with MongoDB.

## Quick start (local development)

### 1. Frontend Setup

```bash
git clone <REPO_URL>
cd dexaz.in-success-suite-main

# Copy example env file to create your local env
cp .env.example .env.local

# Install and run frontend
npm install
npm run dev
```

Frontend will be available at http://localhost:5173

### 2. Backend Setup (in a new terminal)

```bash
cd server

# Copy example env file and add your MongoDB connection string
cp .env.example .env

# Install and run backend
npm install
npm run dev
```

Backend will be available at http://localhost:5000/api

### Environment Variables

**Frontend (.env.local or .env):**
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Dexaz Studio
```

**Backend (server/.env):**
```
MONGODB_URI=mongodb+srv://hariprasanna8777_db_user:1liyBZsfG6KTKcd9@cluster0.ubsqtp1.mongodb.net/dexaz_studio
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Project structure (high level)

- `src/` — React frontend source
  - `components/` — page sections and shared UI primitives
  - `pages/` — page entry points
  - `lib/` — utilities (API calls, helpers)
  - `hooks/` — custom React hooks

- `server/` — Node.js/Express backend
  - `models/` — MongoDB schemas (Contact, User)
  - `controllers/` — request handlers
  - `routes/` — API endpoints
  - `index.js` — main server file

## API Endpoints

The backend provides the following endpoints:

- `POST /api/contacts` — Submit a contact form
- `GET /api/contacts` — Get all contact submissions
- `GET /api/contacts/:id` — Get a specific contact
- `PUT /api/contacts/:id` — Update a contact (status)
- `DELETE /api/contacts/:id` — Delete a contact

## Development notes

- The project uses a shared `Button` component at `src/components/ui/button.tsx` to keep CTAs consistent.
- Contact form submissions are sent to the backend and stored in MongoDB.
- Frontend calls the backend API via `src/lib/api.ts`.
- Navigation uses element ids and smooth scrolling.
- Keep accessibility in mind: add `aria-label` for icon-only links and use semantic elements.

## Deploy

### Frontend
This can be deployed to any static hosting platform (Netlify, Vercel, GitHub Pages, etc.):

```bash
npm run build
# Serve the dist/ directory
```

### Backend
Deploy to a Node.js hosting platform (Heroku, Railway, Render, DigitalOcean, etc.):

```bash
cd server
npm start
```

Ensure the `MONGODB_URI`, `PORT`, and `FRONTEND_URL` environment variables are set correctly on your hosting platform.

## Contributing

1. Create a branch for your change.
2. Make changes and run both dev servers locally.
3. Test the contact form and API integration.
4. Open a pull request with a short description of the change.
