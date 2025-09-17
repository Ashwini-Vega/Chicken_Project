import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function AdminBatchesList() {
  const [batches, setBatches] = useState([]);
  const navigate = useNavigate();

  // Navigate back
  const handleBack = () => navigate(-1);

  // Logout admin
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login"); // adjust if your admin login route is different
  };

  // Fetch batches on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/batches");
        setBatches(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <button onClick={handleBack} style={styles.navButton}>
          ⬅ Back
        </button>
        <h2 style={styles.title}>📦 Admin Batches</h2>
        <button onClick={handleLogout} style={styles.logoutButton}>
          🚪 Logout
        </button>
      </div>

      <div style={styles.header}></div>

      <ul style={styles.list}>
        {batches.map((b) => (
          <li key={b._id} style={styles.card}>
            <p style={styles.text}>
              <strong>ID:</strong> {b.batchId}
            </p>
            <p style={styles.text}>
              <strong>Supplier:</strong> {b.supplier?.name || "N/A"}
            </p>
            <p style={styles.text}>
              <strong>Remaining:</strong> {b.remainingCount}
            </p>
            <Link to={`/admin/batches/${b._id}/mortality`} style={styles.logButton}>
              📝 Log Mortality
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Inline CSS Styles (same as user version)
const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    backgroundColor: "#f4f6f9",
    fontFamily: "Arial, sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2c3e50",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  navButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  logoutButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "bold",
  },
  header: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  },
  addButton: {
    backgroundColor: "#27ae60",
    color: "white",
    padding: "10px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.3s",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "grid",
    gap: "15px",
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
  },
  text: {
    margin: "5px 0",
    fontSize: "14px",
    color: "#34495e",
  },
  logButton: {
    display: "inline-block",
    marginTop: "10px",
    backgroundColor: "#2980b9",
    color: "white",
    padding: "8px 12px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
  },
};
