Todo App
------------------------------------------------------------
Backend: Express proxy to DummyJSON (auth + todos)
Frontend: Next.js (App Router) + SCSS

Run locally:

1) Backend:
   cd backend
   mk .env
   npm install
   npm run dev

2) Frontend:
   cd frontend
   npm install
   npm run dev

Env variables (frontend): create .env.local with:
  NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
  NEXT_PUBLIC_IDLE_MINUTES=10
  NEXT_PUBLIC_COUNTDOWN_SECONDS=60

Notes:
- This demo project is uses DummyJSON for authentication/todos.
- Backend proxies requests and requires Authorization header for /api/todos routes.
- Auto-logout: 10 minutes idle -> 60s warning modal -> logout.

Developed by: Shani Diwakar