import React, { useState, useEffect } from "react";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <h2>Pending Tasks</h2>
      {pendingTasks.length === 0 ? (
        <p className="empty">No pending tasks</p>
      ) : (
        <ul className="task-list">
          {pendingTasks.map((item) => (
            <TaskItem
              key={item.id}
              task={item}
              onDelete={deleteTask}
              onToggle={toggleComplete}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}

      <h2>Completed Tasks</h2>
      {completedTasks.length === 0 ? (
        <p className="empty">No completed tasks yet</p>
      ) : (
        <ul className="task-list">
          {completedTasks.map((item) => (
            <TaskItem
              key={item.id}
              task={item}
              onDelete={deleteTask}
              onToggle={toggleComplete}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
