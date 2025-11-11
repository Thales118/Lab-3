import React, { useState } from 'react';

function Login() {
  // Quản lý form với state object gồm username và password
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  // Hàm xử lý khi người dùng nhập liệu
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value, // cập nhật đúng field theo name
    });
  };

  // Xử lý submit form
  const handleSubmit = (event) => {
    event.preventDefault(); // chặn reload trang
    console.log(formData); // in dữ liệu ra console
  };

  return (
    <>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </label>
        <br />

        <label>
          Password:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </label>
        <br />

        <button type="submit">Submit</button>
      </form>

      <p>Current Username: {formData.username}</p>
    </>
  );
}

export default Login;
