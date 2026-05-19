# FlowSync

FlowSync is a recruiter-ready MERN stack collaborative project management platform inspired by Trello, Jira, Asana, and Notion task boards. It is designed as a SaaS-style portfolio project with realtime collaboration, role-based access control, authentication, dashboards, and a polished product UI.

## Features

- JWT authentication with bcrypt password hashing
- Workspace, project, board, and task management
- Realtime Socket.IO updates for board movement, comments, and notifications
- Role-based workspace access for admin, manager, and member roles
- Kanban board with drag-and-drop task movement
- Task details modal with comments, checklist items, attachments, and activity logs
- Dashboard analytics with charts and progress summaries
- Notifications center with unread/read state
- Profile editing with avatar URL support
- Dark/light theme toggle
- Responsive glassmorphism SaaS UI with motion transitions

## Tech Stack

- Frontend: React, Tailwind CSS, React Router DOM, Axios, Framer Motion, React Hot Toast, Socket.IO Client, Recharts
- Backend: Node.js, Express.js, Socket.IO
- Database: MongoDB, Mongoose
- Auth: JWT, bcryptjs
- Deployment: Vercel for frontend, Render for backend, MongoDB Atlas for database

## Project Structure

```text
flowsync/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── sockets/
│   ├── services/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── utils/
│   └── vite.config.js
└── README.md
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Create a `.env` file at the project root using the values from `.env.example`.

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/flowsync
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
PORT=5000
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the app

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` and backend runs on `http://localhost:5000`.

## Demo Credentials

The backend seeds demo users when MongoDB is not configured.

- Admin: `ava@flowsync.dev` / `Admin123!`
- Manager: `noah@flowsync.dev` / `Manager123!`
- Member: `maya@flowsync.dev` / `Member123!`

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Workspaces

- `GET /api/workspaces`
- `POST /api/workspaces`
- `GET /api/workspaces/:id`
- `POST /api/workspaces/invite`

### Projects

- `GET /api/projects?workspaceId=...`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

### Boards

- `POST /api/boards`
- `GET /api/boards/:id`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/move`
- `DELETE /api/tasks/:id`

### Comments

- `GET /api/comments/:taskId`
- `POST /api/comments`

### Notifications

- `GET /api/notifications`
- `PUT /api/notifications/read`

### Dashboard

- `GET /api/dashboard`

### Admin

- `PUT /api/admin/role`
- `GET /api/admin/workspace`

## Socket.IO Events

### Client to server

- `workspace:join` joins a workspace room
- `board:join` joins a board room
- `task:move` broadcasts task movement
- `comment:create` broadcasts live comment activity

### Server to client

- `task:updated`
- `comment:new`
- `notification:new`
- `activity:new`

## Deployment

### Backend on Render

1. Create a new Render Web Service.
2. Set the root directory to the repository root or `backend` depending on your deployment strategy.
3. Use `npm install` as the build command if deploying from the repository root.
4. Set the start command to `npm run dev --workspace backend` for development or `node server.js` inside the backend folder for production-style deployment.
5. Add environment variables for `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `PORT`.

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend` if deploying the client separately.
3. Set `VITE_API_URL` to your Render backend URL.
4. Build command: `npm run build`
5. Output directory: `dist`

### MongoDB Atlas

1. Create an Atlas cluster.
2. Add a database user.
3. Whitelist your deployment IP or enable access for your environment.
4. Copy the Atlas connection string into `MONGODB_URI`.

## Screenshots

Add screenshots of these surfaces to the final submission:

- Landing page
- Dashboard analytics
- Kanban project board
- Task details modal
- Notifications center
- Profile page
- Admin settings page

## Notes

- The app includes seeded demo data when MongoDB is not configured so the UI can still be explored locally.
- The codebase is intentionally structured for portfolio and recruiter review, not as a beginner CRUD demo.
