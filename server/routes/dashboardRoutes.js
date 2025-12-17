import express from "express";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Sales from "../models/Sales.js";
import Order from "../models/Order.js";

const router = express.Router();

/* DASHBOARD STATISTICS */
router.get("/dashboard-stats", async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalStaff = await User.countDocuments({ role: "staff" });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaysSales = await Sales.aggregate([
      { $match: { createdAt: { $gte: today } } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } } 
    ]);

    const lowStock = await Product.countDocuments({ stock: { $lte: 5 } });

    res.json({
      totalProducts,
      totalStaff,
      todaySales: todaysSales[0]?.total || 0,
      lowStock
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* RECENT SALES */
router.get("/recent-sales", async (req, res) => {
  try {
    const sales = await Sales.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("customer", "name email")
      .populate("products.product", "name price");

    res.json(sales);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ADD PRODUCT */
router.post("/add-product", async (req, res) => {
  try {
    const { name, sku, price, stock } = req.body;

    if (!name || !sku || !price || !stock) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existing = await Product.findOne({ sku });
    if (existing) return res.status(400).json({ error: "SKU already exists" });

    const product = new Product({ name, sku, price, stock });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error("Error adding product:", err);
    res.status(500).json({ error: "Server error" });
  }
});



router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


router.put("/update-product/:id", async (req, res) => {
  const { id } = req.params;
  const { name, sku, price, stock } = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, sku, price, stock },
      { new: true, runValidators: true } 
    );

    if (!updatedProduct)
      return res.status(404).json({ error: "Product not found" });

    res.json(updatedProduct);
  } catch (err) {
    console.error("Error updating product:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});


router.delete("/delete-product/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct)
      return res.status(404).json({ error: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting product:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});


/* ADD STAFF */
router.post("/add-staff", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already exists" });

    const staff = new User({ name, email, password, role: "staff" });
    await staff.save();
    res.status(201).json({ message: "Staff added successfully", staff });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/sales-report", async (req, res) => {
  try {
    const sales = await Order.find().sort({ createdAt: -1 }); 
    res.json(sales);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


export default router;
