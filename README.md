# Tchat Engine

Tchat Engine is a modern, modular messaging platform inspired by Telegram, built as a monorepo with a NestJS API and a Next.js web client.

## Included foundations
- Authentication with JWT and refresh-token ready flow
- Real-time messaging gateway with Socket.IO
- Admin-friendly dashboard shell and auth pages
- Docker Compose for PostgreSQL, Redis, API, and web app
- OpenAPI documentation endpoint

## Getting started
1. Install dependencies: `npm install`
2. Start infrastructure: `docker compose up -d postgres redis`
3. Run the app: `npm run dev`
4. Open `http://localhost:3000`

## Structure
- `apps/api` — NestJS backend
- `apps/web` — Next.js frontend
- `docs` — architecture and implementation notes
