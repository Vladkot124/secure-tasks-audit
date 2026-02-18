# Secure Tasks Audit

A full-stack Tasks application built to demonstrate real backend + security practices: JWT auth, per-user data isolation, input validation, and an audit log for sensitive actions.  
Frontend is React + TypeScript; backend is Express + TypeScript with MongoDB (Mongoose).

> Goal: show hiring teams clean architecture (routes/controllers/services), security middleware, and a working client that talks to a real API.

---

## What this project demonstrates

### Backend (TypeScript, Express)
- JWT authentication (register/login)
- Protected routes (Authorization: Bearer <token>)
- Per-user access control (users can only access their own tasks)
- CRUD for tasks
-  Audit log (records who did what and when)
- Input validation (basic, manual or schema-based)
- Security middleware:
  - `helmet` (secure headers)
  - `cors` (controlled client origin)
  - `rate-limit` (basic anti-abuse)
- MongoDB Atlas support (production-style connection)

### Frontend (React + TypeScript)
- Login + Register pages
- Tasks page (list/create/toggle done/delete)
- Audit page (view audit events)
- API client wrapper with typed requests
- Clean separation: `pages/`, `api/`, `auth/` etc.

---

## Project structure

