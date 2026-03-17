# JeevanNetra API Reference

Swagger UI: `http://localhost:5000/api-docs`

## Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

## Patient APIs
- `POST /api/emergencies/recommendations`
- `POST /api/emergencies`
- `GET /api/emergencies/my`
- `POST /api/queries`
- `GET /api/queries/my`
- `GET /api/announcements`

## Hospital Staff APIs
- `PATCH /api/hospitals/me/profile`
- `GET /api/emergencies/hospital`
- `PATCH /api/emergencies/:id/status`
- `GET /api/queries/hospital`
- `PATCH /api/queries/:id/answer`

## Admin APIs
- `POST /api/admin/hospitals`
- `PATCH /api/admin/hospitals/:id`
- `DELETE /api/admin/hospitals/:id`
- `PATCH /api/admin/hospitals/:id/approval`
- `GET /api/admin/users`
- `GET /api/admin/stats`
- `GET /api/admin/logs`
- `POST /api/admin/announcements`
