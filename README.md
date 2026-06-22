# TaskForge - Enterprise Task Management System

A modern, enterprise-level Full-Stack Task Management System built with React, TailwindCSS, and React Router DOM. The frontend is fully responsive, production-ready, and API-prepared for integration with Java Spring REST backends.

## 🎯 Features

### Authentication
- ✅ Clean, professional Login page with email/password validation
- ✅ Sign-up page with form validation and password confirmation
- ✅ Responsive design for all screen sizes
- ✅ Demo credentials for testing

### Dashboard
- ✅ Professional Navbar with user menu dropdown
- ✅ Task statistics at a glance (Total, Pending, In Progress, Completed)
- ✅ Responsive layout that works on mobile, tablet, and desktop

### Task Management (CRUD)
- ✅ **Create**: Add new tasks with title, description, status, priority, and due date
- ✅ **Read**: Display tasks in beautiful card layout with all details
- ✅ **Update**: Edit existing tasks with inline status updates
- ✅ **Delete**: Remove tasks with confirmation dialog

### Task List Features
- ✅ Advanced search across task title, description, and ID
- ✅ Filter by status (Pending, In Progress, Completed)
- ✅ Filter by priority (Low, Medium, High, Urgent)
- ✅ Sort by recent, priority, or alphabetical order
- ✅ Real-time filter clearing
- ✅ Task counter showing filtered results

### UI/UX Components
- ✅ Reusable, modular React components
- ✅ Modal dialog for task creation/editing
- ✅ Task cards with status indicators and priority badges
- ✅ Smooth animations and transitions
- ✅ Accessible form inputs with validation
- ✅ Loading states and success feedback

### Design
- ✅ Modern SaaS-style design with slate grays, deep blues, and white
- ✅ TailwindCSS for utility-first styling
- ✅ Consistent color palette and typography
- ✅ Professional gradient backgrounds
- ✅ Fully responsive (Mobile-first approach)

## 🏗️ Project Structure

```
TaskForge/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar with user menu
│   │   ├── TaskCard.jsx         # Individual task card component
│   │   ├── TaskList.jsx         # Task list with search/filter/sort
│   │   └── TaskModal.jsx        # Modal for creating/editing tasks
│   ├── pages/
│   │   ├── Login.jsx            # Login page
│   │   ├── SignUp.jsx           # Sign-up page
│   │   └── Dashboard.jsx        # Main dashboard page
│   ├── App.jsx                  # Main app component with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles with TailwindCSS directives
├── public/
│   └── index.html               # HTML template
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # TailwindCSS configuration
├── postcss.config.js            # PostCSS configuration
├── vite.config.js               # Vite build configuration
└── README.md                    # This file
```

## 🛠️ Tech Stack

- **React 18.2** - UI library with functional components and hooks
- **React Router DOM 6** - Client-side routing
- **TailwindCSS 3.3** - Utility-first CSS framework
- **Vite 4.3** - Next-generation frontend build tool
- **Axios 1.4** - HTTP client (ready for API integration)

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone/Extract the project**
   ```bash
   cd TaskForge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 📱 Responsive Design

The application is fully responsive and tested on:
- **Mobile**: 320px and above
- **Tablet**: 640px and above
- **Desktop**: 1024px and above

All components use TailwindCSS responsive classes (`sm:`, `md:`, `lg:`) for adaptive layouts.

## 🎨 Color Palette

| Color | RGB | Usage |
|-------|-----|-------|
| Slate 900 | #0f172a | Dark backgrounds |
| Slate 800 | #1e293b | Card backgrounds |
| Slate 700 | #334155 | Input backgrounds |
| Slate 300 | #cbd5e1 | Borders |
| Blue 600 | #2563eb | Primary buttons and accents |
| Green 600 | #16a34a | Success/Completed state |
| Yellow 600 | #ca8a04 | Warning/Pending state |
| Red 600 | #dc2626 | Danger/Delete actions |

## 🔐 Authentication Flow

The authentication system uses React state management:

```
Login/SignUp → Dashboard (Protected)
    ↓
If authenticated: Access dashboard
If not: Redirect to login
Logout: Clear auth state, redirect to login
```

**For API Integration:**
- Replace `setTimeout` in `Login.jsx` and `SignUp.jsx` with actual API calls
- Store JWT token in localStorage or Context API
- Add token to Axios headers for authenticated requests

## 📊 Mock Data

The Dashboard comes pre-loaded with 8 sample tasks demonstrating:
- Different statuses (Pending, In Progress, Completed)
- Various priorities (Low, Medium, High, Urgent)
- Different due dates
- Realistic task descriptions

All state is managed locally with React hooks. Replace with API calls when backend is ready.

## 🔗 API Integration Guide

### Steps to Connect Backend

1. **Create API service** (`src/services/api.js`):
   ```javascript
   import axios from 'axios';
   
   const API = axios.create({
     baseURL: 'http://localhost:8080/api'
   });
   
   export const fetchTasks = () => API.get('/tasks');
   export const createTask = (data) => API.post('/tasks', data);
   export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
   export const deleteTask = (id) => API.delete(`/tasks/${id}`);
   ```

2. **Replace mock data** in `Dashboard.jsx`:
   ```javascript
   useEffect(() => {
     fetchTasks().then(res => setTasks(res.data));
   }, []);
   ```

3. **Update CRUD handlers** to use API calls
4. **Add error handling and loading states**

## 📝 Component Props

### Navbar
```javascript
<Navbar 
  onLogout={() => {}} 
  userName="John Doe"
/>
```

### TaskCard
```javascript
<TaskCard
  task={taskObject}
  onEdit={(task) => {}}
  onDelete={(id) => {}}
  onStatusChange={(id, status) => {}}
/>
```

### TaskModal
```javascript
<TaskModal
  isOpen={boolean}
  onClose={() => {}}
  onSave={(formData) => {}}
  task={taskObject || null} // null for create, object for edit
/>
```

### TaskList
```javascript
<TaskList
  tasks={[]}
  onEdit={(task) => {}}
  onDelete={(id) => {}}
  onStatusChange={(id, status) => {}}
  onAddNewTask={() => {}}
/>
```

## 🎯 Features Ready for Backend Integration

- ✅ Form validation ready
- ✅ Error handling UI prepared
- ✅ Loading states for async operations
- ✅ Axios client configured
- ✅ API-ready function signatures
- ✅ Proper error boundaries
- ✅ Logging for debugging

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📄 License

This project is provided as-is for the TaskForge enterprise system.

## 🤝 Support

For issues or questions:
1. Check the component documentation in the code
2. Review TailwindCSS docs: https://tailwindcss.com
3. Check React Router docs: https://reactrouter.com
4. Review React docs: https://react.dev

---

**TaskForge v1.0.0** | Enterprise Task Management System
