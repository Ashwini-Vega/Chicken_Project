const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  batchId: { type: String, required: true, unique: true }, // e.g. BATCH-2025-0001
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  arrivalDate: { type: Date, required: true },
  birdCount: { type: Number, required: true },
  averageWeight: { type: Number, required: true }, // kg or grams (specify)
  purchaseCostPerBird: { type: Number }, // optional
  purchaseCostTotal: { type: Number }, // optional
  remainingCount: { type: Number, required: true }, // updated by mortality
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Batch', batchSchema);
