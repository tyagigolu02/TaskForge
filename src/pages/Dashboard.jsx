import React, { useState, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';

function Dashboard({ onLogout }) {
  // Mock initial tasks data
  const [tasks, setTasks] = useState([
    {
      id: 'TASK-001',
      title: 'Design UI Mockups for Dashboard',
      description: 'Create high-fidelity UI mockups for the main dashboard layout including responsive designs for mobile, tablet, and desktop views.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2024-06-15',
      createdAt: '2024-06-01',
    },
    {
      id: 'TASK-002',
      title: 'Setup React Project Structure',
      description: 'Initialize React project with Vite, install dependencies (React Router, TailwindCSS), and configure build settings for production.',
      status: 'Completed',
      priority: 'Urgent',
      dueDate: '2024-06-20',
      createdAt: '2024-06-05',
    },
    {
      id: 'TASK-003',
      title: 'Implement Authentication Pages',
      description: 'Build Login and Sign-up pages with form validation, error handling, and integration with JWT token management.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2024-06-22',
      createdAt: '2024-06-05',
    },
    {
      id: 'TASK-004',
      title: 'Create Task CRUD Components',
      description: 'Develop Task Card, Task List, Task Modal, and Form components with full CRUD functionality and real-time updates.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2024-06-25',
      createdAt: '2024-06-08',
    },
    {
      id: 'TASK-005',
      title: 'Setup TailwindCSS Styling',
      description: 'Configure TailwindCSS with custom colors, typography, and component utilities for consistent design system.',
      status: 'Completed',
      priority: 'Medium',
      dueDate: '2024-06-10',
      createdAt: '2024-06-02',
    },
    {
      id: 'TASK-006',
      title: 'Write API Integration Layer',
      description: 'Create Axios interceptors and API service layer for handling all HTTP requests with error handling and loading states.',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2024-06-28',
      createdAt: '2024-06-10',
    },
    {
      id: 'TASK-007',
      title: 'Setup State Management with Context API',
      description: 'Implement global state management using React Context API for authentication and task data persistence.',
      status: 'In Progress',
      priority: 'Medium',
      dueDate: '2024-06-30',
      createdAt: '2024-06-12',
    },
    {
      id: 'TASK-008',
      title: 'Implement Task Search & Filtering',
      description: 'Add advanced search functionality with filters by status, priority, and due date with real-time results.',
      status: 'Completed',
      priority: 'Medium',
      dueDate: '2024-07-05',
      createdAt: '2024-06-15',
    },
    {
      id: 'TASK-009',
      title: 'Database Schema Design',
      description: 'Design database tables for users, tasks, and audit logs with proper indexing and relationships.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2024-06-12',
      createdAt: '2024-05-28',
    },
    {
      id: 'TASK-010',
      title: 'Spring Boot REST API Setup',
      description: 'Configure Spring Boot application with proper dependency injection, exception handling, and security configuration.',
      status: 'In Progress',
      priority: 'Urgent',
      dueDate: '2024-06-26',
      createdAt: '2024-06-08',
    },
    {
      id: 'TASK-011',
      title: 'Unit Testing for Components',
      description: 'Write unit tests for React components using Jest and React Testing Library with minimum 80% coverage.',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '2024-07-10',
      createdAt: '2024-06-18',
    },
    {
      id: 'TASK-012',
      title: 'Deploy to Production Environment',
      description: 'Setup CI/CD pipeline, configure production server, and deploy application to cloud infrastructure.',
      status: 'Pending',
      priority: 'High',
      dueDate: '2024-07-15',
      createdAt: '2024-06-20',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Handle Add New Task
  const handleAddNewTask = useCallback(() => {
    setEditingTask(null);
    setIsModalOpen(true);
  }, []);

  // Handle Edit Task
  const handleEditTask = useCallback((task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  }, []);

  // Handle Save Task (Create or Update)
  const handleSaveTask = useCallback((formData) => {
    if (editingTask?.id) {
      // Update existing task
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTask.id
            ? { ...formData, createdAt: task.createdAt }
            : task
        )
      );
      console.log('Task updated:', formData);
    } else {
      // Create new task
      const newTask = {
        ...formData,
        id: `TASK-${String(tasks.length + 1).padStart(3, '0')}`,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setTasks((prevTasks) => [newTask, ...prevTasks]);
      console.log('Task created:', newTask);
    }
    setIsModalOpen(false);
    setEditingTask(null);
  }, [editingTask, tasks.length]);

  // Handle Delete Task
  const handleDeleteTask = useCallback((taskId) => {
    // Confirmation dialog
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
      console.log('Task deleted:', taskId);
    }
  }, []);

  // Handle Status Change
  const handleStatusChange = useCallback((taskId, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    console.log('Task status updated:', taskId, newStatus);
  }, []);

  // Handle Close Modal
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingTask(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <Navbar onLogout={onLogout} userName="John Doe" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          task={editingTask}
        />

        {/* Task List Section */}
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onStatusChange={handleStatusChange}
          onAddNewTask={handleAddNewTask}
        />

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-slate-300 text-center text-slate-600 text-sm">
          <p>© 2024 TaskForge. All rights reserved. v1.0.0</p>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
