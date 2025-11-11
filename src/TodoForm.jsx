// src/TodoForm.jsx
import React, { useState } from "react";

function TodoForm({ addTodo }) {
  const [inputValue, setInputValue] = useState("");

  function handleChange(e) {
    setInputValue(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    addTodo(inputValue);
    setInputValue(""); // clear input
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={inputValue}
        onChange={handleChange}
        style={{ padding: "8px", marginRight: "8px" }}
      />
      <button type="submit">Add Todo</button>
    </form>
  );
}

export default TodoForm;
