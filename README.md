# Health Tracker

Full‑stack app with a Node/Express + MySQL backend and a React frontend.

## Project structure

- `backend/` — Express API (Sequelize, JWT, Nodemailer)
- `frontend/` — React app (CRA), Axios, React Router
- `database/` — SQL schema (`schema.sql`)

## Prerequisites

- Node.js 18+ and npm
- MySQL 8+ running locally

## Setup

1) Create the database and tables

- Import `database/schema.sql` into MySQL (or run its contents in your MySQL client).

2) Configure environment

Create `backend/.env` (see `backend/.env.example`):

```
PORT=5000
FRONTEND_URL=http://localhost:3000

DB_HOST=localhost
DB_NAME=health_tracker
DB_USER=root
DB_PASSWORD=your_password

JWT_SECRET=replace_me

# Email (optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your@gmail.com
EMAIL_PASSWORD=app_password
EMAIL_VERIFY=false
```

For the frontend (optional), create `frontend/.env` (see `frontend/.env.example`):

```
REACT_APP_API_URL=http://localhost:5000
```

3) Install dependencies

- Backend:
	- from `backend/`: `npm install`
- Frontend:
	- from `frontend/`: `npm install`

## Run

- Start backend (port 5000): from `backend/`
	- `npm run dev` (auto‑restart) or `npm start`

- Start frontend (port 3000): from `frontend/`
	- `npm start`

The CRA dev proxy at `frontend/src/setupProxy.js` forwards `/api` calls to `http://localhost:5000`.

## Notes

- The backend uses env‑based config (`backend/config/config.js`). The legacy `backend/config/config.json` is ignored by Git; prefer using `.env` instead.
- If port 5000 is in use, stop the conflicting process.
- If you don’t configure email, keep `EMAIL_VERIFY=false` to avoid SMTP startup noise.

## Scripts

- Backend:
	- `npm start` — run server
	- `npm run dev` — run with nodemon
- Frontend:
	- `npm start` — run dev server

