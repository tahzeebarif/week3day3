# ✦ TaskFlow

> Full-Stack Task Manager — React + Node.js + MongoDB Atlas

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-F7C96F?style=flat-square&logo=jsonwebtokens&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

## 📋 Overview

TaskFlow is a production-ready full-stack task management app. Users can register, log in securely with JWT authentication, and manage their tasks with full CRUD functionality. All data is persisted in **MongoDB Atlas**.

🔗 **Live Backend:** [https://day-2-task-1.vercel.app](https://day-2-task-1.vercel.app)  
📖 **API Docs:** [https://day-2-task-1.vercel.app/api/docs](https://day-2-task-1.vercel.app/api/docs)

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| `Node.js + Express` | REST API server |
| `MongoDB Atlas + Mongoose` | Database & ODM |
| `jsonwebtoken` | Authentication |
| `bcryptjs` | Password hashing |
| `express-validator` | Request validation |
| `cors` | Cross-origin resource sharing |
| `Swagger UI (CDN)` | API documentation |
| `Vercel` | Serverless deployment |

### Frontend
| Technology | Purpose |
|---|---|
| `React 18 + Vite 5` | UI framework & build tool |
| `React Router v6` | Client-side routing |
| `Axios` | HTTP requests + JWT interceptor |
| `Tailwind CSS 3` | Utility-first styling |
| `Syne + DM Sans` | Typography |

---

## 📁 Project Structure

```
task-manager-connected/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js     # Register, Login, GetMe
│   │   │   └── taskController.js     # CRUD operations
│   │   ├── middleware/
│   │   │   ├── auth.js               # JWT verification
│   │   │   └── validateRequest.js    # Input validation
│   │   ├── models/
│   │   │   ├── User.js               # User schema
│   │   │   └── Task.js               # Task schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js         # /api/users/*
│   │   │   └── taskRoutes.js         # /api/tasks/*
│   │   ├── docs/
│   │   │   └── swagger.js            # Swagger spec
│   │   └── server.js                 # Express app entry
│   ├── .env                          # Environment variables
│   ├── .env.example
│   └── vercel.json                   # Vercel config
│
└── frontend/
    ├── src/
    │   ├── services/
    │   │   └── api.js                # Axios instance + API calls
    │   ├── pages/
    │   │   ├── LoginPage.jsx         # Login & Register tabs
    │   │   └── Dashboard.jsx         # Main task dashboard
    │   ├── components/
    │   │   ├── TaskForm.jsx          # Create/Edit task form
    │   │   └── TaskList.jsx          # Task cards grid
    │   ├── App.jsx                   # Router + protected routes
    │   └── main.jsx                  # React entry point
    ├── vite.config.js                # Dev proxy → backend :5000
    ├── tailwind.config.js            # Custom theme colors
    └── .env                          # VITE_API_URL
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account *(free tier works)*

### 1. Clone the repo

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure environment variables

**backend/.env**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/?appName=Cluster0
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

**frontend/.env**
```env
# Leave empty for local dev — Vite proxy handles /api requests
VITE_API_URL=
```

### 4. Run locally

```bash
# Terminal 1 — Backend (runs on :5000)
cd backend
npm run dev

# Terminal 2 — Frontend (runs on :5173)
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📡 API Endpoints

### Auth — `/api/users`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/users/register` | Public | Register a new user |
| `POST` | `/api/users/login` | Public | Login and receive JWT |
| `GET` | `/api/users/me` | 🔒 Private | Get current user profile |

### Tasks — `/api/tasks`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/tasks` | 🔒 Private | Get all tasks (supports filter & pagination) |
| `POST` | `/api/tasks` | 🔒 Private | Create a new task |
| `PUT` | `/api/tasks/:id` | 🔒 Private | Update a task by ID |
| `DELETE` | `/api/tasks/:id` | 🔒 Private | Delete a task by ID |

### Query Parameters for `GET /api/tasks`

| Param | Values | Description |
|---|---|---|
| `status` | `pending`, `in-progress`, `completed` | Filter by status |
| `priority` | `low`, `medium`, `high` | Filter by priority |
| `page` | number | Page number (default: 1) |
| `limit` | number | Results per page (default: 10, max: 50) |
| `sortBy` | `createdAt`, `dueDate`, `priority` | Sort field |
| `order` | `asc`, `desc` | Sort direction |

---

## ✨ Features

### Backend
- JWT authentication with 7-day token expiry
- Password hashing with bcryptjs
- Input validation with express-validator
- CORS configured for frontend origin
- Pagination, filtering & sorting on tasks
- Global error handler (validation, cast, server errors)
- Swagger API docs at `/api/docs`
- Vercel serverless deployment ready

### Frontend
- Login / Register with animated tab switch
- Protected routes — auto redirect to login if unauthenticated
- Dashboard with 4 stat cards (Total, Pending, In Progress, Completed)
- Task cards grid with priority color coding
- Create / Edit / Delete tasks with inline form
- Filter tasks by status and priority
- Dark glassmorphism design with custom Tailwind theme
- Responsive layout for all screen sizes

---

## ☁️ Deployment

### Backend — Vercel

The backend is deployed as a Vercel serverless function.

**`vercel.json`**
```json
{
  "version": 2,
  "builds": [{ "src": "src/server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "src/server.js" }]
}
```

**Vercel environment variables to set:**

```
MONGO_URI        → MongoDB Atlas connection string
JWT_SECRET       → Secret key for signing tokens
JWT_EXPIRES_IN   → 7d
NODE_ENV         → production
FRONTEND_URL     → https://your-frontend.vercel.app
```

### Frontend — Static Deploy

```bash
npm run build   # outputs to dist/
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.
Set `VITE_API_URL=https://your-backend.vercel.app` in your host's env variables.

---

## 🔐 Environment Variables Reference

| Variable | Where | Description |
|---|---|---|
| `MONGO_URI` | Backend | MongoDB Atlas connection string |
| `JWT_SECRET` | Backend | Secret used to sign JWT tokens |
| `JWT_EXPIRES_IN` | Backend | Token lifetime (e.g. `7d`) |
| `PORT` | Backend | Local server port (default: `5000`) |
| `NODE_ENV` | Backend | `development` or `production` |
| `FRONTEND_URL` | Backend | CORS allowed origin |
| `VITE_API_URL` | Frontend | Backend base URL (empty = use proxy) |

---

## 🎨 Custom Theme Colors

```js
// tailwind.config.js
colors: {
  bg:       '#0a0a0f',   // Page background
  surface:  '#12121a',   // Card background
  surface2: '#1a1a26',   // Secondary surface
  accent:   '#7c6ff7',   // Purple accent
  accent2:  '#f7c96f',   // Yellow accent
  accent3:  '#6ff7c9',   // Teal accent
  danger:   '#ff4d6d',   // Red / delete
  success:  '#06d6a0',   // Green / completed
}
```

---

## 📝 License

MIT — feel free to use and modify.

---

<p align="center">Built with ❤️ using React, Node.js & MongoDB</p>