# Server

Simple Express + SQLite API.

## Setup

1. Copy `.env.example` to `.env` and adjust if needed.
2. Install deps (already done): `npm install`

## Run

- Development: `npm run dev`
- Production: `npm start`

## Endpoints

- GET `/api/health`
- GET `/api/todos`
- POST `/api/todos` { title }
- PATCH `/api/todos/:id` { title?, completed? }
- DELETE `/api/todos/:id`





