# J-KINGS Properties

Stage 1 foundation for the J-KINGS Properties platform. The legacy PHP application remains at the repository root and is not modified by this Next.js app.

## Requirements

- Node.js 20.9 or later
- npm
- Supabase project URL and publishable key

## Setup

From this directory, install dependencies and create a local environment file:

```powershell
npm install
Copy-Item .env.example .env.local
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`. These are public project settings; never put a Supabase service-role/secret key in a `NEXT_PUBLIC_` variable.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

The landing page is available at `http://localhost:3000`. The server-side health check is at `http://localhost:3000/api/health`; it checks Supabase's health endpoint with the publishable key and returns HTTP 503 with a generic response if configuration is missing or the service cannot be reached. It does not execute SQL or independently verify PostgreSQL because the table-free OpenAPI endpoint requires an administrative key. Raw errors and keys are not returned.

## Stage 1 scope

This stage establishes the App Router, TypeScript, Tailwind CSS, separated Supabase browser/server clients, and health check only. It does not create business tables or implement authentication, properties, dashboards, payments, or other business modules. The legacy PHP application and its MySQL database are unchanged.
