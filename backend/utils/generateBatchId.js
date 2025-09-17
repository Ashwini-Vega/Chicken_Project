const Batch = require('../models/Batch');

async function generateBatchId() {
  // Count batches for current year to create sequential id
  const year = new Date().getFullYear();
  const count = await Batch.countDocuments({
    createdAt: { $gte: new Date(`${year}-01-01`), $lt: new Date(`${year + 1}-01-01`) }
  });
  const seq = (count + 1).toString().padStart(4, '0');
  return `BATCH-${year}-${seq}`;
}

module.exports = generateBatchId;
