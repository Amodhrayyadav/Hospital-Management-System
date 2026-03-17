# JeevanNetra

## Problem Statement
Hospitals in a region often operate in isolated systems, making emergency response slow and resource visibility unclear. Patients cannot quickly identify the nearest available emergency-capable facility.

## Objectives
- Centralize emergency resource visibility across regional hospitals.
- Enable GPS-based nearest-hospital recommendation.
- Provide real-time emergency request handling.
- Support patient medical queries and announcements.
- Provide admin analytics and governance controls.

## Existing System
- Fragmented hospital data and non-standard communication.
- Manual emergency phone routing.
- No real-time bed/ICU transparency.
- Limited regional-level analytics.

## Proposed System
JeevanNetra is a full-stack centralized platform with three roles: Patient, Hospital Staff, and Admin. It supports emergency request orchestration, resource updates, analytics, and communication in a single secure system.

## System Architecture
```mermaid
flowchart LR
  A[Patient Web App] --> B[Next.js Frontend]
  C[Hospital Staff Web App] --> B
  D[Admin Web App] --> B
  B --> E[Express REST API]
  E --> F[(PostgreSQL)]
  E --> G[Socket.IO Realtime]
  E --> H[Swagger API Docs]
```

## ER Diagram
```mermaid
erDiagram
  USERS ||--o{ EMERGENCY_REQUESTS : creates
  HOSPITALS ||--o{ EMERGENCY_REQUESTS : receives
  USERS ||--o{ MEDICAL_QUERIES : submits
  HOSPITALS ||--o{ MEDICAL_QUERIES : answers
  USERS ||--o| HOSPITALS : staff_profile

  USERS {
    uuid id PK
    string name
    string email
    string password
    string role
    string phone
  }

  HOSPITALS {
    uuid id PK
    string name
    string address
    float latitude
    float longitude
    int total_beds
    int available_beds
    int icu_available
    int ventilators_available
    bool emergency_status
  }

  EMERGENCY_REQUESTS {
    uuid id PK
    uuid user_id FK
    uuid hospital_id FK
    string status
    float user_lat
    float user_lng
    datetime timestamp
  }

  MEDICAL_QUERIES {
    uuid id PK
    uuid user_id FK
    uuid hospital_id FK
    string question
    string answer
    string status
  }
```

## Data Flow Diagram
```mermaid
flowchart TD
  U[Patient] -->|Emergency Button + GPS| S[Emergency Service]
  S -->|Filter availability + Haversine| H[Hospitals Data]
  S -->|Top 3| U
  U -->|Emergency Request| API[Backend API]
  API --> HS[Hospital Staff Dashboard]
  HS -->|Accept/Reject| API
  API -->|Realtime status| U
```

## Technology Used
- Frontend: Next.js, React, Tailwind CSS, React Leaflet, Chart.js
- Backend: Node.js, Express, Prisma ORM, Socket.IO
- Database: PostgreSQL
- Security: JWT, bcrypt, RBAC, rate limiting, validation
- Docs: Swagger OpenAPI, Markdown deployment and design docs

## Future Scope
- Ambulance assignment and routing optimization.
- HL7/FHIR integration with EMR/EHR systems.
- Multi-region load balancing and failover.
- AI triage assistance and symptom prioritization.
- SMS/WhatsApp notification integration.

## Conclusion
JeevanNetra provides a scalable emergency-first healthcare coordination platform that improves response time, visibility, and governance across hospitals in a region.
