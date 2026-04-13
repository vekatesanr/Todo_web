import React from 'react';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, task.completed)}
        className="task-checkbox"
      />
      <span className="task-title">{task.title}</span>
      <button
        onClick={() => onDelete(task.id)}
        className="delete-button"
        title="Delete task"
      >
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;
