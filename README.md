# SupportDesk

SupportDesk is a full stack customer support ticket manager. The frontend is React, Vite, and React Router. The API uses Express and Mongoose, with MongoDB for ticket records.

## Run locally

Requirements: Node.js 20.19 or newer and npm. MongoDB Community Server is recommended for a persistent local database.

1. Install backend dependencies: `cd backend && npm install`.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`.
3. In a backend terminal, run `npm run dev`.
4. Install frontend dependencies in another terminal: `cd frontend && npm install`.
5. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL=http://localhost:5000/api`.
6. Run `npm run dev` in `frontend`. Open http://localhost:5173.

To run a local MongoDB without installing the Community Server, `cd backend && npm install && npm run db:start` downloads a MongoDB 4.4.29 server binary the first time and stores its database files in `backend/data/db`. It listens on port 27017 and uses the default URI in `.env.example`. Keep this command running in a separate terminal. The binary download is large on Windows; a preinstalled MongoDB or MongoDB Atlas URI avoids that download. The local runner needs no credentials.

For MongoDB Atlas, create a database user, allow the development machine's IP in Network Access, and copy the application's SRV connection string. Replace `<username>`, `<password>`, and `<database>` in `mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority`; URL-encode special characters in the username or password. Put that full value in `backend/.env` as `MONGODB_URI=...`. Never commit `.env` files.

Optional sample data: run `npm run seed` in the backend terminal. This clears the `tickets` collection in the configured database, then inserts three examples.

## Deploy to Render

The root `render.yaml` defines a Render Blueprint with a static React site and an Express API. It wires the frontend API URL and backend CORS origin automatically and includes a rewrite for React Router routes.

1. Create a MongoDB Atlas cluster and a database user with a strong password. In Atlas, add the database name `supportdesk` to the connection string and copy its `mongodb+srv://...` URI.
2. In Atlas Network Access, permit connections from the deployed API. If your hosting plan does not provide fixed outbound IPs, Atlas may require `0.0.0.0/0`; that allows connections from anywhere, so use a strong database password and least-privilege database user. Restrict the list to your host's egress addresses whenever available.
3. In Render, choose **New → Blueprint**, connect `khushisgr277-coder/supportdesk`, and use the `master` branch. Render reads `render.yaml` and creates the API and frontend services.
4. When prompted, set `MONGODB_URI` to the Atlas URI. Keep it in Render's environment settings; never put it in a committed `.env` file.
5. Wait for both services to show **Live**. Open the frontend's Render URL. The API health endpoint is `<API service URL>/api/health`.

Render's free web services spin down after 15 minutes without traffic and may take a short time to wake up on the next request. The static frontend remains served from Render's CDN.

## API

All endpoints are under `/api` and return JSON except successful deletes (204). Errors use `{ "message": "..." }`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | API and database status |
| POST | `/tickets` | Create; requires `title` and `description`; optional `priority` (`Low`, `Medium`, `High`) and `status` (`Open`, `In Progress`/`In-Progress`, `Resolved`) |
| GET | `/tickets?search=&status=&priority=&page=1&limit=10` | Search title/description, combine filters, paginate |
| GET | `/tickets/:id` | Read one ticket |
| PATCH | `/tickets/:id` | Update status and/or priority |
| PUT | `/tickets/:id` | Replace title, description, priority, and status |
| DELETE | `/tickets/:id` | Delete one ticket |
| GET | `/dashboard/stats` | Counts by status and five most recent database records |

Pagination returns `{ tickets, pagination: { page, limit, total, pages } }`. Ticket timestamps are `createdAt` and `updatedAt`; IDs are MongoDB ObjectIds.

## Project layout

- `frontend/src`: app routes, UI, styles, and API calls, including the one-click status cycle and loading/error states.
- `backend/src/server.js`: process startup and graceful shutdown.
- `backend/src/app.js`: Express app, middleware, and route mounting.
- `backend/src/models`, `controllers`, `services`, `routes`, `middleware`, and `config`: separated persistence, request handling, business logic, routing, validation/error handling, and MongoDB setup.
- `backend/src/seed.js`: optional sample records.
- `backend/src/local-db.js`: optional local MongoDB runner.
