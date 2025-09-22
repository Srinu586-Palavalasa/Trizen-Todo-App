import React, { useState } from "react";

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const handleEdit = () => {
    onEdit(task.id, text);
    setIsEditing(false);
  };

  return (
    <li className="task-item">
      {isEditing ? (
        <input
          className="edit-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={(e) => e.key === "Enter" && handleEdit()}
          autoFocus
        />
      ) : (
        <span
          onClick={() => onToggle(task.id)} 
          className={task.completed ? "completed" : ""}
        >
          {task.text}
        </span>
      )}

      <div className="actions">
        <button onClick={() => onToggle(task.id)}>{task.completed ? "Undo" : "Complete"}</button>
        <button onClick={() => setIsEditing(!isEditing)}>Edit</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  );
}

export default TaskItem;
