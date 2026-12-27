# Adil Bilal — MERN Stack Portfolio 🚀

A complete **MERN (MongoDB, Express, React, Node.js)** portfolio website for **Adil Bilal** — ML/DL Engineer, BSCS student at **Bahria University, Lahore Campus**.

Everything on the site is data-driven from MongoDB and editable through a built-in **JWT-secured Admin Panel** — no code changes needed to update projects, skills, experience or read contact messages.

## ✨ Features

### Public Site (React + Vite)
- **Hero** with typewriter effect, terminal mockup, availability badge & social links
- **Stats** row (projects, deployed models, CGPA, certifications)
- **Services** ("What I Do") section
- **Featured Projects** (pulled from API)
- **Projects page** with category filters (ML / DL / CV / NLP / Web)
- **About page** with bio, code-card, **animated skill bars** grouped by category, and an **experience/education timeline**
- **Contact page** — form submissions are saved to MongoDB (rate-limited + validated)
- Fully responsive, dark AI-themed design, scroll-reveal animations, custom 404

### Admin Panel (`/admin`)
- Login with JWT authentication (bcrypt-hashed passwords)
- Dashboard with content counts & unread message counter
- Full **CRUD**: Projects, Skills, Experience/Education
- **Inbox**: view, mark read/unread, reply via mailto, delete messages

### Backend (Express + Mongoose)
- RESTful API: `/api/auth`, `/api/projects`, `/api/skills`, `/api/experiences`, `/api/contact`, `/api/profile`, `/api/health`
- Auth middleware, rate limiting, central error handling, CORS
- Serves the built React app in production (single-server deploy)

## 📁 Project Structure

```
├── server/               # Node + Express + MongoDB (Mongoose)
│   ├── models/           # Admin, Project, Skill, Experience, Message, Profile
│   ├── routes/           # auth, projects, skills, experiences, messages, profile
│   ├── middleware/       # JWT protect, error handlers
│   ├── seed.js           # Seeds DB with Adil's data + admin account
│   └── server.js         # App entry point
├── client/               # React 18 + Vite
│   └── src/
│       ├── components/   # Navbar, Footer, ProjectCard, TypeWriter, Reveal
│       ├── pages/        # Home, Projects, About, Contact, NotFound
│       ├── admin/        # Login, Dashboard, Manage*, Messages, ProtectedRoute
│       ├── context/      # AuthContext (JWT session)
│       └── styles/       # Global CSS design system
└── package.json          # Root scripts (dev runs both)
```

## 🛠 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (`mongod`) **or** a MongoDB Atlas URI

### 1. Install

```bash
npm run install-all
```

### 2. Configure

```bash
cp server/.env.example server/.env
# edit MONGO_URI (local or Atlas) and JWT_SECRET
```

### 3. Seed the database

```bash
npm run seed
```

Creates sample projects/skills/experience/profile plus the admin account:
- **Email:** `admin@adilbilal.dev`
- **Password:** `admin123` ← change it after first login!

### 4. Run (development)

```bash
npm run dev
```

- Frontend: http://localhost:5173 (proxies `/api` → backend)
- Backend:  http://localhost:5000
- Admin:    http://localhost:5173/admin

### 5. Production build

```bash
npm run build     # builds React app into client/dist
npm start         # Express serves API + built frontend on one port
```

## 🔌 API Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/login` | public | Get JWT |
| GET  | `/api/auth/me` | admin | Current admin |
| GET  | `/api/projects?category=&featured=` | public | List projects |
| POST/PUT/DELETE | `/api/projects/:id?` | admin | CRUD projects |
| GET  | `/api/skills` | public | List skills |
| POST/PUT/DELETE | `/api/skills/:id?` | admin | CRUD skills |
| GET  | `/api/experiences?type=` | public | Timeline |
| POST/PUT/DELETE | `/api/experiences/:id?` | admin | CRUD timeline |
| POST | `/api/contact` | public | Submit message (rate-limited) |
| GET/PUT/DELETE | `/api/contact...` | admin | Manage inbox |
| GET/PUT | `/api/profile` | public/admin | Site content |

## 🎨 Customization

- **Content**: log into `/admin` and edit everything live.
- **Links/socials**: update `profile` keys via admin API or `server/seed.js`.
- **Theme**: tweak CSS variables at the top of `client/src/styles/index.css`.

Built with ❤️ using the MERN stack — © 2026 Adil Bilal.
