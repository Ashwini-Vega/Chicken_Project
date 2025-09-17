import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const SalesList = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get("/getsales");
      setSales(res.data.sales || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = (sale) => {
    const content = `
Invoice for Sale
-------------------------
Sale ID: ${sale._id}
Customer: ${sale.customerName}
Batch: ${sale.batch?.batchId || "-"}
Billing Mode: ${sale.billingMode}
Quantity: ${sale.quantity}
Selling Rate: ${sale.sellingRate}
Deducted Birds: ${sale.deductedBirds}
Total Amount: ${sale.totalAmount}
Date: ${new Date(sale.createdAt).toLocaleString()}
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice_${sale._id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const viewInvoice = (sale) => {
    const invoiceHtml = `
      <html>
        <head>
          <title>Invoice ${sale._id}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #222; }
            h2 { text-align: center; color: #2b6777; }
            .card { max-width: 700px; margin: 0 auto; background: #fff; padding: 18px; border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); }
            pre { background: #f7f9fb; padding: 12px; border-radius: 6px; }
            .print { display:inline-block; margin-top:12px; padding:8px 12px; background:#2b6777; color:#fff; border-radius:6px; text-decoration:none; }
          </style>
        </head>
        <body>
          <div class="card">
            <h2>Invoice</h2>
            <pre>
Sale ID: ${sale._id}
Customer: ${sale.customerName}
Batch: ${sale.batch?.batchId || "-"}
Billing Mode: ${sale.billingMode}
Quantity: ${sale.quantity}
Selling Rate: ${sale.sellingRate}
Deducted Birds: ${sale.deductedBirds}
Total Amount: ${sale.totalAmount}
Date: ${new Date(sale.createdAt).toLocaleString()}
            </pre>
            <a class="print" href="#" onclick="window.print(); return false;">Print Invoice</a>
          </div>
        </body>
      </html>
    `;

    // Try opening in new window first
    const newWindow = window.open("", "_blank", "noopener,noreferrer");
    if (newWindow) {
      newWindow.document.write(invoiceHtml);
      newWindow.document.close();
    } else {
      // fallback: open in a new tab using a Blob
      const blob = new Blob([invoiceHtml], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
    }
  };

  const handleBack = () => navigate(-1);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: 60 }}>Loading sales...</p>;

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.navTitle}>Sales List</h2>
        <div style={styles.navActions}>
          <button style={styles.backBtn} onClick={handleBack}>← Back</button>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Content */}
      <div style={styles.container}>
        {sales.length === 0 ? (
          <p style={styles.noData}>No sales yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Batch</th>
                  <th style={styles.th}>Billing Mode</th>
                  <th style={styles.th}>Quantity</th>
                  <th style={styles.th}>Rate</th>
                  <th style={styles.th}>Deducted</th>
                  <th style={styles.th}>Total</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => (
                  <tr key={sale._id} style={styles.tr}>
                    <td style={styles.td}>{sale.customerName}</td>
                    <td style={styles.td}>{sale.batch?.batchId || "-"}</td>
                    <td style={styles.td}>{sale.billingMode}</td>
                    <td style={styles.td}>{sale.quantity}</td>
                    <td style={styles.td}>{sale.sellingRate}</td>
                    <td style={styles.td}>{sale.deductedBirds}</td>
                    <td style={styles.td}>{sale.totalAmount}</td>
                    <td style={styles.td}>
                      <button style={{ ...styles.actionBtn, backgroundColor: "#007bff" }} onClick={() => viewInvoice(sale)}>View</button>
                      <button style={{ ...styles.actionBtn, backgroundColor: "#28a745" }} onClick={() => downloadInvoice(sale)}>Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "#f4f6f9",
    minHeight: "100vh",
  },
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    background: "linear-gradient(135deg,#2b6777,#52ab98)",
    color: "#fff",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
    zIndex: 20,
  },
  navTitle: { margin: 0, fontSize: 18, fontWeight: 700 },
  navActions: { display: "flex", gap: 10 },
  backBtn: {
    background: "#e9eef0",
    color: "#2b6777",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
  },
  logoutBtn: {
    background: "#ff6b6b",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
  },

  container: {
    maxWidth: 1000,
    margin: "100px auto 40px",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  },
  noData: { textAlign: "center", color: "#666" },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
  },
  th: {
    borderBottom: "1px solid #e6e9ee",
    textAlign: "left",
    padding: "12px 10px",
    background: "#fafbfd",
    fontWeight: 700,
    color: "#334155",
  },
  tr: {
    transition: "background-color 0.15s",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #f1f5f9",
    color: "#333",
    verticalAlign: "middle",
  },
  actionBtn: {
    color: "#fff",
    border: "none",
    padding: "8px 10px",
    borderRadius: 6,
    cursor: "pointer",
    marginRight: 8,
    fontWeight: 600,
  },
};

export default SalesList;
