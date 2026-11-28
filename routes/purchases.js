const express = require("express");
const router = express.Router();
const Medicine = require("../models/Medicine");
const Purchase = require("../models/Purchase");

router.get("/", async (req, res) => {
  try { res.json(await Purchase.find().sort({ createdAt: -1 }).limit(100).populate("medicine", "name unit")); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { medicineId, quantity, unitPrice, supplier, note } = req.body;
    const qty = Number(quantity), price = Number(unitPrice);
    if (!require("mongoose").isValidObjectId(medicineId)) return res.status(400).json({ message: "Pilih obat yang valid." });
    if (!Number.isInteger(qty) || qty < 1 || !Number.isFinite(price) || price < 0)
      return res.status(400).json({ message: "Jumlah minimal 1 dan harga tidak boleh negatif." });

    const medicine = await Medicine.findById(medicineId);
    if (!medicine) return res.status(404).json({ message: "Obat tidak ditemukan." });
    medicine.stock += qty;
    medicine.purchasePrice = price;
    if (supplier) medicine.supplier = supplier;
    await medicine.save();

    try {
      const purchase = await Purchase.create({ medicine: medicine._id, quantity: qty, unitPrice: price, supplier, note });
      res.status(201).json({ message: "Pembelian dicatat dan stok diperbarui.", purchase });
    } catch (saveError) {
      medicine.stock -= qty;
      await medicine.save();
      throw saveError;
    }
  } catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = router;