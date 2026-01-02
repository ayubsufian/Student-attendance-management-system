import React, { useState } from 'react';

/**
 * Login Component
 * CI-ID: CI-001
 * Description: Handles user authentication with username and password
 * Version: 1.0
 * Feature Branch: feature-login
 */
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Dummy validation - no backend required
    // Feature: Login validation implemented
    if (username === 'admin' && password === 'admin123') {
      onLogin(username);
    } else {
      setError('Login failed. Please check your username and password.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto' }}>
      <h2>Student Attendance Management System</h2>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        {error && (
          <div
            style={{
              color: '#721c24',
              backgroundColor: '#f8d7da',
              border: '1px solid #f5c6cb',
              padding: '12px',
              borderRadius: '4px',
              marginBottom: '15px',
              fontSize: '14px',
              fontWeight: '500',
            }}
          >
            ⚠️ {error}
          </div>
        )}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
      </form>
      <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
        Default: admin / admin123
      </p>
    </div>
  );
}

export default Login;
