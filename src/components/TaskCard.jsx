import React from 'react';

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Pending':
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent':
        return 'text-red-600 bg-red-50';
      case 'High':
        return 'text-orange-600 bg-orange-50';
      case 'Medium':
        return 'text-blue-600 bg-blue-50';
      case 'Low':
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'Urgent':
        return '🔴';
      case 'High':
        return '🟠';
      case 'Medium':
        return '🔵';
      case 'Low':
      default:
        return '⚪';
    }
  };

  const isCompleted = task.status === 'Completed';

  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group ${
      isCompleted ? 'opacity-75' : ''
    }`}>
      {/* Card Header */}
      <div className="p-5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className={`text-lg font-bold text-slate-900 ${isCompleted ? 'line-through text-slate-500' : ''}`}>
              {task.title}
            </h3>
            <p className={`text-sm mt-1 ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-600'}`}>
              {task.description}
            </p>
          </div>
          
          {/* Priority Badge */}
          <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(task.priority)}`}>
            <span>{getPriorityIcon(task.priority)}</span>
            <span>{task.priority}</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 space-y-4">
        {/* Status and Due Date Row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-3">
            {/* Status Badge */}
            <div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Status</p>
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold border-2 transition-colors cursor-pointer ${getStatusColor(task.status)}`}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Due Date */}
            {task.dueDate && (
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Due Date</p>
                <div className="flex items-center space-x-1 text-sm text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg">
                  <span>📅</span>
                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>

          {/* Task ID */}
          <div className="text-right">
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Task ID</p>
            <p className="text-sm font-mono text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg">{task.id}</p>
          </div>
        </div>

        {/* Progress indicator for In Progress tasks */}
        {task.status === 'In Progress' && (
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
        )}
      </div>

      {/* Card Footer - Action Buttons */}
      <div className="flex items-center justify-between px-5 py-4 bg-slate-50 border-t border-slate-200 gap-2">
        <div className="text-xs text-slate-500">
          Created on {new Date(Date.now()).toLocaleDateString()}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="flex items-center space-x-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors btn-transition"
            title="Edit task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="hidden sm:inline">Edit</span>
          </button>
          
          <button
            onClick={() => onDelete(task.id)}
            className="flex items-center space-x-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors btn-transition"
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
