const mongoose = require('mongoose');

const mortalitySchema = new mongoose.Schema({
  batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  dateOfLoss: { type: Date, required: true },
  numberLost: { type: Number, required: true },
  reason: { type: String, required: true },
  recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MortalityLog', mortalitySchema);
