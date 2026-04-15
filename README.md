# 📚 LearnSphere — Full-Stack E-Learning Platform

A complete e-learning platform with a **Node.js + Express + MongoDB** backend and a **React + Vite** frontend.

---

## 📁 Project Structure

```
learnsphere/
├── backend/          ← Express API server
│   ├── config/       ← Database connection
│   ├── controllers/  ← Route logic
│   ├── middleware/   ← Auth middleware (JWT)
│   ├── models/       ← Mongoose schemas
│   ├── routes/       ← API endpoints
│   ├── utils/        ← Seed helpers
│   ├── server.js     ← Entry point
│   ├── seed.js       ← Database seeder
│   └── .env.example  ← Environment template
│
└── frontend/         ← React + Vite app
    ├── src/
    │   ├── components/   ← Navbar, Footer, CourseCard
    │   ├── context/      ← AuthContext (global user state)
    │   ├── pages/        ← Home, Courses, CourseDetail, Login, Register, Dashboard, Admin
    │   ├── utils/        ← Axios API client
    │   ├── App.jsx       ← Router + layout
    │   ├── main.jsx      ← Entry point
    │   └── index.css     ← Global styles + CSS variables
    ├── index.html
    ├── vite.config.js    ← Dev server + API proxy
    └── package.json
```

---

## ⚙️ Prerequisites

Make sure you have these installed before starting:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| MongoDB | v6+ | https://mongodb.com/try/download/community |
| npm | v9+ | comes with Node.js |

> **Tip:** In VS Code, install the **MongoDB for VS Code** extension to browse your database visually.

---

## 🚀 Quick Start (Step by Step)

### Step 1 — Clone / Open the project in VS Code

Open the `learnsphere` folder in VS Code:
```
File → Open Folder → select learnsphere/
```

### Step 2 — Set up the Backend

Open a terminal in VS Code (`Ctrl + `` ` ``):

```bash
cd backend
npm install
```

Create your environment file:
```bash
cp .env.example .env
```

Open `.env` and set your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/learnsphere
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=sk_test_your_stripe_key_here
CLIENT_URL=http://localhost:5173
```

> 🔑 **JWT_SECRET**: Use any long random string (e.g. `mylearnsphere_super_secret_2024`)  
> 💳 **STRIPE_SECRET_KEY**: Get a test key from https://stripe.com/docs/testing (optional for payments)

### Step 3 — Start MongoDB

Make sure MongoDB is running on your machine:

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Windows:**
```bash
net start MongoDB
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Step 4 — Seed the Database

This creates sample courses, admin user, and a student user:
```bash
# Inside the backend/ folder
npm run seed
```

You should see:
```
✅ Connected to MongoDB for seeding...
✅ Database seeded successfully!
```

**Default accounts created:**
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@learnsphere.com | admin123 |
| Student | student@learnsphere.com | student123 |

### Step 5 — Start the Backend Server

```bash
# Inside the backend/ folder
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 LearnSphere server running on port 5000
```

Test it's working: open http://localhost:5000/api/health in your browser.

### Step 6 — Set up the Frontend

Open a **second terminal** in VS Code (`+` button in terminal panel):

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

### Step 7 — Open the App 🎉

Visit **http://localhost:5173** in your browser.

---

## 🔐 User Roles

| Role | Capabilities |
|------|-------------|
| **Student** | Browse courses, enroll, track progress, earn certificates |
| **Admin** | All student actions + manage courses, view all users, see stats |

---

## 🛠️ VS Code Recommended Extensions

Install these for the best development experience:

- **ESLint** — JavaScript linting
- **Prettier** — Code formatting
- **MongoDB for VS Code** — Browse your database
- **Thunder Client** — Test API endpoints (like Postman, but in VS Code)
- **GitLens** — Git history and blame
- **Auto Rename Tag** — Auto rename paired HTML/JSX tags

---

## 📡 API Endpoints Reference

### Auth
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get current user | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |

### Courses
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/courses` | List all courses (with filters) | No |
| GET | `/api/courses/:id` | Get single course with modules | No |
| POST | `/api/courses` | Create course | Admin |
| PUT | `/api/courses/:id` | Update course | Admin |
| DELETE | `/api/courses/:id` | Delete course | Admin |

### Enrollments
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/enrollments` | Enroll in a course | Yes |
| GET | `/api/enrollments/my` | Get my enrollments | Yes |

### Admin
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/admin/stats` | Platform statistics | Admin |
| GET | `/api/admin/users` | All users | Admin |
| GET | `/api/admin/courses` | All courses (incl. unpublished) | Admin |

---

## 🔍 Query Parameters for Courses

```
GET /api/courses?category=Programming&level=Beginner&search=react&page=1&limit=9
```

| Param | Values | Example |
|-------|--------|---------|
| `category` | Any category name | `Web Development` |
| `level` | `Beginner`, `Intermediate`, `Advanced` | `Intermediate` |
| `search` | Any string | `react hooks` |
| `page` | Number | `2` |
| `limit` | Number | `9` |

---

## 🎨 Frontend Customization

### Changing Colors

Edit `frontend/src/index.css` — all colors are CSS variables at the top:

```css
:root {
  --bg-primary: #0a0a0f;     /* Main background */
  --purple: #a855f7;          /* Primary accent */
  --indigo: #6366f1;          /* Secondary accent */
  --gradient: linear-gradient(135deg, #6366f1, #a855f7);
  /* ... */
}
```

### Changing Fonts

The app uses **Playfair Display** (headings) and **DM Sans** (body). To change:
1. Update the Google Fonts link in `frontend/index.html`
2. Update `--font-display` and `--font-body` in `index.css`

---

## 🐛 Troubleshooting

**"Cannot connect to MongoDB"**
- Make sure MongoDB is running (see Step 3)
- Check your `MONGODB_URI` in `.env`

**"Port 5000 already in use"**
- Change `PORT=5001` in `.env` and update the proxy in `frontend/vite.config.js`

**Frontend shows blank page / API errors**
- Make sure backend is running on port 5000
- Check the browser console (F12) for errors
- The Vite proxy in `vite.config.js` routes `/api/*` to `localhost:5000`

**JWT errors / "Not authorized"**
- Make sure `JWT_SECRET` is set in `.env`
- Try logging out and logging back in
- Clear localStorage in browser DevTools → Application → Local Storage

**Seed script fails**
- Make sure MongoDB is running before seeding
- Check your `MONGODB_URI` matches the running MongoDB instance

---

## 📦 Building for Production

### Backend
```bash
cd backend
npm start    # runs with node (no hot reload)
```

### Frontend
```bash
cd frontend
npm run build    # creates dist/ folder
npm run preview  # preview the production build locally
```

For production deployment, serve the `frontend/dist/` folder with a static host (Vercel, Netlify, etc.) and deploy the backend to Railway, Render, or a VPS.

---

## 🧪 Testing the API with Thunder Client

1. Install **Thunder Client** extension in VS Code
2. Create a new request: `POST http://localhost:5000/api/auth/login`
3. Set body (JSON):
```json
{
  "email": "admin@learnsphere.com",
  "password": "admin123"
}
```
4. Copy the `token` from the response
5. For protected routes, add header: `Authorization: Bearer <your_token>`

---

## 📄 License

MIT — free to use and modify for personal and commercial projects.

---

Built with ❤️ using **Node.js**, **Express**, **MongoDB**, **React**, and **Vite**.
