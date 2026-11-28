const express = require("express");
const router = express.Router();
const Medicine = require("../models/Medicine");

router.get("/", async (req, res) => {
  try { res.json(await Medicine.find().sort({ name: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { name, category, unit, stock, minStock, purchasePrice, sellingPrice, expiryDate, supplier } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: "Nama obat wajib diisi." });
    const medicine = await Medicine.create({
      name, category, unit,
      stock: Number(stock || 0), minStock: Number(minStock || 0),
      purchasePrice: Number(purchasePrice || 0), sellingPrice: Number(sellingPrice || 0),
      expiryDate: expiryDate || null, supplier
    });
    res.status(201).json(medicine);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.put("/:id", async (req, res) => {
  try {
    const data = { ...req.body };
    ["stock","minStock","purchasePrice","sellingPrice"].forEach(k => { if (data[k] !== undefined) data[k] = Number(data[k]); });
    if (data.expiryDate === "") data.expiryDate = null;
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!medicine) return res.status(404).json({ message: "Obat tidak ditemukan." });
    res.json(medicine);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Obat tidak ditemukan." });
    res.json({ message: "Data obat dihapus." });
  } catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = router;