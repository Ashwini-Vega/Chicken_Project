import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AddBatch() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    supplierName: "",
    supplierContact: "",
    supplierLicense: "",
    arrivalDate: "",
    birdCount: "",
    averageWeight: "",
    purchaseCostPerBird: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        supplierName: form.supplierName,
        supplierContact: form.supplierContact,
        supplierLicense: form.supplierLicense,
        arrivalDate: form.arrivalDate,
        birdCount: Number(form.birdCount),
        averageWeight: Number(form.averageWeight),
        purchaseCostPerBird: Number(form.purchaseCostPerBird),
      };
      const res = await api.post("/batches", payload);
      alert("Batch created: " + res.data.batch.batchId);
      navigate("/mandashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to create batch");
    }
  };

  const handleBack = () => navigate(-1);
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.navTitle}>Add New Batch</h2>
        <div>
          <button onClick={handleBack} style={styles.navButton}>
            ⬅ Back
          </button>
          <button onClick={handleLogout} style={{ ...styles.navButton, background: "#e74c3c" }}>
            🚪 Logout
          </button>
        </div>
      </nav>

      {/* Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="supplierName"
          value={form.supplierName}
          onChange={handleChange}
          placeholder="Supplier Name"
          required
          style={styles.input}
        />
        <input
          name="supplierContact"
          value={form.supplierContact}
          onChange={handleChange}
          placeholder="Supplier Contact"
          required
          style={styles.input}
        />
        <input
          name="supplierLicense"
          value={form.supplierLicense}
          onChange={handleChange}
          placeholder="Supplier License"
          required
          style={styles.input}
        />
        <input
          name="arrivalDate"
          value={form.arrivalDate}
          onChange={handleChange}
          type="date"
          required
          style={styles.input}
        />
        <input
          name="birdCount"
          value={form.birdCount}
          onChange={handleChange}
          type="number"
          placeholder="Bird Count"
          required
          style={styles.input}
        />
        <input
          name="averageWeight"
          value={form.averageWeight}
          onChange={handleChange}
          type="number"
          placeholder="Average Weight"
          step="0.01"
          required
          style={styles.input}
        />
        <input
          name="purchaseCostPerBird"
          value={form.purchaseCostPerBird}
          onChange={handleChange}
          type="number"
          placeholder="Purchase Cost Per Bird"
          step="0.01"
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          ✅ Create Batch
        </button>
      </form>
    </div>
  );
}

// Inline CSS Styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f6f9",
    paddingTop: "60px",
  },
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "#2980b9",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
  },
  navTitle: {
    margin: 0,
  },
  navButton: {
    background: "#2ecc71",
    border: "none",
    padding: "8px 14px",
    marginLeft: "10px",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
    width: "400px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    background: "#27ae60",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
