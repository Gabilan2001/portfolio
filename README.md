# Portfolio Management System

A full-stack MERN portfolio website with an Admin Dashboard for dynamic content management.

**Built for:** Sivanesan Gabilan — Software Engineering Student, SLIIT

## Features

### Public Portfolio
- Hero section with animated statistics
- About page with biography, education & experience
- Skills with search, filter & progress bars
- Projects with detail pages, live demo & GitHub links
- Blog with draft/publish workflow
- Experience timeline
- Certificates showcase
- Contact form with database storage
- Dynamic content blocks (achievements, timeline, gallery, etc.)
- Dark/Light mode toggle
- Fully responsive design
- Page view analytics tracking

### Admin Dashboard
- JWT authentication
- Profile management with photo & CV upload
- CRUD for Skills, Projects, Blogs, Experience, Certificates
- Dynamic block system (create, reorder, hide/show)
- Message inbox
- Analytics dashboard
- Password change settings
- Cloudinary image uploads

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Storage | Cloudinary |
| UI Icons | Lucide React |

## Project Structure

```
portfolio/
├── backend/
│   ├── config/          # DB & Cloudinary config
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth & upload middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── seed.js          # Database seeder
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Theme & Auth context
│       ├── hooks/       # Custom hooks
│       ├── pages/       # Public & Admin pages
│       ├── routes/      # Protected routes
│       └── services/    # API service layer
├── DEPLOYMENT.md
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_EMAIL=your_email@gmail.com
ADMIN_PASSWORD=YourSecurePassword
CLIENT_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Database

```bash
npm run seed
```

### 4. Run Development Servers

Terminal 1 — Backend:
```bash
npm run dev:backend
```

Terminal 2 — Frontend:
```bash
npm run dev:frontend
```

- **Portfolio:** http://localhost:5173
- **Admin Panel:** http://localhost:5173/admin/login
- **API:** http://localhost:5001/api

> **Note:** Port 5001 is used instead of 5000 because macOS often reserves port 5000 for AirPlay.

### Default Admin Credentials (after seed)
- **Email:** sivanesangabilan2001@gmail.com
- **Password:** Admin@Portfolio2026

> Change your password immediately after first login via Admin → Settings.

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/login | Admin login | No |
| GET | /api/profile | Get profile | No |
| PUT | /api/profile | Update profile | Yes |
| GET | /api/skills | Get skills | No |
| POST | /api/skills | Create skill | Yes |
| GET | /api/projects | Get projects | No |
| GET | /api/projects/:id | Get project (tracks views) | No |
| POST | /api/projects | Create project | Yes |
| GET | /api/blogs | Get blogs | No |
| POST | /api/messages | Submit contact form | No |
| GET | /api/analytics/dashboard | Dashboard stats | Yes |
| POST | /api/analytics/track | Track page view | No |

## Database Collections

- `users` — Admin accounts
- `profiles` — Portfolio profile data
- `skills` — Technical skills
- `projects` — Portfolio projects
- `blogs` — Blog posts
- `certificates` — Certifications
- `experiences` — Work & education
- `blocks` — Dynamic content blocks
- `messages` — Contact form submissions
- `analytics` — Page/project/blog view tracking

## License

MIT
