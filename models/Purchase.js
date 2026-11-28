const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
  quantity: { type: Number, required: true, min: 1 },
  unitPrice: { type: Number, required: true, min: 0 },
  supplier: { type: String, default: "-", trim: true },
  note: { type: String, default: "", trim: true }
}, { timestamps: true });

module.exports = mongoose.model("Purchase", purchaseSchema);