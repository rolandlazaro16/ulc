# ULC — Next.js + Spring Boot Architecture

## Stack decision

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS 4 |
| **Backend** | Spring Boot 3, Spring Security, JPA, MySQL |
| **Auth** | JWT issued by Spring Boot; stored in cookie or `localStorage` |
| **API docs** | Springdoc OpenAPI (`/v3/api-docs`) |

Next.js is the **UI and routing layer only**. All business logic, RBAC, and persistence live in Spring Boot.

## Request flow

```
Browser → Next.js (pages, SSR) → /api/* rewrite → Spring Boot :8080
```

- **Client components:** `axios` base URL `/api` (proxied by `next.config.ts`).
- **Server Components / Route Handlers:** call `NEXT_PUBLIC_API_URL` directly.

## Folder structure (`frontend/src`)

```
app/
  (public)/          # Landing + marketing
  (auth)/            # login, register, forgot-password
  (dashboard)/       # member area
  admin/             # (planned) admin area
  books/             # public library browser
components/
  brand/             # Logo, brand tokens
  landing/           # homepage sections
  layout/            # header, footer, dashboard shell
lib/
  api/client.ts      # axios + JWT interceptor
  brand.ts           # ULC constants
types/               # shared TS types mirroring backend DTOs
middleware.ts        # route protection (JWT cookie phase 2)
```

## Why Next.js for ULC

1. **SEO** — landing page (mission, schedule, CTA) benefits from SSR/SSG.
2. **Performance** — automatic code splitting per route.
3. **Alignment** — matches the Book Library exercise “Next.js” skill while keeping Spring Boot as the real API.
4. **Deployment** — `next build` + Node standalone or static export behind Nginx alongside the JAR.

## Auth pattern (recommended)

1. User posts credentials to Spring Boot `POST /api/v1/auth/login`.
2. Store `accessToken` in **httpOnly cookie** (preferred) via a Next.js Route Handler, or `localStorage` for MVP.
3. `middleware.ts` checks cookie for `/dashboard` and `/admin`.
4. Role-based UI: read `role` from JWT payload or `/api/v1/auth/me`.

## Module mapping

| ULC module | Next.js route | Spring API |
|------------|---------------|------------|
| Landing | `/` | optional public stats |
| Auth | `/login`, `/register` | `/api/v1/auth/*` |
| Books | `/books`, admin books | `/api/v1/books` |
| Reading tasks | `/dashboard/tasks` | `/api/v1/reading-tasks` |
| Submissions | `/dashboard/books/submit` | `/api/v1/book-submissions` |
| Admin | `/admin/*` | admin-only endpoints |

## Environment

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Local development

```bash
cd frontend
npm install
npm run dev
```

Run Spring Boot on port **8080** so rewrites work without CORS issues in the browser.

## Logo

Replace `frontend/public/logo.svg` with the official ULC logo (PNG/SVG). Update `favicon.ico` in `public/` for the browser tab.
