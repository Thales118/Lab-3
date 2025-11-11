// src/TodoApp.jsx
import React, { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function TodoApp() {
  // Bắt đầu với 2 todo mẫu
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Practice useState", completed: true },
  ]);

  // ✅ Thêm todo mới
  function addTodo(text) {
    if (text.trim() === "") return;
    const newTodo = {
      id: Date.now(), // unique ID
      text: text.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
  }

  // ✅ Đổi trạng thái completed
  function toggleTodo(id) {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
  }

  // ✅ Xóa todo
  function deleteTodo(id) {
    const filtered = todos.filter((todo) => todo.id !== id);
    setTodos(filtered);
  }

  return (
    <div className="todo-app">
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default TodoApp;
