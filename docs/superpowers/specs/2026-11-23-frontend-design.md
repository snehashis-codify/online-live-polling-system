# Frontend (Phase 7) — Design

Date: 2026-11-23
Status: draft, awaiting approval (builder check done)

## Intent

Give the existing Express backend a usable frontend so the project works end to end as a portfolio piece. The audience is interviewers. The point is to show sound full-stack judgment: a clean auth flow that never exposes tokens to JS, live updates over a hand-rolled WebSocket, and a stack picked for what the app needs. The author already uses Next.js at work, so this project doesn't need to show it.

The user writes the code; Claude reviews it.

## Goals

- Creators can register, log in, build a poll, activate it for a set duration, share the link, and watch results update live.
- Respondents can open a shared link, answer, and see results when the poll allows it.
- Anyone can see the final results of a closed poll from its link.
- Auth uses the existing httpOnly cookies only. The frontend never reads or stores a token.
- Development and production both run as a single origin (no CORS, no cross-site cookies).

## Non-goals

- Server-side rendering, SEO, link previews. (If wanted later, Express can inject OG tags for `/polls/:link`, roughly 20 lines; Next.js isn't needed.)
- Editing, deleting, or closing a poll early (no backend routes exist).
- Duplicate protection for anonymous polls (explicitly out of scope).
- A "who voted what" view. Results stay aggregate only.
- Automated tests (the repo has no test setup; can revisit in Phase 8).
- Deployment itself (Phase 8). This design only keeps it simple.

## Anti-goals

- Tokens in `localStorage`, JS memory, or `Authorization` headers from the browser.
- Showing respondents' identities anywhere.
- Breaking the existing Postman/Bearer flow on the backend.

## Constraints from the backend (as it is today)

- Express serves the API under `/api/*`, and the WebSocket at `/results?pollId=<uuid>` on the same HTTP server.
- Auth cookies: `accessToken` (path `/`) and `refreshToken` (path `/api/auth`), both httpOnly, `sameSite: lax`. Login returns `data: { userId, name, email }`; tokens are never in the body.
- Login and register throw plain `Error`s for an unknown email, a wrong password, or a duplicate email, so they come back as a generic 500. Neither route validates its input.
- `POST /api/auth/refresh` rotates both cookies. `POST /api/auth/logout` needs a valid refresh cookie and returns 401 if it's stale.
- Success body: `{ message, data }`. Error body: `{ success: false, errors: string[] }` (ApiError) or `{ success: false, message }` (500).
- The WebSocket checks the `Origin` header against `FRONTEND_BASE_URL` (`http://localhost:3000`), so the frontend must run on port 3000.
- WS gate: the poll's creator, or a logged-in user who has responded. If the poll is closed the socket is accepted, then closed with code `4000` (`poll_closed`). The `4000` close only happens after the auth and creator-or-respondent checks pass. Any rejection (401, 403 not responded, 404) is raw HTTP, which the browser only sees as close code `1006`, so the browser can't tell those apart.
- Nothing calls `closeRoom` yet (the Inngest expiry job isn't built), so a socket that's already open never hears that the poll ended.
- WS messages: `{ type: "results", data: Result[] }`, sent once on join and after every submit.
- `Result = { questionId, questionTitle, questionType, totalRespondents, options: [{ optionId, optionTitle, answerCount }] }`. Percent = `answerCount / totalRespondents` (0% when the total is 0; checkbox questions can add up to more than 100%).
- `GET /api/result/:pollId` returns the same `Result[]`. Closed polls are public; open polls are for the creator or a respondent only.
- Poll lifecycle: created as `draft` → `PATCH /api/poll/activate/:pollId` with `{ durationMinutes }` (1 to 10080, default 10) → active until `expTime`. "Open" is derived (`isOpen`).
- `GET /api/poll/public/:link` returns a 403 when the poll isn't open. For `authenticated` mode polls it also requires login (401).
- Submitting a second time returns a 409. There's no endpoint to ask "have I already responded?".
- Anonymous respondents have no user id, so they can't see live or REST results while the poll is open.

## Approaches considered

1. **Vite + React SPA (chosen).** Every screen is interactive client UI, and a separate API already exists. Vite's dev proxy makes development single-origin, and in production Express serves the built files, so there's one origin and one thing to deploy. The trade-off is no server rendering, which nothing here needs.
2. **Next.js App Router.** Its middleware could check the cookie before rendering, and rewrites give single-origin. But it adds a second server in front of an API that already exists, plus the server/client component split, for no feature this app needs. The author already shows Next.js experience from their job.
3. **Angular / Vue / Remix.** Ruled out: less common for a portfolio piece, and no benefit here.

Picked: 1, because the requirements don't call for SSR. "I didn't use Next because the app didn't need it" is itself part of the interview story.

## Decided

### Stack

- Vite + React + TypeScript, managed with pnpm, in `frontend/` at the repo root (next to `backend/`).
- TanStack Router for routing (user's choice). Protected routes use `beforeLoad` with the `queryClient` in router context (`ensureQueryData` on the `me` query) and redirect to `/login?next=...` on a 401. Search params like `next` are typed through route validation.
- TanStack Query for server state (queries, mutations, cache updates from the socket).
- react-hook-form + zod for forms (`useFieldArray` for questions → options).
- Tailwind + shadcn/ui for the look. No Figma. Claude shows browser mockups for the builder, the answer page, and the results view before those are built.
- The browser's native `WebSocket`. No Socket.io client.

### Dev setup

- Vite dev server on port 3000 with `strictPort: true`.
- Vite proxy: `/api` → `http://localhost:<backend PORT>`, and `/results` → the same target with `ws: true`. The browser only ever talks to `localhost:3000`. The proxy keeps the browser's `Origin`, so the WS origin check still passes.
- Production (Phase 8): Express serves `frontend/dist` with an SPA fallback, and `FRONTEND_BASE_URL` becomes the deployed origin.

### Routes

| Path | Access | Purpose |
|---|---|---|
| `/login`, `/register` | public (redirect to `/dashboard` if already logged in) | auth forms |
| `/` | — | redirect to `/dashboard` |
| `/dashboard` | protected | my polls list with effective status (draft / open / closed) |
| `/dashboard/new` | protected | poll builder |
| `/dashboard/polls/:pollId` | protected, creator | poll detail: share link + copy, activate (if draft), live results (if open), final results (if closed) |
| `/polls/:link` | public (login required for authenticated-mode polls) | respondent page (see states below) |

Creator pages live under `/dashboard` so they never clash with the shared link path `/polls/<link>`, which the backend already generates.

### Auth flow

- **Session check:** a `me` query (`GET /api/auth/me`) runs on app load. Logged in = data present. Protected routes check it in `beforeLoad` and redirect to `/login?next=<path>` on a 401.
- **Login:** POST, then set the `me` cache from the response, then navigate to `next` or `/dashboard`.
- **Logout:** POST `/api/auth/logout`, then clear the query cache and go to `/login`. If logout returns 401, still clear locally, since the session is already gone.
- **API client (the user sets the file layout and calling pattern; these behaviours are required):** always sends `credentials: "include"` and parses `{ message, data }` / error bodies into one `ApiError` type. On a 401 from any non-`/api/auth/*` call it does one refresh and then retries the request once. Concurrent 401s share a single in-flight refresh promise. If the refresh fails, it clears the `me` cache, which sends protected routes to login.

### Respondent page `/polls/:link` states

1. **Loading** `GET /api/poll/public/:link`.
2. **Needs login** (401, authenticated-mode poll): send to `/login?next=/polls/:link`.
3. **Open:** show the answer form. Radio or checkbox per question, mandatory questions marked and checked on the client before submitting.
4. **Submitted:**
   - Authenticated mode: switch to live results (WS using the poll `id` from the detail response).
   - Anonymous mode: thank-you message, the closing time, and a "check results" button that refetches. No socket, so it doesn't update by itself. *(Claude's call.)*
5. **Already responded** (409 on submit): treat as Submitted.
6. **Closed:** show final results (REST).
7. **Not open yet** (draft): "This poll hasn't started yet."

A returning respondent sees the form again until they submit and get the 409, because there's no "have I responded" endpoint. That's acceptable for now.

### Live results flow (`useLiveResults(pollId)`)

- Connect to `${ws|wss}://${location.host}/results?pollId=<id>`.
- On a `results` message, write the data into the TanStack Query cache under `["results", pollId]`, so the same results component renders REST and live data.
- **Close `4000`:** the poll is closed. Mark it closed, refetch `GET /api/result/:pollId` once for the final numbers, and don't reconnect.
- **Close `1006` before the socket ever opened:** the cause is unknown (expired token, not responded, not found). Call `GET /api/result/:pollId` through the normal API client. That gives a readable status and, on a 401, goes through the client's single shared refresh, so the socket never runs its own refresh. If the call succeeds and the poll is still open, retry the socket once. Otherwise show the REST results, or the error the call returned. *(Claude's call.)*
- **Other unexpected closes after it was open:** reconnect with backoff (for example 1s, 2s, 4s, up to 30s). The snapshot sent on join fills in anything missed.
- Close the socket when the component unmounts.
- Multi-tab refresh race: refresh tokens are single-use, so two tabs refreshing at the same moment can log one of them out. Accepted for a portfolio app; the shared promise only covers one tab. *(Claude's call.)*

### Results display

- One horizontal bar per option, with label, count, and percentage. A per-question header shows "N respondents".
- The same component is used on the creator detail page, the respondent's submitted state, and closed-poll results.

### Backend additions needed (small, part of this phase)

1. `GET /api/auth/me` (behind `authenticate`) → `{ userId, name, email }`, the same shape as the login response, so login can seed the `me` cache directly. Powers the session check.
2. `createPoll` accepts `isMandatory` per question (boolean, default `false`). The column and the submit check already exist; only the create input can't set it yet.
3. `GET /api/poll/get-all-polls` includes `isOpen` (via `isPollOpen`), so the dashboard doesn't recompute expiry in the browser. `exp_time` has no timezone, so browser-side maths could be wrong.
4. Closed poll via link: `GET /api/poll/public/:link` currently returns a 403 for a closed poll, so a visitor can't find the `pollId` to load final results. Change the GET (not the submit path) to return `{ id, title, status, isOpen: false }` without questions when the poll isn't open, so the page can tell a draft ("not open yet") from a closed poll. Submit keeps its 403.
5. Auth errors: login and register throw `ApiError`s (401 for bad credentials, with one message for both unknown email and wrong password; 409 for a duplicate email) and validate their bodies with zod via the existing `validate` middleware. Without this the auth forms can only show "something went wrong". *(Claude's call.)*

### Build order

Each step ends with something you can click through. Claude reviews each step's code.

0. User scaffolds `frontend/` (Vite, TanStack Router, TanStack Query, Tailwind, shadcn/ui, proxy) with their folder structure and API-calling pattern; Claude reviews it against this design. Backend additions 1 (`/me`) and 5 (auth errors).
1. API client + auth: register, login, logout, protected routes, refresh-on-401.
2. Dashboard list (backend addition 3).
3. Poll builder (backend addition 2). Mockup first.
4. Creator poll detail: share link + copy, activate with duration.
5. Respondent page: open state and answer form, submitted states, 409 handling. Mockup first.
5a. **Inngest expiry job** (backend): at activation, schedule an event for `expTime`, and when it fires, call `closeRoom(pollId)` so open sockets get close `4000`. Done before live results, so they're correct as soon as they exist. Decided 2026-11-23 (option A); a browser timer off `expTime` was rejected because `exp_time` has no timezone.
6. Results component + `useLiveResults`, wired into the creator detail page and the respondent submitted state. Mockup first.
7. Closed-poll results via link (backend addition 4), plus close-4000 handling end to end.

## Left to the builder

- **Folder layout and the API-calling pattern are set by the user**, who scaffolds `frontend/` first. All later work follows that structure.
- Frontend types are hand-written to mirror the backend DTOs. A shared types package isn't worth the setup here.
- How the backend `PORT` reaches the Vite proxy config (env var or hard-coded `5000`).
- Toasts, empty states, loading skeletons, and copy-to-clipboard feedback details.
- Exact backoff numbers.
