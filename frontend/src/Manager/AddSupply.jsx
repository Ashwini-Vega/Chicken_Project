import React, { useState } from "react";
import api from "../api";

const AddSupply = () => {
  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    unit: "",
    threshold: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/supplies", formData);
      setMessage(res.data.message);
      setFormData({ name: "", stock: "", unit: "", threshold: "" });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error adding supply");
    }
  };

  // Internal CSS styles
  const styles = {
    container: {
      maxWidth: "450px",
      margin: "50px auto",
      padding: "30px",
      borderRadius: "20px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      backgroundColor: "#fefefe",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    title: {
      textAlign: "center",
      fontSize: "26px",
      fontWeight: "700",
      marginBottom: "20px",
      color: "#333",
    },
    message: {
      textAlign: "center",
      marginBottom: "20px",
      fontWeight: "600",
      color: "#16a34a",
    },
    label: {
      display: "block",
      fontWeight: "600",
      marginBottom: "6px",
      color: "#444",
    },
    input: {
      width: "100%",
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "16px",
      transition: "border 0.3s",
    },
    inputFocus: {
      border: "1px solid #3b82f6",
      boxShadow: "0 0 5px rgba(59,130,246,0.5)",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#3b82f6",
      color: "#fff",
      fontWeight: "600",
      fontSize: "16px",
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "background-color 0.3s, transform 0.2s",
    },
    buttonHover: {
      backgroundColor: "#2563eb",
      transform: "scale(1.02)",
    },
    formGroup: {
      marginBottom: "15px",
    },
  };

  // State for button hover effect
  const [hover, setHover] = useState(false);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Supply</h2>

      {message && <p style={styles.message}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Feed, Medicine"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
            onFocus={(e) => (e.target.style.border = styles.inputFocus.border)}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Stock</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            style={styles.input}
            onFocus={(e) => (e.target.style.border = styles.inputFocus.border)}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Unit</label>
          <input
            type="text"
            name="unit"
            placeholder="kg, liters, packs"
            value={formData.unit}
            onChange={handleChange}
            required
            style={styles.input}
            onFocus={(e) => (e.target.style.border = styles.inputFocus.border)}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Threshold</label>
          <input
            type="number"
            name="threshold"
            value={formData.threshold}
            onChange={handleChange}
            required
            style={styles.input}
            onFocus={(e) => (e.target.style.border = styles.inputFocus.border)}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>

        <button
          type="submit"
          style={hover ? { ...styles.button, ...styles.buttonHover } : styles.button}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Add Supply
        </button>
      </form>
    </div>
  );
};

export default AddSupply;
