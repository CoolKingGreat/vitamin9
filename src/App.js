import React from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">To-Do List</h1>
      <div className="card shadow-sm">
        <div className="card-body">
          <TaskForm />
          <div className="mt-4">
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;