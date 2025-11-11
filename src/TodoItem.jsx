// src/TodoItem.jsx
import React from "react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  const itemStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
    color: todo.completed ? "#888" : "#000",
    marginBottom: "8px",
  };

  return (
    <li style={itemStyle}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span style={{ marginLeft: "8px", marginRight: "12px" }}>{todo.text}</span>
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
