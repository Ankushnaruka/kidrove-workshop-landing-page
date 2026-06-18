# Kidrove Workshop Landing Page

This repository contains a workshop landing page frontend and a small Express backend for handling registration enquiries.

## Project Structure

- `frontend` - React + TypeScript + Vite landing page
- `backend` - Express.js API with optional MongoDB persistence

## Features

- Registration form connected to the backend
- `POST /api/enquiry` endpoint with validation
- Optional MongoDB storage for enquiries
- Request logging to console and MongoDB
- Optional keep-alive cron job

## Frontend

Location: `frontend`

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Frontend API base URL

The frontend uses:

- `VITE_API_BASE_URL` if it is provided
- otherwise it calls `/api/enquiry` on the same origin

For local development, Vite proxies `/api` requests to `http://localhost:5000`.

## Backend

Location: `backend`

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Start in production

```bash
npm start
```

### Environment variables

Create a `.env` file in `backend` using the values below:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
MONGO_URI=
KEEP_ALIVE_URL=
KEEP_ALIVE_CRON=*/10 * * * *
```

### API endpoints

#### `GET /api/health`

Returns basic health information.

Example response:

```json
{
  "ok": true,
  "mongoConnected": true
}
```

#### `POST /api/enquiry`

Accepts registration form data.

Example request body:

```json
{
  "name": "Aarav Sharma",
  "email": "parent@example.com",
  "phone": "+91 98765 43210"
}
```

Success response:

```json
{
  "success": true,
  "message": "Enquiry received successfully.",
  "data": {
    "name": "Aarav Sharma",
    "email": "parent@example.com",
    "phone": "+91 98765 43210"
  }
}
```

Validation error response:

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "phone": "A valid phone number with 10 to 15 digits is required."
  }
}
```

## MongoDB

MongoDB is optional.

- If `MONGO_URI` is set and the database connects successfully, enquiries are saved.
- Request logs are also stored in MongoDB.
- If `MONGO_URI` is not set or the connection fails, the API still runs without persistence.

Example:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/kidrove?retryWrites=true&w=majority
```

## Keep-Alive Cron

If your hosting platform idles the backend, you can configure:

- `KEEP_ALIVE_URL`
- `KEEP_ALIVE_CRON`

Example:

```env
KEEP_ALIVE_URL=https://your-backend-url/api/health
KEEP_ALIVE_CRON=*/10 * * * *
```

Note: internal cron only works while the process is already running. Fully sleeping platforms may still need an external uptime service.

## Development Flow

1. Start the backend from `backend`
2. Start the frontend from `frontend`
3. Submit the registration form
4. The frontend posts to `/api/enquiry`
5. The backend validates, logs, and optionally saves the enquiry

## Deployment Notes

- Backend build command: `npm install`
- Backend start command: `npm start`
- Frontend build command: `npm run build`

If you deploy the frontend and backend separately, set `VITE_API_BASE_URL` in the frontend environment to your backend URL.
