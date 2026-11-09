# ⚡ CampusPulse — College Civic Issue Tracker

A full-stack civic issue tracking platform for college campuses. Students and staff can report, track, and monitor campus maintenance issues in real time. Admins get a powerful control center.

---

## 🛠️ Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18, React Router v6      |
| Backend   | Node.js, Express.js            |
| Database  | MongoDB (via Mongoose)         |
| Auth      | JWT + bcryptjs                 |
| Styling   | Custom CSS (no framework)      |

---

## 📁 Project Structure

```
campusfix/
├── client/          ← React frontend
│   ├── public/
│   └── src/
│       ├── components/   ← DashboardLayout
│       ├── context/      ← Auth & Toast contexts
│       ├── pages/        ← All pages
│       └── utils/        ← Axios instance
│
└── server/          ← Express backend
    ├── models/      ← Mongoose schemas
    ├── routes/      ← API routes
    ├── middleware/  ← JWT auth
    └── server.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- MongoDB running locally (or update MONGO_URI in `.env`)

### 1. Start the Backend

```bash
cd server
npm install
node server.js
```

Server runs on: `http://localhost:5000`

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
```

App runs on: `http://localhost:3000`

---

## 🔐 User Roles

| Role    | Capabilities                                               |
|---------|-----------------------------------------------------------|
| Student | Report issues, track by ID, view own issues, feedback     |
| Staff   | Same as student                                           |
| Admin   | View ALL issues, filter, update status, view feedback     |

---

## 📄 Pages

| Page              | Route                   | Access          |
|-------------------|------------------------|-----------------|
| Home              | `/`                    | Public          |
| Login / Register  | `/auth`                | Public          |
| Student Dashboard | `/dashboard`           | Student, Staff  |
| Report Issue      | `/dashboard/report`    | Student, Staff  |
| Track Issue       | `/dashboard/track`     | Student, Staff  |
| Feedback          | `/dashboard/feedback`  | Student, Staff  |
| Contact           | `/dashboard/contact`   | All logged in   |
| Admin Dashboard   | `/admin`               | Admin only      |

---

## 🌐 API Endpoints

### Auth
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login`    — Login

### Issues _(requires JWT)_
- `POST /api/issues`                   — Report a new issue
- `GET  /api/issues`                   — Get issues (own for student/staff, all for admin)
- `GET  /api/issues/track/:trackingId` — Track any issue by ID
- `PUT  /api/issues/:id`               — Update issue status (admin only)

### Feedback _(requires JWT)_
- `POST /api/feedback` — Submit feedback
- `GET  /api/feedback` — View all feedback (admin only)

---

## 🎨 Features

- 🌑 Dark-mode UI with animated particle background
- 💬 Toast notification system for all actions
- 🔑 JWT authentication with localStorage persistence
- 🎯 Urgency levels: Low, Medium, High, Critical
- 📊 Admin dashboard with filters by category, urgency, status
- 🔍 Track ANY issue (not just your own) using Tracking ID
- 📋 Auto-generated unique Tracking IDs (e.g. `CF-A3X7K2P9`)
- 📱 Fully responsive — works on mobile

---

## ⚙️ Environment Variables

Edit `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campusfix
JWT_SECRET=your_secret_key_here
```
Web-Programming project
