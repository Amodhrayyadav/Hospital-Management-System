# JeevanNetra

Production-style full-stack web application for regional hospital coordination with emergency-first workflows.

## Features
- JWT authentication and RBAC (`USER`, `HOSPITAL`, `ADMIN`)
- Emergency recommendation engine using GPS + Haversine + capacity ranking
- Real-time emergency request status updates (Socket.IO)
- Hospital resource management (beds, ICU, ventilators, emergency ON/OFF)
- Patient medical query management
- Admin analytics dashboard and logs
- OpenAPI docs with Swagger UI

## Tech Stack
- Frontend: Next.js, React, Tailwind CSS, React Leaflet, Chart.js
- Backend: Node.js, Express, Prisma ORM, Socket.IO
- Database: PostgreSQL

## Monorepo Structure
- `/backend` Express API, Prisma schema, seed data, Swagger
- `/frontend` Next.js application
- `/docs` SQL schema, API reference, deployment guide, project report
- `/docker-compose.yml` Local production-like stack

## Local Setup
1. Install dependencies:
   - `npm install`
2. Configure backend env:
   - `cp /Users/amodhrayyadav/Documents/Software-Engineering/backend/.env.example /Users/amodhrayyadav/Documents/Software-Engineering/backend/.env`
3. Configure frontend env:
   - `cp /Users/amodhrayyadav/Documents/Software-Engineering/frontend/.env.local.example /Users/amodhrayyadav/Documents/Software-Engineering/frontend/.env.local`
4. Start PostgreSQL (local or Docker).
5. Generate Prisma client + migrate + seed:
   - `npm run prisma:generate -w backend`
   - `npm run prisma:migrate -w backend`
   - `npm run prisma:seed -w backend`
6. Run apps:
   - Backend: `npm run dev -w backend`
   - Frontend: `npm run dev -w frontend`

## API Docs
- Swagger UI: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

## Demo Accounts
- Admin: `admin@jeevannetra.com` / `Admin@123`
- Hospital Staff: `staff@citycare.com` / `Hospital@123`
- Patient: `patient@demo.com` / `User@123`

## Emergency Workflow
1. Patient clicks emergency button.
2. Browser captures geolocation.
3. Backend filters hospitals where:
   - `emergencyStatus = true`
   - `availableBeds > 0 OR icuAvailable > 0`
4. Haversine distance is computed.
5. Hospitals are ranked by weighted score (distance, bed and ICU readiness).
6. Top 3 recommendations are returned.
7. Patient submits emergency request.
8. Hospital staff accepts/rejects in real time.

## Security Controls
- JWT auth with configurable expiration
- Password hashing via bcrypt
- RBAC middleware
- Input validation using Joi
- API rate limiting
- Helmet/CORS hardening
- Environment variable secrets

## Deployment
See:
- `/Users/amodhrayyadav/Documents/Software-Engineering/docs/deployment-guide.md`
- `/Users/amodhrayyadav/Documents/Software-Engineering/docker-compose.yml`
