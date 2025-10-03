import React, { useState } from 'react';
import Navbar from './Navbar';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleInput = (event) => {
    const { name, value } = event.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email === "" || password === "") {
      alert("Please Enter Details!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("user")) || [];

    if (users.length === 0) {
      alert("No users found! Please Signup first.");
      return;
    }

    const userFound = users.find(
      (curValue) =>
        curValue.email === email && curValue.password === password
    );

    if (userFound) {
      alert("Login Successfully!");
      navigate("/home");
    } else {
      setMsg("Invalid Email or Password!");
    }
  };

  return (
    <div>
      <Navbar />
      <div>
        <p className='errMsg'>{msg}</p>
        <form onSubmit={handleSubmit} className='login-form'>
          <div className='heading'>
            <p>Log In</p>
          </div>
          <div className='account'>
            <input
              type='text'
              name='email'
              placeholder='Enter your Email'
              onChange={handleInput}
            />
            <input
              type='password'
              name='password'
              placeholder='Enter your Password'
              onChange={handleInput}
            />
            <p>
              If you need to create an account? <Link to='/'>Signup</Link>
            </p>
          </div>
          <button>Log In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
