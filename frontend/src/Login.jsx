import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login', { email, password });
      const { token, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      alert('Login Successful!');

      if (user.role === 'admin') {
        navigate('/admindashboard');
      } else if (user.role === 'manager') {
        navigate('/mandashboard');
      } else if (user.role === 'cashier') {
        navigate('/cashdashboard');
      } else {
        alert('Unknown role, please contact support.');
      }
    } catch (error) {
      console.error('Login Failed:', error.response?.data || error.message);
      alert('Invalid login credentials. Please try again.');
    }
  };

  // Styling
  const pageStyle = {
    height: '100vh',
    width: '100vw',
    backgroundImage:
      'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Segoe UI, sans-serif',
  };

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '40px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    margin: '12px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '15px',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    marginTop: '10px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#2b6777',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  const linkStyle = {
    marginTop: '16px',
    fontSize: '14px',
    color: '#333',
  };

  const registerLinkStyle = {
    color: '#2b6777',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={cardStyle}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Login
        </button>

        <p style={linkStyle}>
          Don't have an account?{' '}
          <Link to="/register" style={registerLinkStyle}>
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
