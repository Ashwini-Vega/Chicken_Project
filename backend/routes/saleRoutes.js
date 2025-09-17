// routes/saleRoutes.js
const express = require('express');
const router = express.Router();
const saleController = require('../controller/saleController');
// optional: add auth middleware
router.post('/sales', saleController.createSale);
router.get('/getsales', saleController.getAllSales); 
module.exports = router;            
