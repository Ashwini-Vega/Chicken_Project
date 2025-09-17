const mongoose = require('mongoose');

const supplySchema = new mongoose.Schema({
  name: { type: String, required: true },          // e.g. "Feed", "Medicine"
  stock: { type: Number, required: true },         // current stock level
  unit: { type: String, required: true },          // e.g. "kg", "liters", "packs"
  threshold: { type: Number, required: true },     // minimum stock before alert
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Supply', supplySchema);
