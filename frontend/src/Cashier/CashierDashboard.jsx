import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CashierDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear token or session if stored
    localStorage.removeItem("token");
    navigate("/login"); // Redirect to login
  };

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>🐔 Chicken Store - Cashier</div>
        <button style={styles.logoutButton} onClick={handleLogout}>
          🚪 Logout
        </button>
      </nav>

      {/* Dashboard Content */}
      <div style={styles.content}>
        <h2 style={styles.title}>💰 Welcome to Cashier Dashboard</h2>
        <p style={styles.subtitle}>Manage bird sales and view your sales list</p>

        <div style={styles.links}>
          <Link to="/sellbirds" style={styles.button}>
            🐔 Sell Birds
          </Link>
          <Link
            to="/getbirds"
            style={{
              ...styles.button,
              background: "linear-gradient(135deg,#2b6777,#52ab98)",
            }}
          >
            📋 Sales List
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Poppins, Segoe UI, sans-serif",
    background: "#f4f7f9",
    minHeight: "100vh",
  },

  // Navbar
  navbar: {
    width: "100%",
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(135deg,#2b6777,#52ab98)",
    color: "#fff",
    position: "sticky",
    top: 0,
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    zIndex: 10,
  },
  logo: {
    fontSize: "20px",
    fontWeight: "600",
  },
  logoutButton: {
    padding: "8px 16px",
    borderRadius: "25px",
    border: "none",
    background: "#ff4b5c",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  // Dashboard content
  content: {
    maxWidth: "700px",
    margin: "60px auto",
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  title: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#2b6777",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "25px",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "30px",
    textDecoration: "none",
    background: "linear-gradient(135deg,#52ab98,#2b6777)",
    color: "#fff",
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
  },
};
