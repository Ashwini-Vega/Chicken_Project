import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const SellBirds = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [selectedBatch, setSelectedBatch] = useState(null);

  const [form, setForm] = useState({
    customerName: "",
    billingMode: "per_bird",
    quantity: "",
    sellingRate: "",
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const res = await api.get("/dropdown");
      setBatches(res.data.batches || []);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching batches");
    }
  };

  useEffect(() => {
    if (!selectedBatchId) {
      setSelectedBatch(null);
      return;
    }
    const b = batches.find((x) => x._id === selectedBatchId);
    setSelectedBatch(b || null);
  }, [selectedBatchId, batches]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const calculatePreview = () => {
    if (!selectedBatch) return { deductedBirds: 0, totalAmount: 0 };

    const { billingMode, quantity, sellingRate } = form;
    const qtyNum = Number(quantity || 0);
    const rateNum = Number(sellingRate || 0);
    let deductedBirds = 0;

    if (billingMode === "per_bird") {
      deductedBirds = Math.floor(qtyNum);
    } else {
      const avgWeight = Number(selectedBatch.averageWeight || 0);
      deductedBirds = avgWeight > 0 ? Math.ceil(qtyNum / avgWeight) : 0;
    }

    const totalAmount = qtyNum * rateNum;
    return { deductedBirds, totalAmount };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!selectedBatchId) {
      setMessage("Select a batch first");
      return;
    }
    if (!form.customerName || !form.quantity || !form.sellingRate) {
      setMessage("Fill all fields");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        batch: selectedBatchId,
        customerName: form.customerName,
        billingMode: form.billingMode,
        quantity: Number(form.quantity),
        sellingRate: Number(form.sellingRate),
      };

      const res = await api.post("/sales", payload);
      setMessage(res.data.message || "Sale successful");

      setForm({
        customerName: "",
        billingMode: "per_bird",
        quantity: "",
        sellingRate: "",
      });
      setSelectedBatchId("");
      await fetchBatches();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error creating sale");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleBack = () => {
    navigate(-1);
  };

  const preview = calculatePreview();

  return (
    <div className="sellbirds-container">
      <style>
        {`
          .sellbirds-container {
            font-family: Arial, sans-serif;
            background: #f4f6f9;
            min-height: 100vh;
            margin: 0;
          }
          .navbar {
            background: #0077cc;
            color: white;
            padding: 12px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          }
          .navbar h2 {
            margin: 0;
          }
          .navbar button {
            margin-left: 10px;
            padding: 8px 14px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 500;
          }
          .back-btn {
            background: #e0e0e0;
            color: #0077cc;
          }
          .logout-btn {
            background: #d9534f;
            color: white;
          }
          .form-card {
            max-width: 600px;
            background: white;
            margin: 30px auto;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          .form-card h3 {
            margin-bottom: 20px;
            text-align: center;
            color: #333;
          }
          label {
            display: block;
            font-weight: bold;
            margin-bottom: 6px;
            color: #444;
          }
          select, input {
            width: 100%;
            padding: 10px;
            margin-bottom: 15px;
            border-radius: 6px;
            border: 1px solid #ccc;
          }
          .preview-box {
            background: #f9fafc;
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 15px;
          }
          .submit-btn {
            width: 100%;
            padding: 12px;
            background: #0077cc;
            color: white;
            border: none;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
          }
          .submit-btn:hover {
            background: #005fa3;
          }
          .message {
            text-align: center;
            color: red;
            margin-bottom: 15px;
          }
        `}
      </style>

      {/* Navbar */}
      <nav className="navbar">
        <h2>Sell Birds</h2>
        <div>
          <button className="back-btn" onClick={handleBack}>Back</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Form Section */}
      <div className="form-card">
        <h3>Sale Form</h3>
        {message && <div className="message">{message}</div>}

        <form onSubmit={handleSubmit}>
          <label>Select Batch</label>
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
          >
            <option value="">-- choose batch --</option>
            {batches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.batchId} — remaining: {b.remainingCount} — avgWt:{" "}
                {b.averageWeight} kg
              </option>
            ))}
          </select>

          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            required
          />

          <label>Billing Mode</label>
          <select
            name="billingMode"
            value={form.billingMode}
            onChange={handleChange}
          >
            <option value="per_bird">Per Bird (count)</option>
            <option value="per_kg">Per Kg (weight)</option>
          </select>

          <label>
            Quantity ({form.billingMode === "per_bird" ? "No. of birds" : "Weight (kg)"})
          </label>
          <input
            type="number"
            step="any"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          <label>
            Selling Rate ({form.billingMode === "per_bird" ? "per bird" : "per kg"})
          </label>
          <input
            type="number"
            step="any"
            name="sellingRate"
            value={form.sellingRate}
            onChange={handleChange}
            required
          />

          <div className="preview-box">
            <p><strong>Preview:</strong></p>
            <p>Deducted Birds: {preview.deductedBirds}</p>
            <p>Total Amount: {preview.totalAmount.toFixed(2)}</p>
            <p>Selected Batch Remaining: {selectedBatch?.remainingCount ?? "-"}</p>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Processing..." : "Complete Sale"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SellBirds;
