# LeadDesk Mini

A full-stack lead capture application built for the Digital Heroes Training Task. 
It features a public-facing lead capture form and a secured administrative dashboard for managing inquiries.

## Features
- **Public Landing Page:** Beautiful, premium glassmorphic UI to capture leads.
- **Client & Server Validation:** Ensures all required fields and valid emails are provided.
- **Secure Admin Dashboard:** JWT-based authentication protecting sensitive lead data.
- **Lead Management:** Real-time search and status toggling (New, Contacted, Closed).

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS (v3.4.17), Axios, React Router, Lucide React
- **Backend:** Node.js, Express, Mongoose, JSONWebToken, Bcrypt.js
- **Database:** MongoDB Atlas

## AI Usage Statement
In completing this assignment, I utilized an AI coding assistant to accelerate the development process. Specifically, I leveraged AI to rapidly scaffold the initial React component structures and boilerplate Express routing. I also used it to quickly transition my data models from SQLite (my initial local prototype) to MongoDB Atlas when finalizing the backend architecture. However, all core architectural decisions—such as the implementation flow of JWT authentication, securing routes, and UI design choices—were heavily directed and reviewed by me to ensure they met the premium standard required by this task.

## Data Model

The application uses two primary collections in MongoDB:

### 1. Lead
Stores information submitted by users on the public landing page.
- `name` (String, required)
- `email` (String, required)
- `budget` (String, required)
- `message` (String, required)
- `status` (String, enum: `['New', 'Contacted', 'Closed']`, default: `New`)
- `createdAt` / `updatedAt` (Timestamps)

### 2. Admin
Stores administrator credentials for accessing the protected dashboard.
- `email` (String, required, unique)
- `password` (String, hashed via bcrypt)

## Authentication Approach

The admin dashboard is secured using a **JSON Web Token (JWT)** strategy:
1. **Password Hashing:** When an Admin is created, their password is automatically hashed using `bcryptjs` (salt rounds: 10) in a Mongoose `pre('save')` hook.
2. **Login:** The client sends an email and password to `/api/auth/login`. The server compares the provided password with the hashed password in the database.
3. **Token Generation:** Upon successful verification, the server generates a JWT signed with a `JWT_SECRET` and returns it to the client.
4. **Client Storage & Routing:** The React frontend stores this token in `localStorage`. The `/admin` route is wrapped in a `ProtectedRoute` component that checks for the existence of this token; if missing, it redirects to `/login`.
5. **Protected API Routes:** Any request from the dashboard to fetch or update leads (e.g., `GET /api/leads` and `PATCH /api/leads/:id`) includes the token in the `Authorization: Bearer <token>` header. An Express middleware (`auth.js`) intercepts these requests, verifies the token's signature, and denies access (`401 Unauthorized`) if invalid or missing.

## Getting Started Locally

1. Clone the repository
2. Install dependencies:
   - `cd client && npm install`
   - `cd ../server && npm install`
3. Set up environment variables:
   - `server/.env`: Requires `DATABASE_URL`, `JWT_SECRET`, and `PORT`
   - `client/.env`: Requires `VITE_API_URL`
4. Seed the database (creates the default admin account):
   - `cd server && node seed.js`
5. Run the servers:
   - Client: `npm run dev`
   - Server: `npm run dev`

### Test Credentials
- **Email:** admin@leaddesk.com
- **Password:** password123
