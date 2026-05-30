# Unity Learners Club (ULC) Management System

Full-stack platform for the Unity Learners Club reading community.

## Repository layout

```
ULC/
├── frontend/          # Next.js 15 (App Router) + Tailwind
├── backend/           # Spring Boot (to be added)
├── docs/              # Architecture & database design
└── docker/            # Compose & deployment (planned)
```

## Frontend (Next.js)

Branded landing page, auth shells, member dashboard scaffold, and API client wired for Spring Boot.

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Requirements:** Node.js 20+ and npm on your PATH.

## Brand

- Primary: `#0B0B1A`
- Secondary: `#B08D57`
- Tagline: *Empowering Growth Through Knowledge*

Replace `frontend/public/logo.svg` with the official club logo.

## Documentation

- [Next.js + Spring Boot architecture](./docs/NEXTJS-ARCHITECTURE.md)

## Next steps

1. Spring Boot backend + MySQL schema
2. Connect login/register to JWT API
3. Book library & reading tasks CRUD
4. Admin dashboard and remaining ULC modules
