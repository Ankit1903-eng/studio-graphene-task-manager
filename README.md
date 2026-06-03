# 🚀 TaskFlow - Personal Task Manager Dashboard

TaskFlow is a premium, recruiter-grade personal task management dashboard designed to streamline daily workflows, monitor productivity, and visualize task performance through interactive analytics.

Built as a full-stack JavaScript application, TaskFlow combines a modern SaaS-inspired UI with complete task management functionality, making it suitable for individuals, students, and professionals.

---

## 🌐 Live Demo

### Frontend

https://studio-graphene-task-manager.vercel.app

### Backend API

https://studio-graphene-task-manager.onrender.com/api/tasks

### GitHub Repository

https://github.com/Ankit1903-eng/studio-graphene-task-manager

---

# ✨ Features

## 📋 Task Management (CRUD)

* Create new tasks
* Edit existing tasks
* Delete tasks with confirmation modal
* Mark tasks as completed
* Store task title, description, priority, and due date
* Persistent data storage using JSON database

---

## 📊 Dashboard Analytics

### KPI Cards

* Total Tasks
* Active Tasks
* Completed Tasks
* Overdue Tasks

### Productivity Insights

* Completion percentage tracking
* Productivity score calculation
* Top performer ranking
* Progress tracking bar

### Deadline Monitoring

* Upcoming deadline alerts
* Overdue task warnings
* Due-today indicators

---

## 🏆 Achievement System

Unlock achievements based on productivity:

* First Milestone
* Productivity Pro
* Streak Master
* Deadline Slayer

---

## 🔥 Productivity Tracking

* Daily productivity monitoring
* Completion streak system
* Activity feed tracking
* Performance analytics

---

## 🎨 Modern SaaS UI

Inspired by modern products like:

* Linear
* Notion
* Asana
* ClickUp

Features include:

* Responsive Design
* Glassmorphism-inspired cards
* Smooth animations
* Interactive statistics
* Clean typography
* Mobile-friendly layout
---

# 🛠️ Tech Stack

backend/
│   ├── server.js
│   ├── tasks.json
│   └── package.json

frontend/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json

## Data Storage

* JSON File Database (`tasks.json`)

* # 🏗️ Architecture

Frontend (React + Vite)
        │
        ▼
 REST API Calls
        │
        ▼
Backend (Node.js + Express)
        │
        ▼
JSON Storage (tasks.json)

Frontend hosted on Vercel.
Backend hosted on Render.

## Deployment

* Frontend: Vercel
* Backend: Render

---

# 📁 Project Structure

```text
studio-graphene-task-manager/
│
├── backend/
│   ├── server.js
│   ├── tasks.json
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── dist/
│
├── README.md
├── package.json
└── .gitignore
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/Ankit1903-eng/studio-graphene-task-manager.git
```

```bash
cd studio-graphene-task-manager
```

---

## 2. Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 3. Start Backend Server

```bash
npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

## 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 5. Start Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 🔌 API Endpoints

## Get All Tasks

```http
GET /api/tasks
```

Returns all tasks.

---

## Create Task

```http
POST /api/tasks
```

Creates a new task.

---

## Update Task

```http
PUT /api/tasks/:id
```

Updates an existing task.

---

## Toggle Completion

```http
PATCH /api/tasks/:id/toggle
```

Changes completion status.

---

## Delete Task

```http
DELETE /api/tasks/:id
```

Deletes a task.

---

# 🚀 Deployment

## Frontend (Vercel)

https://studio-graphene-task-manager.vercel.app

## Backend (Render)

https://studio-graphene-task-manager.onrender.com

---

# 📈 Future Improvements

* JWT Authentication
* User Accounts
* SQLite/PostgreSQL Integration
* Team Collaboration
* Real-time Notifications
* Dark Mode
* Drag & Drop Task Management
* Role-Based Access Control

---

# 👨‍💻 Author

**Ankit Rawat**

GitHub:
https://github.com/Ankit1903-eng

Project:
https://github.com/Ankit1903-eng/studio-graphene-task-manager

---

# ⭐ Project Highlights

✅ Full Stack Application
✅ Production Deployment
✅ Responsive UI
✅ CRUD Functionality
✅ REST API Integration
✅ Analytics Dashboard
✅ Achievement System
✅ Recruiter-Friendly Architecture

---

Built with ❤️ using React, Node.js, Express, Vite, Vercel, and Render.
