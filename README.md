# TaskFlow - Personal Task Manager Dashboard

TaskFlow is a premium, recruiter-grade personal task manager dashboard designed to manage daily operations, track accomplishments, and analyze workflow performance. Built as a full-stack JavaScript application, TaskFlow replicates the visual polish and user experience of leading SaaS products like Linear, Notion, and Asana.

---

## 🚀 Key Features

### 1. Unified Tasks Dashboard
- **Interactive KPI Stats:** Count-up animations with custom background gradients (Total, Active, Completed, Overdue). Click stats to instantly filter the task list.
- **Segmented Control Filter Tabs:** Intuitive tabs to isolate "All", "Active", and "Completed" tasks.
- **Quick Action capsule buttons:** Floating badges for quick-filtering tasks by High Priority, Due Today, and Completed.
- **Task Health Indicator Dot:** Visual color pulse indicating task health (Green: Healthy, Yellow: Approaching Deadline, Red: Overdue).
- **Responsive Layout:** Exquisite presentation on 1440px desktop, 1024px laptop, 768px tablet, and 480px mobile screens.

### 2. Task Management (CRUD)
- Create new tasks with title, description, priority (High, Medium, Low), and due date.
- Update task details through pre-populated edit forms.
- Toggle task completed status.
- Delete tasks via confirmation modals.

### 3. Analytics Sidebar Widgets
- **Achievements Badge system:** Unlocks milestones based on completed counts, consecutive streaks, and deadline-slaying performance.
- **Top Performer Profile:** Dynamic user ranking tier (Elite, Pro, Rookie, Novice) and productivity score calculated from task completion ratios and overdue penalties.
- **Productivity Streak Tracker:** Real-time consecutive daily tracking of completed tasks with custom motivational messages.
- **Task Allocation Segmented Doughnut:** Visual representation of task distribution (Active vs. Completed vs. Overdue) using custom SVG rendering.
- **Overall Progress Tracker:** Compact progress bar aligned side-by-side with dynamic percentage completion rates.
- **Upcoming Deadlines List:** Closest deadlines sorted dynamically by nearest due date with relative timing alerts.
- **Recent Activity Feed:** Relative timestamp logs tracking task actions (created, updated, completed, deleted).

---

## 💻 Tech Stack

- **Frontend:** React (JS/JSX), Vite, Lucide React (Icons), Vanilla CSS (Flexbox & Grid).
- **Backend:** Node.js, Express.
- **Database/Persistence:** JSON-file database storage (`tasks.json`) for local records persistence.
- **Dev Servers:** Vite HMR dev server (Port 3000), Express API server (Port 5000) with custom API route proxy.

---

## 🛠️ Folder Structure

```
studio-graphene-task-manager/
├── backend/
│   ├── node_modules/
│   ├── server.js            # Express API server & seeder logic
│   ├── tasks.json           # JSON Database file
│   └── package.json
├── frontend/
│   ├── dist/                # Production distribution files
│   ├── node_modules/
│   ├── src/
│   │   ├── components/      # Modular React Components
│   │   │   ├── Achievements.jsx
│   │   │   ├── ActivityFeed.jsx
│   │   │   ├── AnimatedNumber.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── DoughnutChart.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── OverdueBanner.jsx
│   │   │   ├── ProductivityScore.jsx
│   │   │   ├── ProductivityStreak.jsx
│   │   │   ├── ProgressTracker.jsx
│   │   │   ├── QuickActions.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Stats.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── Toast.jsx
│   │   ├── App.jsx          # Main application coordinator
│   │   ├── index.css        # Premium SaaS Design System styles
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js       # Vite build & proxy routes setup
│   └── package.json
├── package.json
└── README.md
```

---

## 📥 Installation & Setup

Ensure you have **Node.js** (v16+) and **npm** installed on your system.

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 3. Running the Application locally
You can start both backend and frontend servers using the main npm dev scripts:

To start the backend server (starts on `http://localhost:5000`):
```bash
cd backend
npm start
```

To start the frontend developer server (starts on `http://localhost:3000`):
```bash
cd ../frontend
npm run dev
```

Open `http://localhost:3000` in your web browser.

---

## 🔌 API Endpoints

The Express server exposes the following RESTful endpoints for tasks CRUD operations:

| Method | Endpoint | Description |
|---|---|---|
| **GET** | `/api/tasks` | Retrieves all tasks sorted by newest creation date first. Includes auto-seeding if total count < 10. |
| **POST** | `/api/tasks` | Creates a new task. Requires `title` payload. |
| **PUT** | `/api/tasks/:id` | Modifies title, description, priority, or due date of an existing task. |
| **PATCH** | `/api/tasks/:id/toggle` | Toggles the completion status of a task and updates timestamps. |
| **DELETE** | `/api/tasks/:id` | Deletes a task from database records. |

---

## 🔮 Future Improvements

1. **User Authentication:** Integrate token-based JWT credentials login, logout, and access permissions.
2. **Persistent Database:** Migrate database layer from `tasks.json` records to a SQL relational DB like SQLite or Postgres.
3. **Collaboration Features:** Real-time web sockets updates to allow team task assignments and notifications.
