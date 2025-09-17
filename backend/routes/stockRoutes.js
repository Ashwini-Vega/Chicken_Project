const express = require('express');
const router = express.Router();
const batchCtrl = require('../controller/batchController');
const authMiddleware = require('../middleware/authMiddleware'); // expects (roles) usage

// Admin or manager should be able to create batches
router.post('/batches', authMiddleware(['admin','manager']), batchCtrl.createBatch);

// Get all batches (any authorized user)
router.get('/batches', authMiddleware(['admin','manager','cashier']), batchCtrl.getBatches);
router.get('/dropdown', batchCtrl.getBatchesForDropdown);
// Get single batch
router.get('/batches/:id', authMiddleware(['admin','manager','cashier']), batchCtrl.getBatchById);

// Log mortality against batch (manager likely)
router.post('/batches/:id/mortality', authMiddleware(['admin','manager']), batchCtrl.logMortality);

// Get mortality logs for a batch
router.get('/batches/:id/mortality', authMiddleware(['admin','manager','cashier']), batchCtrl.getMortalityLogsForBatch);

module.exports = router;
