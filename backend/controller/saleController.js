const Sale = require("../models/Sale");
const Batch = require("../models/Batch");

exports.createSale = async (req, res) => {
  try {
    const {
      batch,
      customerName,
      billingMode,      // "per_bird" | "per_kg"
      quantity,         // number of birds OR weight in kg
      sellingRate
    } = req.body;

    if (!batch || !customerName || !billingMode || !quantity || !sellingRate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Find the batch
    const foundBatch = await Batch.findById(batch);
    if (!foundBatch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    let deductedBirds = 0;
    let totalAmount = 0;
    let profitOrLoss = 0;

    if (billingMode === "per_bird") {
      deductedBirds = quantity;
      if (deductedBirds > foundBatch.remainingCount) {
        return res.status(400).json({ message: "Not enough birds in stock" });
      }
      totalAmount = quantity * sellingRate;

      // ✅ cost basis
      const costPrice = foundBatch.purchaseCostPerBird
        ? deductedBirds * foundBatch.purchaseCostPerBird
        : 0;

      profitOrLoss = totalAmount - costPrice;
    } 
    else if (billingMode === "per_kg") {
      // ⚠️ assume stored averageWeight is in KG (not grams)
      const avgWeightKg = foundBatch.averageWeight;

      const totalWeightKg = foundBatch.remainingCount * avgWeightKg;
      if (totalWeightKg < quantity) {
        return res.status(400).json({ message: "Not enough weight available" });
      }

      deductedBirds = Math.ceil(quantity / avgWeightKg);
      totalAmount = quantity * sellingRate;

      // ✅ cost basis: each bird cost * number of birds removed
      const costPrice = foundBatch.purchaseCostPerBird
        ? deductedBirds * foundBatch.purchaseCostPerBird
        : 0;

      profitOrLoss = totalAmount - costPrice;
    }

    // Create Sale
    const sale = new Sale({
      batch,
      batchIdString: foundBatch.batchId,
      customerName,
      billingMode,
      quantity,
      sellingRate,
      deductedBirds,
      totalAmount,
      profitOrLoss
    });
    await sale.save();

    // Update batch stock
    foundBatch.remainingCount -= deductedBirds;
    await foundBatch.save();

    res.status(201).json({ message: "Sale recorded successfully", sale });
  } catch (err) {
    console.error("createSale Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("batch", "batchId remainingCount averageWeight") // show key batch fields
      .populate("soldBy", "name email") // show user info if available
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json({ sales });
  } catch (err) {
    console.error("getAllSales Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};