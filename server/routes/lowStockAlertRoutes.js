import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// Get low stock products
router.get("/low-stock-products", async (req, res) => {
  try {
    const lowStockProducts = await Product.find({ stock: { $lte: 20 } }).sort({ stock: 1 });
    res.json(lowStockProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router; 
