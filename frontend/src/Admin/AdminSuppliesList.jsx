import React, { useEffect, useState } from "react";
import api from "../api"; 
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";

export default function AdminSuppliesList() {
  const [supplies, setSupplies] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const fetchSupplies = async () => {
    try {
      const res = await api.get("/supplies");
      setSupplies(res.data.supplies);
      setAlerts(res.data.lowStockAlerts);
    } catch (err) {
      console.error("Error fetching supplies:", err);
    }
  };

  useEffect(() => {
    fetchSupplies();
  }, []);

  // Prepare data for bar chart
  const barData = supplies.map((s) => ({
    name: s.name,
    stock: s.stock,
    threshold: s.threshold,
  }));

  // Prepare data for pie chart (average stock distribution)
  const avgStock =
    supplies.length > 0
      ? supplies.reduce((acc, s) => acc + s.stock, 0) / supplies.length
      : 0;

  const pieData = [
    { name: "Below Threshold", value: supplies.filter((s) => s.stock < s.threshold).length },
    { name: "Above Threshold", value: supplies.filter((s) => s.stock >= s.threshold).length },
  ];

  const COLORS = ["#FF6B6B", "#4CAF50"];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Admin Supplies Dashboard</h2>

      {alerts.length > 0 && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
          <h3 className="font-semibold">⚠️ Low Stock Alerts</h3>
          <ul className="list-disc ml-5">
            {alerts.map((a, idx) => (
              <li key={idx}>{a.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Table */}
      <table className="min-w-full border border-gray-300 mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Item</th>
            <th className="border px-4 py-2">Stock</th>
            <th className="border px-4 py-2">Threshold</th>
            <th className="border px-4 py-2">Unit</th>
          </tr>
        </thead>
        <tbody>
          {supplies.map((s) => (
            <tr key={s._id}>
              <td className="border px-4 py-2">{s.name}</td>
              <td className="border px-4 py-2">{s.stock}</td>
              <td className="border px-4 py-2">{s.threshold}</td>
              <td className="border px-4 py-2">{s.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Graphs Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white shadow p-4 rounded">
          <h3 className="text-lg font-semibold mb-2">Stock vs Threshold</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="stock" fill="#4CAF50" />
              <Bar dataKey="threshold" fill="#FF6B6B" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white shadow p-4 rounded">
          <h3 className="text-lg font-semibold mb-2">Stock Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-center mt-2 text-sm text-gray-600">
            Average Stock: {avgStock.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
