# LeadDesk Mini - Freelance CRM

A premium, full-stack lead capture and management system built for the **Digital Heroes Training Task**. 

This application was intentionally tailored for **Freelancers** rather than a generic audience. It features a modern, high-converting "SaaS-style" landing page for clients to submit inquiries, and a secure, glassmorphic administrative dashboard for the freelancer to track their pipeline, view analytics, and export data.

## 🚀 Live Demo
- **Public Landing Page:** https://digital-heroes-assignment-fnp3y5inn.vercel.app/
- **Admin Dashboard:** https://digital-heroes-assignment-fnp3y5inn.vercel.app/admin
- **Test Credentials:** `admin@leaddesk.com` / `password123`

---

## 🎨 Design & Product Decisions
To ensure this product stands out, I went beyond the base requirements and focused heavily on product judgment and UX:
1. **Niche Targeting:** The copy and budget tiers are specifically designed for freelance client acquisition.
2. **Premium Glassmorphism UI:** I implemented a custom, highly polished asymmetric layout using Tailwind CSS, featuring ambient background depth, translucent glass panels (`backdrop-blur`), and interactive micro-animations. 
3. **Bonus Features:** I added an **Analytics Overview** and a **CSV Export** tool to the Admin dashboard, anticipating that freelancers need to measure pipeline health and migrate data easily.
4. **Typography:** Imported Google's `Inter` font globally to elevate the standard HTML feel to a venture-backed SaaS aesthetic.

---

## 🏗️ Technical Architecture & Auth Approach

### Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Axios, React Router, Lucide React
- **Backend:** Node.js, Express, Mongoose, JSONWebToken (JWT), Bcrypt.js
- **Database:** MongoDB Atlas

### Authentication & Security (Task B)
I chose to implement a **true JWT authentication flow from scratch** rather than relying on a heavy third-party library or simple hardcoded strings. 
1. **Password Hashing:** When the Admin user is created via the seed script, `bcrypt.js` intercepts the save and hashes the password in the database.
2. **Stateless JWTs:** Upon successful login at `/api/auth/login`, the server issues a signed JWT. The React client stores this token in `localStorage`.
3. **Protected Routes:** All frontend Axios requests to protected backend routes (`GET /api/leads`, `PATCH /api/leads`) include the token in the `Authorization: Bearer <token>` header. The Express `auth.js` middleware intercepts and verifies this signature before allowing access.
4. **React Router Protection:** The frontend utilizes a `<ProtectedRoute>` wrapper that redirects unauthenticated users back to `/login`.

### Data Model (MongoDB)
I chose MongoDB Atlas over a local SQLite file to ensure seamless scalability and compatibility with serverless hosting environments like Render.

**Lead Schema:**
- `name` (String, required)
- `email` (String, required)
- `budget` (String, required)
- `message` (String, required)
- `status` (String, Enum: ['New', 'Contacted', 'Closed'], default: 'New')
- `createdAt` (Date, default: Date.now)

**Admin Schema:**
- `email` (String, required, unique)
- `password` (String, required, securely hashed)

---

## 🤖 AI Usage Statement
In completing this assignment, I utilized an AI coding assistant to accelerate the development process. Specifically, I leveraged AI to rapidly scaffold the initial React component structures and boilerplate Express routing. I also used it to quickly transition my data models from SQLite (my initial local prototype) to MongoDB Atlas when finalizing the backend architecture. However, all core architectural decisions—such as the implementation flow of JWT authentication, the specific "Freelance CRM" niche, and the premium glassmorphic UI design choices—were heavily directed and reviewed by me to ensure they met the premium standard required by this task.

---

## 💻 Running Locally

### Prerequisites
- Node.js installed
- A MongoDB Atlas connection string

### Backend Setup
1. `cd server`
2. `npm install`
3. Create a `.env` file with `PORT=5000`, `MONGO_URI=<your-uri>`, and `JWT_SECRET=<your-secret>`
4. Run `node seed.js` to create the default admin user.
5. Run `npm run dev` to start the backend.

### Frontend Setup
1. `cd client`
2. `npm install`
3. Create a `.env` file with `VITE_API_URL=http://localhost:5000`
4. Run `npm run dev` to start the React app.

---
*Built for Digital Heroes Training Task.*
