# Preppoint – Modern Learning Platform

Preppoint is an end-to-end learning platform built with the MERN stack. It ships a feature-rich student experience (catalog, cart, enrollment, view course, dashboard) plus an instructor workspace for publishing new content.

## Getting Started

```bash
# Install dependencies
npm install
cd server && npm install

# Run backend (from /server)
npm run dev

# Run frontend (from project root)
npm start
```

## Environment Variables

Create a `.env` file inside both the project root and `/server` with the following values:

### Client (`.env`)
```
REACT_APP_BASE_URL=http://localhost:4000/api/v1
```

### Server (`server/.env`)
```
PORT=4000
MONGODB_URL=<your MongoDB Atlas connection string>
JWT_SECRET=<random string>
MAIL_HOST=<smtp host>
MAIL_USER=<smtp username>
MAIL_PASS=<smtp password>
MAIL_FROM_NAME=Preppoint
FRONTEND_URL=http://localhost:3000
SUPPORT_EMAIL=hello@preppoint.com
BRAND_NAME=Preppoint
BRAND_LOGO_URL=https://i.ibb.co/7Xyj3PC/logo.png
```

> **MongoDB Atlas** – create a free cluster, whitelist your IP, and paste the SRV connection string inside `MONGODB_URL`.

## Key Updates
- Complete rebrand across UI, emails, and metadata under the **Preppoint** name.
- Legacy payment-gateway code removed – enrollments now happen directly through the secure backend endpoint.
- New course library data for the homepage explore section.
- Cloud-ready database connector with improved error handling for MongoDB Atlas.
- Updated transactional emails with configurable brand details (`FRONTEND_URL`, `BRAND_NAME`, etc.).

## Scripts
- `npm run dev` (root) – run client + server together via concurrently.
- `npm run server` (root) – run backend only.
- `npm run build` (root) – production build.

Happy building with Preppoint! 🚀 jai ho
