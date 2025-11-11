// src/App.jsx
import React from "react";
import UserProfile from "./UserProfile";
import Counter from "./Counter";
import Login from "./Login";
import Card from "./Card";
import Accordion from "./Accordion";
import TodoApp from "./TodoApp"; // ✅ thêm import mới

function App() {
  const user1 = {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    avatarUrl: "https://i.imgur.com/yXOvdOSs.jpg",
    imageSize: 90,
  };

  const user2 = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    imageSize: 90,
  };

  return (
    <>
      <h1>React Basics - Advanced Component Design</h1>

      {/* Exercise 7 Part 1: Card Wrapper */}
      <Card title="User 1: Jane">
        <UserProfile userData={user1} />
      </Card>

      <Card title="User 2: John">
        <UserProfile userData={user2} theme="dark" />
      </Card>

      {/* Exercise 5 */}
      <h2>Counter</h2>
      <Counter />

      {/* Exercise 6 */}
      <Login />

      {/* Exercise 7 Part 2: Accordion */}
      <h2>Accordion (Lifting State Up)</h2>
      <Accordion />

      <hr />
      {/* ✅ Capstone Project */}
      <h2>Capstone Project – Simple To-Do List</h2>
      <TodoApp />
    </>
  );
}

export default App;








