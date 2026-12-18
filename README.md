# Online Live Polling System

Create polls, share them by link, collect responses, and watch the results
update live.

The repo has two apps:

| Folder                      | What it is                                                       | Details                                    |
| --------------------------- | ---------------------------------------------------------------- | ------------------------------------------ |
| [`backend/`](backend)       | Express 5 + TypeScript REST API, PostgreSQL via Drizzle, WebSocket live results | [`backend/CLAUDE.md`](backend/CLAUDE.md) |
| [`frontend/`](frontend)     | React 19 + Vite SPA with TanStack Router and TanStack Query       | [`frontend/README.md`](frontend/README.md) |

## Tech stack

**Backend:** Express 5, TypeScript, PostgreSQL 17 (Docker), Drizzle ORM, Zod,
JWT in httpOnly cookies, `ws` for live results.

**Frontend:** React 19, TypeScript, Vite, TanStack Router, TanStack Query,
Axios, React Hook Form + Zod, Tailwind CSS v4, shadcn/ui.

Both use **pnpm**.

## Getting started

Requires Node, pnpm and Docker.

### 1. Backend

```bash
cd backend
pnpm install
cp .env.example .env    # fill in the values, see below
pnpm db:up              # start PostgreSQL in Docker
pnpm db:migrate         # apply migrations
pnpm dev                # compile and run on PORT
```

### 2. Frontend

```bash
cd frontend
pnpm install
cp .env.example .env.local
pnpm dev                # http://localhost:5173
```

### Environment variables

**`backend/.env`** (see `backend/.env.example`)

| Variable                                   | Description                                                        |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `PORT`                                     | API port. Use `8000` to match the frontend default                 |
| `DATABASE_URL`                             | Postgres connection string, e.g. `postgresql://user:pass@localhost:5432/db` |
| `DB_USER`, `DB_PASS`, `DB_NAME`            | Used by `docker-compose.yml` to create the database                |
| `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXP`  | Access JWT secret and lifetime, e.g. `15m`                         |
| `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXP`| Refresh JWT secret and lifetime, e.g. `7d`                         |
| `FRONTEND_BASE_URL`                        | Frontend origin, e.g. `http://localhost:5173`. Used for CORS and for building shared poll links |

**`frontend/.env.local`** (see `frontend/.env.example`)

| Variable               | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `VITE_BACKEND_API_URL` | Backend URL **including** `/api`, e.g. `http://localhost:8000/api` |

> `FRONTEND_BASE_URL` must match the frontend's origin exactly, or the browser
> blocks requests with CORS errors and the auth cookies aren't sent.

## Scripts

| Backend (`cd backend`) | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `pnpm dev`             | Compile TypeScript and restart on change       |
| `pnpm start`           | Run the compiled server (`dist/`)              |
| `pnpm db:up`           | Start PostgreSQL with Docker Compose           |
| `pnpm db:generate`     | Generate a migration after schema changes      |
| `pnpm db:migrate`      | Apply migrations                               |
| `pnpm db:studio`       | Open Drizzle Studio (DB GUI)                   |

| Frontend (`cd frontend`) | What it does                                  |
| ------------------------ | --------------------------------------------- |
| `pnpm dev`               | Dev server with HMR                           |
| `pnpm build`             | Type-check and build into `dist/`             |
| `pnpm preview`           | Serve the production build                    |
| `pnpm lint`              | Run ESLint                                    |

## How it fits together

```
Browser ──► frontend (Vite, :5173)
   │
   ├── REST  ──► backend /api/*      (:8000)  ──► PostgreSQL (Docker, :5432)
   └── WS    ──► backend /results?pollId=...   (live result updates)
```

- **Auth** uses two httpOnly cookies set by the backend: a short-lived
  `accessToken` and a `refreshToken` scoped to `/api/auth`. The frontend never
  touches tokens. On a 401 its Axios interceptor calls `/auth/refresh` and
  retries the request. Details in [`frontend/README.md`](frontend/README.md#authentication).
- **Live results**: after a response is submitted, the backend recounts and
  broadcasts the results to every socket watching that poll. Only the poll's
  creator or someone who has responded can join. A closed poll's room is shut
  with close code `4000`.

## API overview

All REST routes are under `/api`.

| Method | Path                         | Auth           | Purpose                                    |
| ------ | ---------------------------- | -------------- | ------------------------------------------ |
| POST   | `/auth/register`             | –              | Create an account                          |
| POST   | `/auth/login`                | –              | Log in, sets auth cookies                  |
| POST   | `/auth/refresh`              | refresh cookie | Rotate tokens                              |
| POST   | `/auth/logout`               | refresh cookie | Log out, clears cookies                    |
| GET    | `/auth/me`                   | access cookie  | Current user                               |
| POST   | `/poll/create`               | access cookie  | Create a draft poll                        |
| GET    | `/poll/get-all-polls`        | access cookie  | List your polls                            |
| GET    | `/poll/get/:pollId`          | owner          | Poll details                               |
| PATCH  | `/poll/activate/:pollId`     | owner          | Activate a poll with an expiry             |
| GET    | `/poll/public/:link`         | depends on poll| Public view of a shared poll               |
| POST   | `/response/submit/:link`     | depends on poll| Submit (or resubmit) a response            |
| GET    | `/result/:pollId`            | see below      | Results: public once closed; while open, creator or respondents only |

WebSocket: `ws://<host>:<PORT>/results?pollId=<uuid>` (authenticated by the
`accessToken` cookie).

## Repo docs

- [`plan.md`](plan.md): milestone plan
- [`PROGRESS.md`](PROGRESS.md): progress notes per phase
- [`design-decisions.md`](design-decisions.md): design decisions and the reasoning behind them
- [`docs/superpowers/specs/`](docs/superpowers/specs): feature design specs (e.g. the Phase 7 frontend design)
