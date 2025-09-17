import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link
import api from './api'; // Adjust the path if needed

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    uname: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await api.post('/register', {
        name: formData.uname,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: formData.role
      });
      alert("Registered successfully");
      navigate('/login');
      console.log(res.data);
    } catch (error) {
      console.error(error);
      alert("Registration failed");
    }
  };

  const pageStyle = {
    height: '100vh',
    backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Segoe UI, sans-serif',
    padding: '20px',
  };

  const formContainerStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.97)',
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
    marginTop: '15px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#2b6777',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  const headingStyle = {
    marginBottom: '25px',
    color: '#333',
    fontSize: '24px',
    fontWeight: '600',
  };

  const linkStyle = {
    marginTop: '16px',
    fontSize: '14px',
    color: '#333',
  };

  const loginLinkStyle = {
    color: '#2b6777',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={formContainerStyle}>
        <h2 style={headingStyle}>Register Account</h2>

        <input
          type="text"
          name="uname"
          placeholder="Full Name"
          value={formData.uname}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={inputStyle}
          required
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="cashier">Cashier</option>

        </select>

        <button type="submit" style={buttonStyle}>Register</button>

        <p style={linkStyle}>
          Already have an account?{' '}
          <Link to="/login" style={loginLinkStyle}>
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
