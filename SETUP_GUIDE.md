# TaskForge Frontend - Complete Setup & Documentation

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Project Architecture](#project-architecture)
3. [Component Guide](#component-guide)
4. [Styling System](#styling-system)
5. [State Management](#state-management)
6. [Routing](#routing)
7. [API Integration](#api-integration)
8. [Testing Guide](#testing-guide)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

The app runs on `http://localhost:3000` by default.

### Demo Credentials

- **Email**: demo@example.com
- **Password**: password123

---

## Project Architecture

### Component Hierarchy

```
App
├── Login (Page)
├── SignUp (Page)
└── Dashboard (Page)
    ├── Navbar
    │   └── Dropdown Menu
    ├── TaskList
    │   ├── Search & Filter Controls
    │   ├── Statistics Cards
    │   └── TaskCard (repeated)
    │       ├── Title & Description
    │       ├── Status Dropdown
    │       ├── Priority Badge
    │       └── Action Buttons (Edit, Delete)
    └── TaskModal
        ├── Form Inputs
        └── Action Buttons (Cancel, Save)
```

### File Structure Explained

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar (8KB)
│   ├── TaskCard.jsx     # Task display card (5KB)
│   ├── TaskList.jsx     # Task list with filters (8KB)
│   └── TaskModal.jsx    # Create/Edit task modal (6KB)
├── pages/              # Page components (full screen views)
│   ├── Login.jsx       # Login page (6KB)
│   ├── SignUp.jsx      # Sign-up page (8KB)
│   └── Dashboard.jsx   # Main dashboard (7KB)
├── App.jsx             # Router setup (2KB)
├── main.jsx            # Entry point (0.2KB)
└── index.css           # Global styles (2KB)
```

---

## Component Guide

### 1. Navbar Component

**Location**: `src/components/Navbar.jsx`

**Purpose**: Top navigation bar with branding and user menu

**Props**:
```javascript
{
  onLogout: () => void,    // Callback when logout is clicked
  userName: string         // User name to display
}
```

**Features**:
- Sticky positioning (stays on top when scrolling)
- Responsive mobile menu
- User dropdown with profile options
- Logout functionality

**Usage**:
```javascript
<Navbar onLogout={handleLogout} userName="John Doe" />
```

### 2. TaskCard Component

**Location**: `src/components/TaskCard.jsx`

**Purpose**: Display individual task in card format

**Props**:
```javascript
{
  task: {
    id: string,
    title: string,
    description: string,
    status: 'Pending' | 'In Progress' | 'Completed',
    priority: 'Low' | 'Medium' | 'High' | 'Urgent',
    dueDate: string (YYYY-MM-DD)
  },
  onEdit: (task) => void,
  onDelete: (id) => void,
  onStatusChange: (id, status) => void
}
```

**Features**:
- Color-coded status badges
- Priority indicators with emojis
- Inline status updates via dropdown
- Edit and Delete buttons
- Due date display
- Progress indicator for In Progress tasks

### 3. TaskList Component

**Location**: `src/components/TaskList.jsx`

**Purpose**: Display all tasks with search, filter, and sort capabilities

**Props**:
```javascript
{
  tasks: Task[],
  onEdit: (task) => void,
  onDelete: (id) => void,
  onStatusChange: (id, status) => void,
  onAddNewTask: () => void
}
```

**Features**:
- Real-time search by title, description, or ID
- Filter by status and priority
- Sort by recent, priority, or alphabetical
- Statistics cards (Total, Pending, In Progress, Completed)
- Empty state with helpful message
- Filter controls with clear button

**Search Example**:
- Searches across `title`, `description`, `id`
- Case-insensitive matching
- Real-time filtering

### 4. TaskModal Component

**Location**: `src/components/TaskModal.jsx`

**Purpose**: Modal dialog for creating and editing tasks

**Props**:
```javascript
{
  isOpen: boolean,
  onClose: () => void,
  onSave: (formData) => void,
  task: Task | null  // null for create, object for edit
}
```

**Form Fields**:
- Title (required)
- Description (required)
- Status (dropdown)
- Priority (dropdown)
- Due Date (date picker)

**Validation**:
- Title must not be empty
- Description must not be empty
- Shows error messages inline

---

## Styling System

### TailwindCSS Configuration

**File**: `tailwind.config.js`

**Custom Colors**:
```javascript
colors: {
  slate: {
    50: "#f8fafc",   // Lightest
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a"   // Darkest
  }
}
```

### Key Styles in index.css

```css
/* Modal animations */
.modal-overlay { animation: fadeIn 0.3s ease-in-out; }
.modal-content { animation: slideIn 0.3s ease-in-out; }

/* Button transitions */
.btn-transition {
  transition: all 0.3s ease-in-out;
}

.btn-transition:hover {
  transform: translateY(-2px);
}
```

### Common Utility Classes Used

- `bg-gradient-to-br` - Gradient backgrounds
- `border-l-4` - Left borders for accents
- `shadow-lg` - Large shadows
- `hover:shadow-md` - Shadow on hover
- `transition-all` - Smooth transitions
- `truncate` - Text truncation
- `line-through` - Strike-through for completed tasks

---

## State Management

### Current Implementation

Uses React Hooks (`useState`, `useCallback`, `useMemo`, `useEffect`):

```javascript
// In Dashboard.jsx
const [tasks, setTasks] = useState(initialTasks);
const [isModalOpen, setIsModalOpen] = useState(false);
const [editingTask, setEditingTask] = useState(null);
```

### State Flow

```
User Action
    ↓
Handler Function (useCallback)
    ↓
setTasks (setState)
    ↓
Component Re-render
    ↓
Updated UI
```

### Future: Context API Integration

For larger apps, consider migrating to Context API:

```javascript
// src/context/TaskContext.js
import { createContext, useState } from 'react';

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  
  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
}

// Usage in components:
import { useContext } from 'react';
import { TaskContext } from './context/TaskContext';

function MyComponent() {
  const { tasks, setTasks } = useContext(TaskContext);
}
```

---

## Routing

### Router Setup (App.jsx)

```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

<Router>
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/" element={<Navigate to="/dashboard" />} />
  </Routes>
</Router>
```

### Protected Routes

The app checks `isAuthenticated` state:

```javascript
// If authenticated → shows Dashboard
// If not → shows Login
<Route 
  path="/dashboard" 
  element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
/>
```

### Navigation

```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/dashboard');  // Programmatic navigation
```

---

## API Integration

### Current Setup

Tasks are stored in component state with mock data. Ready for backend integration.

### Step 1: Create API Service

Create `src/services/taskService.js`:

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Task API calls
export const taskService = {
  getAllTasks: () => api.get('/tasks'),
  getTask: (id) => api.get(`/tasks/${id}`),
  createTask: (data) => api.post('/tasks', data),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

// Auth API calls
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (userData) => api.post('/auth/signup', userData),
  logout: () => api.post('/auth/logout'),
};

export default api;
```

### Step 2: Update Dashboard

Modify `src/pages/Dashboard.jsx`:

```javascript
import { useEffect } from 'react';
import { taskService } from '../services/taskService';

function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getAllTasks();
      setTasks(response.data);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTask = async (formData) => {
    try {
      if (editingTask?.id) {
        await taskService.updateTask(editingTask.id, formData);
      } else {
        await taskService.createTask(formData);
      }
      fetchTasks();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save task:', err);
      setError('Failed to save task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    
    try {
      await taskService.deleteTask(taskId);
      fetchTasks();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    // ... rest of component
  );
}
```

### Step 3: Update Auth Pages

Modify `src/pages/Login.jsx`:

```javascript
import { authService } from '../services/taskService';

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    setIsLoading(true);
    const response = await authService.login(formData.email, formData.password);
    
    // Store token
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    
    onLogin();
    navigate('/dashboard');
  } catch (err) {
    setErrors({ submit: err.response?.data?.message || 'Login failed' });
  } finally {
    setIsLoading(false);
  }
};
```

### Expected Backend API Endpoints

#### Authentication
```
POST   /api/auth/login         - User login
POST   /api/auth/signup        - User registration
POST   /api/auth/logout        - User logout
POST   /api/auth/refresh       - Refresh token
```

#### Tasks (CRUD)
```
GET    /api/tasks              - Get all tasks
GET    /api/tasks/:id          - Get single task
POST   /api/tasks              - Create task
PUT    /api/tasks/:id          - Update task
DELETE /api/tasks/:id          - Delete task
```

#### Request Format
```javascript
// Create Task
POST /api/tasks
{
  "title": "Task Title",
  "description": "Task Description",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2024-06-30"
}

// Response
{
  "id": "TASK-001",
  "title": "Task Title",
  "description": "Task Description",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2024-06-30",
  "createdAt": "2024-06-20",
  "updatedAt": "2024-06-20"
}
```

---

## Testing Guide

### Manual Testing Checklist

#### Authentication
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (error handling)
- [ ] Sign up with valid data
- [ ] Sign up with mismatched passwords (error handling)
- [ ] Form validation works
- [ ] Demo credentials work

#### Task Management
- [ ] Create new task
- [ ] Edit existing task
- [ ] Delete task with confirmation
- [ ] Change task status via dropdown
- [ ] See task updates in real-time

#### Search & Filter
- [ ] Search by title finds tasks
- [ ] Search by description finds tasks
- [ ] Search by task ID finds tasks
- [ ] Filter by status works
- [ ] Filter by priority works
- [ ] Combined filters work
- [ ] Clear filters button works

#### UI/Responsiveness
- [ ] Mobile view (320px) looks good
- [ ] Tablet view (768px) looks good
- [ ] Desktop view (1024px) looks good
- [ ] Navbar responsive menu works
- [ ] Modal is centered and readable
- [ ] All buttons are clickable (min 44px height)

#### Performance
- [ ] Page loads within 3 seconds
- [ ] Filtering/searching is smooth
- [ ] No console errors
- [ ] No memory leaks with modal open/close

---

## Deployment

### Build Optimization

```bash
# Build for production
npm run build

# This creates optimized files in dist/
# - index.html (minified)
# - JavaScript bundles (code-split, minified)
# - CSS (minified)
```

### Deployment Options

#### 1. Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### 2. Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

#### 3. Docker
Create `Dockerfile`:
```dockerfile
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

Build & run:
```bash
docker build -t taskforge .
docker run -p 3000:3000 taskforge
```

### Environment Variables

Create `.env.production`:
```
VITE_API_BASE_URL=https://api.taskforge.com
VITE_APP_NAME=TaskForge
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## Troubleshooting

### Common Issues

#### Issue: "Port 3000 is already in use"
**Solution**:
```bash
# Use different port
npm run dev -- --port 3001
```

#### Issue: "Cannot find module 'react-router-dom'"
**Solution**:
```bash
npm install react-router-dom
```

#### Issue: TailwindCSS classes not applying
**Solution**:
1. Check `tailwind.config.js` has correct content paths
2. Rebuild: `npm run dev`
3. Clear browser cache (Ctrl+Shift+Delete)

#### Issue: Modal won't close
**Solution**:
```javascript
// Make sure onClose is passed correctly
<TaskModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}  // ✅ Correct
  // NOT: onClose={setIsModalOpen(false)}  // ❌ Wrong
/>
```

#### Issue: Search/Filter not working
**Solution**:
1. Check `useMemo` dependencies are correct
2. Verify task object structure matches filter logic
3. Check browser console for errors

#### Issue: Performance issues
**Solution**:
1. Check React DevTools Profiler for slow renders
2. Add `React.memo()` to heavily-rendered components
3. Use `useCallback` for expensive functions
4. Check for unnecessary re-renders

---

## Next Steps

1. ✅ Frontend is complete and working
2. Build your Java Spring REST backend
3. Update API endpoints in `taskService.js`
4. Test API integration
5. Add error boundaries and better error handling
6. Deploy to production
7. Monitor performance and user feedback

---

**Need Help?**
- React Docs: https://react.dev
- TailwindCSS: https://tailwindcss.com
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev

