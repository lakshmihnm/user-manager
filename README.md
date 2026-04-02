# User Manager — Full Stack App

A full-stack user management application built with **React.js** (frontend), **Node.js + Express** (backend), **PostgreSQL** (database), and **SCSS** (styling).

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js 18, SCSS (Sass)            |
| Backend    | Node.js, Express.js                 |
| Database   | PostgreSQL                          |
| HTTP       | Axios (client), CORS (server)       |
| Fonts      | DM Sans, DM Serif Display, JetBrains Mono |

---

## Project Structure

```
user-manager/
├── backend/
│   ├── controllers/
│   │   └── userController.js     # Business logic for user CRUD
│   ├── db/
│   │   └── index.js              # PostgreSQL pool + table init
│   ├── routes/
│   │   └── users.js              # Express routes: GET, POST, DELETE
│   ├── .env.example              # Environment variable template
│   ├── package.json
│   └── server.js                 # Entry point, Express app
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── users.js          # Axios API helpers
    │   ├── components/
    │   │   ├── UserForm.jsx       # Create user form
    │   │   └── UserList.jsx       # User grid with search & filter
    │   ├── styles/
    │   │   ├── _variables.scss    # SCSS tokens & base styles
    │   │   ├── App.scss
    │   │   ├── UserForm.scss
    │   │   └── UserList.scss
    │   ├── App.jsx
    │   └── index.js
    └── package.json
```

---

## Prerequisites

Make sure the following are installed on your machine:

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) v9+
- [PostgreSQL](https://www.postgresql.org/) v14+

---

## Step 1 — PostgreSQL Setup

### 1.1 Start PostgreSQL

**macOS (Homebrew):**
```bash
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo service postgresql start
```

**Windows:** Start PostgreSQL from Services or pgAdmin.

### 1.2 Create the Database

```bash
psql -U postgres
```

Inside the psql shell:

```sql
CREATE DATABASE user_manager;
\q
```

> The `users` table is created **automatically** when the backend starts.

---

## Step 2 — Backend Setup

### 2.1 Navigate to the backend folder

```bash
cd user-manager/backend
```

### 2.2 Install dependencies

```bash
npm install
```

### 2.3 Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=user_manager
DB_USER=postgres
DB_PASSWORD=your_password_here
```

### 2.4 Start the backend server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

The server starts at **http://localhost:5000**

You should see:
```
✅ Database initialized — users table ready
🚀 Server running at http://localhost:5000
```

---

## Step 3 — Frontend Setup

### 3.1 Navigate to the frontend folder

```bash
cd user-manager/frontend
```

### 3.2 Install dependencies

```bash
npm install
```

### 3.3 Start the React dev server

```bash
npm start
```

The app opens at **http://localhost:3000**

> The `proxy` field in `frontend/package.json` forwards all `/api` calls to `http://localhost:5000`, so no CORS issues in development.

---

## API Reference

Base URL: `http://localhost:5000/api`

### Create a User

```
POST /users
Content-Type: application/json

{
  "id": "usr_001",
  "name": "Jane Smith",
  "role": "Developer"
}
```

**Success 201:**
```json
{
  "message": "User created successfully.",
  "user": { "id": "usr_001", "name": "Jane Smith", "role": "Developer", "created_at": "..." }
}
```

**Error 400** — missing fields  
**Error 409** — duplicate ID

---

### Get Users (with search & sort)

```
GET /users?search=jane&searchField=name&sortBy=name&order=ASC
```

**Query params:**

| Param         | Values                        | Default      |
|---------------|-------------------------------|--------------|
| `search`      | any string                    | —            |
| `searchField` | `name` \| `role`              | `name`       |
| `sortBy`      | `name` \| `id` \| `created_at` | `created_at` |
| `order`       | `ASC` \| `DESC`               | `ASC`        |

**Success 200:**
```json
{
  "users": [...],
  "total": 5
}
```

---

### Delete a User

```
DELETE /users/:id
```

**Success 200:**
```json
{
  "message": "User deleted.",
  "user": { "id": "usr_001", ... }
}
```

**Error 404** — user not found

---

### Health Check

```
GET /health
→ { "status": "ok" }
```

---

## Features

### Create User Form
- Three required fields: **ID**, **Name**, **Role**
- Inline field validation with clear error messages
- ID format validation (alphanumeric, `_`, `-` only)
- Duplicate ID detection (from API)
- Success/error feedback message after submission
- Responsive 3-column → 2-column → 1-column grid layout

### User Directory
- **Responsive card grid** — auto-fills columns based on viewport
- **Search** by Name or Role (debounced 300ms)
- **Sort** by Date Added, Name, or ID
- **Order** toggle: Ascending ↑ / Descending ↓
- Results count with active search info
- Avatar initials auto-generated from name
- Role displayed as a badge
- Delete user with confirmation dialog
- Card entrance animations

---

## Database Schema

```sql
CREATE TABLE IF NOT EXISTS users (
  id          VARCHAR(100)  PRIMARY KEY,
  name        VARCHAR(255)  NOT NULL,
  role        VARCHAR(100)  NOT NULL,
  created_at  TIMESTAMP     DEFAULT NOW()
);
```

---

## Running Both Servers Together

You can use two terminal tabs, or install `concurrently`:

```bash
npm install -g concurrently
concurrently "cd backend && npm run dev" "cd frontend && npm start"
```

---

## Troubleshooting

| Problem | Solution |
|--------|---------|
| `ECONNREFUSED` on backend start | PostgreSQL is not running — start it first |
| `relation "users" does not exist` | DB name mismatch in `.env` — check `DB_NAME` |
| Frontend shows network errors | Ensure backend is running on port 5000 |
| Port 3000 in use | `PORT=3001 npm start` |
| Port 5000 in use | Change `PORT` in `.env` |

---

## Environment Variables Reference

| Variable      | Description              | Default       |
|---------------|--------------------------|---------------|
| `PORT`        | Backend server port      | `5000`        |
| `DB_HOST`     | PostgreSQL host          | `localhost`   |
| `DB_PORT`     | PostgreSQL port          | `5432`        |
| `DB_NAME`     | Database name            | `user_manager`|
| `DB_USER`     | PostgreSQL username      | `postgres`    |
| `DB_PASSWORD` | PostgreSQL password      | *(required)*  |
