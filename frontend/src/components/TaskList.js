import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="task-list-container">
      <div className="task-stats">
        <p>
          {completedCount} of {tasks.length} completed
        </p>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks yet! Add one to get started 🚀</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
