import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

function TaskForm() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch({
        type: 'ADD_TASK',
        payload: {
          id: Date.now(),
          text: text
        }
      });
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <input 
          type="text" 
          className="form-control" 
          placeholder="Add a new task..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;