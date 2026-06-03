import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'tasks.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper functions for reading/writing the JSON database file
const readTasks = () => {
  try {
    let tasks = [];
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      tasks = JSON.parse(data || '[]');
    }

    if (tasks.length < 10) {
      // Seeding realistic 12 tasks to reach distribution requirements
      const today = new Date();
      today.setHours(0,0,0,0);
      
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const threeDaysAgo = new Date(today);
      threeDaysAgo.setDate(today.getDate() - 3);
      const threeDaysAgoStr = threeDaysAgo.toISOString().split('T')[0];

      const twoDaysAgo = new Date(today);
      twoDaysAgo.setDate(today.getDate() - 2);
      const twoDaysAgoStr = twoDaysAgo.toISOString().split('T')[0];

      const fiveDaysOut = new Date(today);
      fiveDaysOut.setDate(today.getDate() + 5);
      const fiveDaysOutStr = fiveDaysOut.toISOString().split('T')[0];

      tasks = [
        {
          id: uuidv4(),
          title: "Build Dashboard Layout",
          description: "Frontend: Design the responsive two-column CSS grid, sticky sidebar, and premium card layouts.",
          completed: true,
          dueDate: yesterdayStr,
          priority: "High",
          createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          id: uuidv4(),
          title: "Implement Authentication UI",
          description: "Frontend: Create beautiful login/signup forms, inputs with focus effects, and JWT storage helper.",
          completed: false,
          dueDate: fiveDaysOutStr,
          priority: "Medium",
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          id: uuidv4(),
          title: "Create REST API Endpoints",
          description: "Backend: Build clean Express route controllers for tasks CRUD operations and patches.",
          completed: true,
          dueDate: yesterdayStr,
          priority: "High",
          createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          id: uuidv4(),
          title: "Integrate JWT Authentication",
          description: "Backend: Add jsonwebtoken package, auth middleware handler, and refresh tokens system.",
          completed: false,
          dueDate: fiveDaysOutStr,
          priority: "High",
          createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 12).toISOString()
        },
        {
          id: uuidv4(),
          title: "Configure SQLite Database",
          description: "Database: Initialize SQLite database instance and configure connection pool helper.",
          completed: true,
          dueDate: yesterdayStr,
          priority: "Medium",
          createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 48).toISOString()
        },
        {
          id: uuidv4(),
          title: "Create Task Schema",
          description: "Database: Write database migration scripts and set up model schemas with fields validations.",
          completed: false,
          dueDate: null,
          priority: "Low",
          createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 8).toISOString()
        },
        {
          id: uuidv4(),
          title: "API Testing",
          description: "Testing: Write Jest tests for GET/POST/PUT endpoints and check validation responses.",
          completed: false,
          dueDate: threeDaysAgoStr,
          priority: "High",
          createdAt: new Date(Date.now() - 3600000 * 96).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 96).toISOString()
        },
        {
          id: uuidv4(),
          title: "UI Bug Fixes",
          description: "Testing: Resolve filter highlights alignment on tablet views and button animations glitches.",
          completed: false,
          dueDate: twoDaysAgoStr,
          priority: "Medium",
          createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 72).toISOString()
        },
        {
          id: uuidv4(),
          title: "Deploy Application",
          description: "DevOps: Setup Docker configuration and check build layers optimizations.",
          completed: false,
          dueDate: null,
          priority: "High",
          createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
          id: uuidv4(),
          title: "Configure Environment Variables",
          description: "DevOps: Set up production env template and store application credentials safely.",
          completed: false,
          dueDate: null,
          priority: "Medium",
          createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
          id: uuidv4(),
          title: "Write Project Documentation",
          description: "Documentation: Compile architectural details overview and API specifications.",
          completed: false,
          dueDate: tomorrowStr,
          priority: "Low",
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
          id: uuidv4(),
          title: "Prepare README",
          description: "Documentation: Write installation setups guidance and local development templates details.",
          completed: false,
          dueDate: tomorrowStr,
          priority: "Low",
          createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 1).toISOString()
        }
      ];
      fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
    }
    return tasks;
  } catch (error) {
    console.error('Error reading tasks file:', error);
    return [];
  }
};

const writeTasks = (tasks) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing tasks file:', error);
  }
};

// --- Endpoints ---

// GET /api/tasks - Retrieve all tasks sorted by newest created date first
app.get('/api/tasks', (req, res) => {
  const tasks = readTasks();
  const sortedTasks = [...tasks].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
  res.json(sortedTasks);
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
  const { title, description, dueDate, priority } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must not be empty.' });
  }

  if (dueDate && isNaN(Date.parse(dueDate))) {
    return res.status(400).json({ error: 'Due date is invalid.' });
  }

  const tasks = readTasks();
  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: (description || '').trim(),
    completed: false,
    dueDate: dueDate || null,
    priority: priority || 'Medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Edit a task's details
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, dueDate, priority } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must not be empty.' });
  }

  if (dueDate && isNaN(Date.parse(dueDate))) {
    return res.status(400).json({ error: 'Due date is invalid.' });
  }

  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const updatedTask = {
    ...tasks[taskIndex],
    title: title.trim(),
    description: (description || '').trim(),
    dueDate: dueDate || null,
    priority: priority || 'Medium',
    updatedAt: new Date().toISOString()
  };

  tasks[taskIndex] = updatedTask;
  writeTasks(tasks);

  res.json(updatedTask);
});

// PATCH /api/tasks/:id/toggle - Toggle task completed status
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const { id } = req.params;
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const updatedTask = {
    ...tasks[taskIndex],
    completed: !tasks[taskIndex].completed,
    updatedAt: new Date().toISOString()
  };

  tasks[taskIndex] = updatedTask;
  writeTasks(tasks);

  res.json(updatedTask);
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const tasks = readTasks();
  const filteredTasks = tasks.filter(t => t.id !== id);

  if (tasks.length === filteredTasks.length) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  writeTasks(filteredTasks);
  res.json({ success: true });
});

// Start backend server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
