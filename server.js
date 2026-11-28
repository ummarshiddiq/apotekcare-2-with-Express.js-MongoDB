require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const medicineRoutes = require("./routes/medicines");
const purchaseRoutes = require("./routes/purchases");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/dashboard", async (req, res) => {
  try {
    const Medicine = require("./models/Medicine");
    const Purchase = require("./models/Purchase");
    const medicines = await Medicine.find().sort({ name: 1 });
    const totalTypes = medicines.length;
    const totalStock = medicines.reduce((sum, m) => sum + m.stock, 0);
    const lowStock = medicines.filter(m => m.stock <= m.minStock);
    const expiring = medicines.filter(m => m.expiryDate && new Date(m.expiryDate) <= new Date(Date.now() + 90*24*60*60*1000));
    const purchases = await Purchase.find().sort({ createdAt: -1 }).limit(8).populate("medicine", "name");
    res.json({ totalTypes, totalStock, lowStock, expiring, purchases });
  } catch (err) {
    res.status(500).json({ message: "Gagal memuat dashboard.", error: err.message });
  }
});

app.use("/api/medicines", medicineRoutes);
app.use("/api/purchases", purchaseRoutes);
app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/apotekcare";

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("✓ Terhubung ke MongoDB:", mongoose.connection.name);
    app.listen(PORT, () => console.log(`✓ ApotekCare berjalan di http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("✗ Gagal terhubung ke MongoDB:", err.message);
    console.error("Periksa apakah MongoDB Server aktif dan MONGODB_URI di file .env benar.");
    process.exit(1);
  });