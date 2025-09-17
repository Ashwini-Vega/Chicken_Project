import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function LogMortality() {
  const { batchId } = useParams(); // ✅ get from URL
  const [batch, setBatch] = useState(null);
  const [dateOfLoss, setDateOfLoss] = useState("");
  const [numberLost, setNumberLost] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!batchId) return; // avoid undefined fetch
    (async () => {
      try {
        const res = await api.get(`/batches/${batchId}`);
        setBatch(res.data);
      } catch (err) {
        console.error("Error fetching batch:", err);
      }
    })();
  }, [batchId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/batches/${batchId}/mortality`, {
        dateOfLoss,
        numberLost,
        reason,
      });
      alert("Mortality logged!");
      // Reset form
      setDateOfLoss("");
      setNumberLost("");
      setReason("");
    } catch (err) {
      console.error("Error logging mortality:", err);
      alert("Failed to log mortality");
    }
  };

  if (!batch) return <p style={{ textAlign: "center", marginTop: 50 }}>Loading batch...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Log Mortality for Batch {batch.batchId}</h2>
        <p style={styles.info}><strong>Supplier:</strong> {batch.supplier?.name}</p>
        <p style={styles.info}><strong>Remaining birds:</strong> {batch.remainingCount}</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Date of Loss:</label>
            <input
              type="date"
              value={dateOfLoss}
              onChange={(e) => setDateOfLoss(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Number Lost:</label>
            <input
              type="number"
              value={numberLost}
              onChange={(e) => setNumberLost(e.target.value)}
              required
              style={styles.input}
              min={1}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Reason:</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              style={styles.input}
              placeholder="Enter reason (e.g., disease, accident)"
            />
          </div>

          <button type="submit" style={styles.button}>Submit</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "#f4f6f9",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px 40px",
    borderRadius: 10,
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
    maxWidth: 500,
    width: "100%",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
    color: "#2b6777",
  },
  info: {
    fontSize: 14,
    marginBottom: 10,
    color: "#333",
  },
  form: {
    marginTop: 20,
  },
  formGroup: {
    marginBottom: 15,
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: 6,
    fontWeight: 600,
    color: "#334155",
  },
  input: {
    padding: "10px 12px",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s",
  },
  button: {
    width: "100%",
    padding: "12px 0",
    backgroundColor: "#2b6777",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 10,
    transition: "background-color 0.2s",
  },
};
