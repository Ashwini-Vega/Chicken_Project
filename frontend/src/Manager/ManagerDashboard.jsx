import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function ManagerDashboard() {
  const [sales, setSales] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get("/getsales");
      setSales(res.data.sales || []);
    } catch (err) {
      console.error("Error fetching sales:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear token if stored
    navigate("/"); // redirect to login/home
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.title}>Manager Dashboard</h2>
        <div style={styles.navButtons}>
          <button style={styles.backBtn} onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </nav>

      {/* Navigation Links */}
      <div style={styles.links}>
        <Link to="/addstock" style={styles.link}>
          ➕ Add Stock
        </Link>
        <Link to="/batchlist" style={styles.link}>
          📦 View Batch List
        </Link>
        <Link to="/supply" style={styles.link}>
          📑 View Supplies
        </Link>
        <Link to="/addsupply" style={styles.link}>
          📝 Add Supply
        </Link>
      </div>

      {/* Sales Table */}
      <div style={styles.tableContainer}>
        <h3 style={styles.tableTitle}>📊 Sales Overview</h3>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeadRow}>
              <th style={styles.th}>Customer</th>
              <th style={styles.th}>Batch</th>
              <th style={styles.th}>Billing Mode</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Total</th>
              <th style={styles.th}>Profit/Loss</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale._id}>
                <td style={styles.td}>{sale.customerName}</td>
                <td style={styles.td}>{sale.batch.batchId}</td>
                <td style={styles.td}>{sale.billingMode}</td>
                <td style={styles.td}>{sale.quantity}</td>
                <td style={styles.td}>₹{sale.totalAmount}</td>
                <td
                  style={{
                    ...styles.td,
                    fontWeight: "bold",
                    color: sale.profitOrLoss >= 0 ? "green" : "red",
                  }}
                >
                  {sale.profitOrLoss >= 0
                    ? `Profit ₹${sale.profitOrLoss}`
                    : `Loss ₹${Math.abs(sale.profitOrLoss)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Inline CSS Styles
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "#f4f6f9",
    minHeight: "100vh",
    padding: "20px",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#2c3e50",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  title: { margin: 0, fontSize: "20px" },
  navButtons: { display: "flex", gap: "10px" },
  backBtn: {
    background: "#3498db",
    color: "white",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  logoutBtn: {
    background: "#e74c3c",
    color: "white",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  links: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  link: {
    background: "#2980b9",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
  },
  tableContainer: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 3px 6px rgba(0,0,0,0.1)",
  },
  tableTitle: { marginBottom: "10px", fontSize: "18px", fontWeight: "bold" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeadRow: { background: "#ecf0f1" },
  th: {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "left",
  },
  td: {
    border: "1px solid #ccc",
    padding: "8px",
  },
};
