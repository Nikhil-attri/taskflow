# TaskFlow

A **Jira-inspired** MERN stack project management platform for agile teams. Built for the Isaii AI MERN Stack Developer internship technical assessment.

![TaskFlow](https://img.shields.io/badge/Stack-MERN-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Authentication** — Register, login, JWT, role-based access (Admin / Member)
- **Dashboard** — Stats, weekly charts, activity feed, upcoming deadlines
- **Projects** — CRUD with team members, progress tracking, project keys (e.g. `ECOM1234`)
- **Kanban Board** — Drag-and-drop across Todo → In Progress → Review → Done
- **Tasks** — Priorities, assignees, deadlines, comments
- **Analytics** — Completion rate, workload, priority charts (Recharts)
- **Team** — View all workspace members

## Tech Stack

| Frontend | Backend |
|----------|---------|
| React 19 + Vite | Node.js + Express 5 |
| Tailwind CSS 4 | MongoDB + Mongoose |
| React Router 7 | JWT + bcrypt |
| Axios | REST API |
| @dnd-kit | Activity logging |
| Recharts | |

## Project Structure

```
taskflow/
├── client/                 # React frontend
│   └── src/
│       ├── api/            # Axios instance
│       ├── components/     # UI components + Kanban
│       ├── context/        # Auth context
│       ├── layouts/        # Dashboard layout
│       ├── pages/          # Route pages
│       └── routes/         # App routing
└── server/                 # Express API
    ├── controllers/
    ├── models/
    ├── routes/
    └── middleware/
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB Atlas account

### 1. Clone & install

```bash
cd taskflow/client && npm install
cd ../server && npm install
```

### 2. Environment variables

**server/.env**

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/taskflow
JWT_SECRET=your_super_secret_key_here
```

**client/.env**

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run locally

Terminal 1 — Backend:
```bash
cd server
npm run dev
```

Terminal 2 — Frontend:
```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000

### 4. Seed demo data (optional)

```bash
cd server
npm run seed
```

This clears the database and adds sample users, 4 projects, 17 tasks, comments, and activity logs.

| Email | Password | Role |
|-------|----------|------|
| admin@taskflow.com | password123 | Admin |
| rahul@taskflow.com | password123 | Member |
| ananya@taskflow.com | password123 | Member |

### 5. First use

1. Open http://localhost:5173 (or 5174)
2. Sign in with **admin@taskflow.com** / **password123**
3. Explore Dashboard, Projects, and Kanban boards

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/:id` | Project + tasks |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id/status` | Update status (Kanban) |
| GET | `/api/analytics/dashboard` | Dashboard stats |

## Deployment

Full step-by-step guide: **[DEPLOYMENT.md](./DEPLOYMENT.md)**

Quick summary: **Vercel** (frontend, folder `client`) + **Render** (backend, folder `server`) + **MongoDB Atlas**.

## Screenshots

_Add screenshots of Dashboard, Kanban Board, and Analytics before submission._

## Author

Built for Isaii AI MERN Stack Developer Internship — Technical Assessment

## License

MIT
