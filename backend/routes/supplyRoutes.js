const express = require('express');
const router = express.Router();
const supplyCtrl = require('../controller/supplyController');
const authMiddleware = require('../middleware/authMiddleware');

// Manager can add supplies
router.post('/supplies', authMiddleware(['manager']), supplyCtrl.addSupply);

// Get supplies (admin, manager, cashier can view)
router.get('/supplies', authMiddleware(['admin','manager','cashier']), supplyCtrl.getSupplies);

// Update stock
router.put('/supplies/:id', authMiddleware(['manager']), supplyCtrl.updateStock);

module.exports = router;
