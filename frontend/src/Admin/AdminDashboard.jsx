import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  // ✅ Fetch all users on page load
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/getallusers", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <Link to="/adminbatchlist" style={styles.navLink}>
            📦 Batch List
          </Link>
          <Link to="/adminsalelist" style={styles.navLink}>
            💵 Sales
          </Link>
          <Link to="/adminsupplieslist" style={styles.navLink}>
            📊 SuppliesList
          </Link>
          <Link to="/addstaff" style={styles.navLink}>
            👥 Add Staff
          </Link>
        </div>
        <div style={styles.navCenter}>
          <button onClick={handleLogout} style={styles.logoutButton}>
            🚪 Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div style={styles.main}>
        <h2 style={styles.heading}>👋 Welcome, Admin!</h2>
        <p style={styles.subheading}>Manage all users and store operations.</p>

        {/* ✅ Users Table */}
        <div style={styles.tableContainer}>
          <h3 style={{ marginBottom: "15px" }}>All Registered Users</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td style={styles.td}>{user.name}</td>
                    <td style={styles.td}>{user.email}</td>
                    <td style={styles.td}>{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={styles.td}>
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} Chicken Store | Admin Dashboard
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Segoe UI, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f9fafc",
  },
  navbar: {
    backgroundColor: "#2b6777",
    color: "#fff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  },
  navLeft: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    backgroundColor: "#52ab98",
    padding: "8px 14px",
    borderRadius: "6px",
  },
  navCenter: { textAlign: "center" },
  logoutButton: {
    backgroundColor: "#f05454",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  main: { flexGrow: 1, padding: "40px 20px", textAlign: "center" },
  heading: { fontSize: "28px", marginBottom: "10px", color: "#2b6777" },
  subheading: { fontSize: "16px", color: "#555", marginBottom: "30px" },
  tableContainer: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "800px",
    margin: "0 auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    padding: "12px",
    backgroundColor: "#2b6777",
    color: "#fff",
    textAlign: "left",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd",
    textAlign: "left",
  },
  footer: {
    backgroundColor: "#2b6777",
    color: "#fff",
    textAlign: "center",
    padding: "15px",
    marginTop: "auto",
  },
};
