import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const router = express.Router();


// GET /api/staff/orders
// Get all customer orders

router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// POST /api/staff/orders/:orderId/process
// Process an order and update stock
router.post("/orders/:orderId/process", async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId);

    if (!order) return res.status(404).json({ error: "Order not found" });
    if (order.status === "processed") return res.status(400).json({ error: "Order already processed" });

   
    for (let item of order.products) {
      const product = await Product.findById(item.productId);
      if (!product) continue;

      product.stock -= item.quantity;
      if (product.stock < 0) product.stock = 0;
      await product.save();
    }


    order.status = "processed";
    await order.save();

    res.json({ message: "Order processed successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
