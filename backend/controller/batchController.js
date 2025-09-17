const Supplier = require('../models/Supplier');
const Batch = require('../models/Batch');
const MortalityLog = require('../models/MortalityLog');
const generateBatchId = require('../utils/generateBatchId');

exports.createBatch = async (req, res) => {
  try {
    // Expect supplier either as id or supplier object
    const { supplierId, supplierName, supplierContact, supplierLicense, arrivalDate, birdCount, averageWeight, purchaseCostPerBird, purchaseCostTotal } = req.body;

    // basic validations
    if (!arrivalDate || !birdCount || !averageWeight || !(supplierId || supplierName)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // If supplierId provided, use it; otherwise create supplier
    let supplier;
    if (supplierId) {
      supplier = await Supplier.findById(supplierId);
      if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    } else {
      // create supplier
      supplier = new Supplier({
        name: supplierName,
        contact: supplierContact,
        licenseNumber: supplierLicense
      });
      await supplier.save();
    }

    const batchId = await generateBatchId();

    const batch = new Batch({
      batchId,
      supplier: supplier._id,
      arrivalDate,
      birdCount,
      averageWeight,
      purchaseCostPerBird,
      purchaseCostTotal,
      remainingCount: birdCount,
      createdBy: req.user?.id // from jwt middleware
    });

    await batch.save();

    return res.status(201).json({ message: 'Batch created', batch });
  } catch (err) {
    console.error('CreateBatch Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getBatches = async (req, res) => {
  try {
    const batches = await Batch.find().populate('supplier', 'name contact licenseNumber').sort({ createdAt: -1 });
    return res.status(200).json(batches);
  } catch (err) {
    console.error('GetBatches Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getBatchById = async (req, res) => {
  try {
    const { id } = req.params;
    const batch = await Batch.findById(id).populate('supplier', 'name contact licenseNumber');
    if (!batch) return res.status(404).json({ message: 'Batch not found' });
    return res.status(200).json(batch);
  } catch (err) {
    console.error('GetBatch Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.logMortality = async (req, res) => {
  try {
    const { id: batchId } = req.params; // batch _id
    const { dateOfLoss, numberLost, reason } = req.body;

    if (!dateOfLoss || !numberLost || !reason) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const batch = await Batch.findById(batchId);
    if (!batch) return res.status(404).json({ message: 'Batch not found' });

    if (numberLost > batch.remainingCount) {
      return res.status(400).json({ message: 'Number lost exceeds remaining stock' });
    }

    // Create mortality log
    const log = new MortalityLog({
      batch: batch._id,
      dateOfLoss,
      numberLost,
      reason,
      recordedBy: req.user?.id
    });
    await log.save();

    // Update batch remainingCount
    batch.remainingCount = batch.remainingCount - numberLost;
    await batch.save();

    return res.status(201).json({ message: 'Mortality logged', log, updatedRemaining: batch.remainingCount });
  } catch (err) {
    console.error('LogMortality Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
// controllers/batchController.js

exports.getBatchesForDropdown = async (req, res) => {
  try {
    // fetch batches with remainingCount > 0
    const batches = await Batch.find({ remainingCount: { $gt: 0 } })
      .select('batchId remainingCount averageWeight')
      .sort({ arrivalDate: -1 });

    return res.status(200).json({ batches });
  } catch (err) {
    console.error('getBatchesForDropdown Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getMortalityLogsForBatch = async (req, res) => {
  try {
    const { id: batchId } = req.params;
    const logs = await MortalityLog.find({ batch: batchId }).populate('recordedBy', 'name email').sort({ createdAt: -1 });
    return res.status(200).json(logs);
  } catch (err) {
    console.error('GetMortalityLogs Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
