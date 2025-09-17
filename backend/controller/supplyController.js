const Supply = require('../models/Supply');

// Add new supply
exports.addSupply = async (req, res) => {
  try {
    const { name, stock, unit, threshold } = req.body;
    if (!name || !stock || !unit || threshold === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const supply = new Supply({ name, stock, unit, threshold });
    await supply.save();

    return res.status(201).json({ message: 'Supply added', supply });
  } catch (err) {
    console.error('AddSupply Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get all supplies
exports.getSupplies = async (req, res) => {
  try {
    const supplies = await Supply.find().sort({ createdAt: -1 });

    // Check for low stock
    const lowStockAlerts = supplies
      .filter(s => s.stock < s.threshold)
      .map(s => ({
        item: s.name,
        currentStock: s.stock,
        threshold: s.threshold,
        message: `${s.name} is low in stock! Current: ${s.stock}, Minimum required: ${s.threshold}`
      }));

    return res.status(200).json({ supplies, lowStockAlerts });
  } catch (err) {
    console.error('GetSupplies Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Update stock
exports.updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    const supply = await Supply.findById(id);
    if (!supply) return res.status(404).json({ message: 'Supply not found' });

    supply.stock = stock;
    await supply.save();

    return res.status(200).json({ message: 'Stock updated', supply });
  } catch (err) {
    console.error('UpdateStock Error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
