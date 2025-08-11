import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getTasks, deleteTask, postTask } from './apis';
import './App.css';

function App() {
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [tasks, setTasks] = useState({});

  useEffect(() => {
    (async () => {
      const data = await getTasks();
      setTasks(data);
    })();
  }, []);

  const handleSubmit = async () => {
    if (!taskName.trim()) return alert("Task name is required!");

    const reqBody = {
      task_id: uuidv4(),
      task_name: taskName,
      description,
      dueDate,
      priority,
      completed: false
    };

    await postTask(reqBody);
    const data = await getTasks();
    setTasks(data);

    setTaskName('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
  };

  const handleDelete = async (task_id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    await deleteTask(task_id);
    const data = await getTasks();
    setTasks(data);
  };

  return (
    <div className="main">
      <header className="title">
        <h1>📝 Task Manager</h1>
      </header>

      <div className="taskInputContainer">
        <h3>Add New Task</h3>
        <div className="taskInput">
          <input
            className="inputBox"
            type="text"
            placeholder="Enter task name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
          <textarea
            className="inputBox"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <button className="button" onClick={handleSubmit}>
            ➕ Add Task
          </button>
        </div>
      </div>

      {Object.keys(tasks).length === 0 ? (
        <div className="tasks empty">
          <h2>✅ No pending tasks. Enjoy your day!</h2>
        </div>
      ) : (
        <div className="tasks">
          {Object.keys(tasks).map((item) => {
            const task = tasks[item];
            return (
              <div
                key={item}
                className="taskItem"
                style={{
                  borderLeft: `6px solid ${
                    task.priority === 'high'
                      ? 'red'
                      : task.priority === 'medium'
                      ? 'orange'
                      : 'green'
                  }`
                }}
              >
                <h4>{task.task_name}</h4>
                <p>{task.description}</p>
                <p>
                  📅 <b>Due:</b> {task.dueDate || 'No deadline'}
                </p>
                <p>
                  ⚡ <b>Priority:</b> {task.priority}
                </p>
                <div className="taskActions">
                  <button className="deleteBtn" onClick={() => handleDelete(item)}>
                    ❌ Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
