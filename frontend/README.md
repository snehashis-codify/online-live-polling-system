# Online Live Polling System — Frontend

Single-page app for creating polls, sharing them, and watching results live.
Talks to the Express backend in `../backend`.

## Stack

- **React 19 + TypeScript**, built with **Vite**
- **TanStack Router**: file-based routing (`src/routes/`), route tree generated into `src/routeTree.gen.ts`
- **TanStack Query**: server state and caching
- **Axios**: HTTP client with cookie auth and automatic session refresh
- **React Hook Form + Zod**: forms and validation
- **Tailwind CSS v4 + shadcn/ui**: styling and UI primitives
- **react-hot-toast**: notifications

## Getting started

Requires Node and [pnpm](https://pnpm.io). The backend must be running (see `../backend`).

```bash
pnpm install
cp .env.example .env.local   # then adjust values if needed, see below
pnpm dev                                   # http://localhost:5173
```

### Environment variables

| Variable               | Example                     | Description                                   |
| ---------------------- | --------------------------- | --------------------------------------------- |
| `VITE_BACKEND_API_URL` | `http://localhost:8000/api` | Backend base URL, **including** the `/api` prefix |

## Scripts

| Command        | What it does                                  |
| -------------- | --------------------------------------------- |
| `pnpm dev`     | Start the dev server with HMR                 |
| `pnpm build`   | Type-check (`tsc -b`) and build into `dist/`  |
| `pnpm preview` | Serve the production build locally            |
| `pnpm lint`    | Run ESLint                                    |

## Project structure

```
src/
├── main.tsx                 # Entry: QueryClient, router, providers, session-expired handler
├── routes/                  # File-based routes (TanStack Router)
│   ├── __root.tsx           # Root layout; defines router context ({ queryClient })
│   ├── _authenticated.tsx   # Guard: signed-in users only (else → /login)
│   ├── _authenticated/      # Protected pages, e.g. /dashboard
│   ├── _guest.tsx           # Guard: signed-out users only (else → /dashboard)
│   └── _guest/              # Guest pages, e.g. /login
├── features/                # Feature modules (one folder per domain)
│   └── auth/
│       ├── components/      # Login/register forms and auth UI
│       ├── hooks/           # useLogin, useRegister, useMe (+ meQueryOptions)
│       ├── lib/             # session-expired-handler
│       ├── schemas/         # Zod schemas for forms
│       ├── services/        # API calls (auth.service.ts)
│       └── types/
└── shared/                  # Code used across features
    ├── components/          # shadcn/ui components, theme provider/toggle
    ├── hooks/
    ├── lib/                 # api-client (axios), error helpers, utils
    └── types/               # Shared API response types
```

Import from `src` with the `@/` alias, e.g. `import api from "@/shared/lib/api-client"`.

`_authenticated` and `_guest` are **pathless layout routes**: the underscore
folder name is not part of the URL (`routes/_authenticated/dashboard` → `/dashboard`).

## Authentication

Auth is **cookie-based**. The backend sets two httpOnly cookies on login:

- `accessToken`: short-lived, sent on every API request
- `refreshToken`: long-lived, scoped to `/api/auth` so it only goes to refresh/logout

The frontend never reads or stores tokens. It sends requests with
`withCredentials: true` and the browser attaches the cookies.

### Who is signed in

`GET /auth/me` is the source of truth. `meQueryOptions` (`features/auth/hooks/use-me.ts`)
caches it under `["auth", "me"]` for 5 minutes. The route guards and `useMe()`
both read the same cache entry, and login primes it so the dashboard doesn't
refetch right after signing in.

### Automatic refresh (`shared/lib/api-client.ts`)

An axios response interceptor handles expired access tokens:

1. A request fails with **401**.
2. The interceptor calls `POST /auth/refresh`, which sets new cookies.
3. The original request is replayed **once** (a `_retry` flag prevents loops).

Details:

- **Single flight**: concurrent 401s share one refresh call. The backend
  rotates the refresh token on every refresh, so parallel refreshes would make
  all but the first fail.
- **Skipped paths**: 401s from `/auth/login`, `/auth/register`, `/auth/refresh`
  and `/auth/logout` are returned as-is. They mean bad credentials or a dead
  session, not an expired access token.

### Session expired (`features/auth/lib/session-expired-handler.ts`)

If the refresh itself fails, the interceptor calls the handler registered in
`main.tsx` via `setOnSessionExpired`:

| Where the user is                              | What happens                                                   |
| ---------------------------------------------- | -------------------------------------------------------------- |
| Protected page (under `_authenticated`)         | Clear the whole query cache, show a toast, redirect to `/login` |
| Public page (home, vote link, ...)               | Remove the cached `/me` user only; no redirect                  |
| Initial page load (routes not matched yet)      | Clear `/me` only; the `_authenticated` guard does the redirect  |

This keeps anonymous visitors on public pages (e.g. voters opening a shared
poll link) from being sent to the login page.

## Conventions

- API calls live in a feature's `services/` file and go through the shared `api` client, never raw `axios`.
- Server state goes through TanStack Query; export `queryOptions` objects so route loaders/guards and components share cache keys.
- New protected pages go under `routes/_authenticated/`; they get the auth guard and session-expiry redirect automatically.
