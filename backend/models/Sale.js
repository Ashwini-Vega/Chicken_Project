// models/Sale.js
const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  batchIdString: { type: String }, // store batchId string for quick reference
  customerName: { type: String, required: true },
  billingMode: { type: String, enum: ['per_bird', 'per_kg'], required: true },
  quantity: { type: Number, required: true }, // if per_bird => number of birds; if per_kg => weight in kg
  sellingRate: { type: Number, required: true }, // per bird price or per kg price
  deductedBirds: { type: Number, required: true }, // number of birds actually deducted from batch
  totalAmount: { type: Number, required: true },
  profitOrLoss: Number, 
  soldBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Sale', saleSchema);
