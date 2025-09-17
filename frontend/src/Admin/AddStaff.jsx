import React, { useState } from 'react';
import api from '../api'; // adjust path if needed
import { useNavigate } from 'react-router-dom';

export default function AddStaff() {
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
      // 🔑 POST to admin-only /staff route
      const res = await api.post('/addstaff', {
        name: formData.uname,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: formData.role
      });

      alert(`${formData.role} created successfully!`);
      console.log(res.data);

      navigate('/admindashboard'); // redirect back
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to create staff");
    }
  };

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f4f7fa',
    padding: '20px',
  };

  const formContainerStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
    width: '100%',
    maxWidth: '450px',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '15px',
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

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={formContainerStyle}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>Add Staff</h2>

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
          <option value="manager">Manager</option>
          <option value="cashier">Cashier</option>
        </select>

        <button type="submit" style={buttonStyle}>Create Staff</button>
      </form>
    </div>
  );
}
