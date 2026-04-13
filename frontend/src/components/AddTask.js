import React, { useState } from 'react';
import './AddTask.css';

function AddTask({ onAddTask }) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (input.trim() === '') {
      alert('Please enter a task title');
      return;
    }

    setIsLoading(true);
    try {
      await onAddTask(input.trim());
      setInput('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={isLoading}
      />
      <button
        type="submit"
        className="add-button"
        disabled={isLoading}
      >
        {isLoading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}

export default AddTask;
