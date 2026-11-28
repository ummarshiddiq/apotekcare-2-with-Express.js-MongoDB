const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, default: "Umum", trim: true },
  unit: { type: String, default: "strip", trim: true },
  stock: { type: Number, default: 0, min: 0 },
  minStock: { type: Number, default: 10, min: 0 },
  purchasePrice: { type: Number, default: 0, min: 0 },
  sellingPrice: { type: Number, default: 0, min: 0 },
  expiryDate: { type: Date, default: null },
  supplier: { type: String, default: "-", trim: true }
}, { timestamps: true });

module.exports = mongoose.model("Medicine", medicineSchema);