import React, { useState } from 'react';
import { Trash2, CheckCircle, Circle } from 'lucide-react';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim() === '') return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      
      <div className="flex gap-2 mb-4">
        <input 
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={addTask} className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </div>

      <ul>
        {tasks.map(task => (
          <li key={task.id} className="flex items-center justify-between p-2 border-b">
            <button onClick={() => toggleTask(task.id)} className="flex items-center gap-2">
              {task.completed ? <CheckCircle className="text-green-500" /> : <Circle />}
              <span className={task.completed ? 'line-through text-gray-400' : ''}>{task.text}</span>
            </button>
            <button onClick={() => deleteTask(task.id)}><Trash2 className="text-red-500" /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}