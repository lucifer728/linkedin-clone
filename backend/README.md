# Backend (Node + Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
2. Run:
   ```
   npm install
   npm run dev
   ```
3. API endpoints:
   - POST /api/auth/register  { name, email, password }
   - POST /api/auth/login     { email, password }
   - POST /api/posts (auth)   { text }  (Authorization: Bearer <token>)
   - GET  /api/posts
