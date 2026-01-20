import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return alert("Please enter a username");

    // Professional approach: Store user in localStorage
    localStorage.setItem('user', JSON.stringify({ username }));
    
    // Redirect to Home
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-logo">🚀</div>
        <h2>Welcome Back</h2>
        <p style={{color: '#6b7280', marginBottom: '20px'}}>Enter your details to access your account</p>
        
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Enter Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password (Any)" 
          />
          <button type="submit" style={{width: '100%'}}>Sign In</button>
        </form>
        
        <p style={{marginTop: '20px', fontSize: '0.9rem', color: '#6b7280'}}>
          Don't have an account? <span style={{color: '#4f46e5', cursor: 'pointer'}}>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;