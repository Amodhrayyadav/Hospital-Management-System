# Deployment Guide

## Option 1: Docker Compose
1. Copy env examples and set secure secrets.
2. Run `docker compose up --build -d`.
3. Run backend migrations inside the backend container:
   - `npx prisma migrate deploy`
   - `npx prisma db seed`

## Option 2: Cloud Split Deployment
1. Deploy PostgreSQL (Neon, RDS, Cloud SQL).
2. Deploy backend (Render/Fly/EC2) with env vars from `backend/.env.example`.
3. Deploy frontend (Vercel/Netlify) with:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_SOCKET_URL`
4. Run migrations in CI/CD before traffic switch.
5. Add HTTPS, secure CORS origin, and rotating JWT secret policy.
