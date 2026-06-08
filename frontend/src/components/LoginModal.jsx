import React, { useState } from 'react';
import './LoginModal.css';
import { FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';

const LoginModal = ({ isOpen, onClose, openRegister, onLoginSuccess }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));     // ✅ Save in localStorage
        onLoginSuccess(data.user);                                    // ✅ Notify App component
        onClose();                                                    // ✅ Close modal
        alert(data.message);
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error(error);
      alert('Error connecting to server');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Log in</h2>

        <p className="register-link">
          New user? <span className="register-now" onClick={openRegister}>Register Now</span>
        </p>

        <a href="https://myaccount.google.com/" className="google-btn">
          <FaGoogle className="icon" /> Continue with Google
        </a>

        <div className="social-icons">
          <FaFacebook className="social-icon" />
          <FaGithub className="social-icon" />
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="email"
            placeholder="Email or Username"
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <button className="sign-in-btn" type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
