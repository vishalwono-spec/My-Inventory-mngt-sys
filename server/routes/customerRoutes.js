import express from "express";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import Sales from "../models/Sales.js";
import User from "../models/User.js";

const router = express.Router();

// Get all products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get cart of a customer
router.get("/cart/:customerId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.params.customerId }).populate("products.product");
    res.json(cart || { products: [] });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add product to cart
router.post("/cart/:customerId/add", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ customer: req.params.customerId });
    if (!cart) {
      cart = new Cart({ customer: req.params.customerId, products: [] });
    }

    const productIndex = cart.products.findIndex(p => p.product.toString() === productId);
    if (productIndex >= 0) {
      cart.products[productIndex].quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Place order
router.post("/cart/:customerId/checkout", async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.params.customerId }).populate("products.product");
    if (!cart || cart.products.length === 0) return res.status(400).json({ error: "Cart is empty" });

    const totalAmount = cart.products.reduce((acc, item) => acc + item.quantity * item.product.price, 0);

    const sale = new Sales({
      customer: req.params.customerId,
      products: cart.products.map(p => ({
        product: p.product._id,
        quantity: p.quantity,
        price: p.product.price
      })),
      totalAmount
    });

    await sale.save();
    cart.products = [];
    await cart.save();

    res.json({ message: "Order placed successfully", saleId: sale._id });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get orders of a customer
router.get("/my-orders/:customerId", async (req, res) => {
  try {
    const orders = await Sales.find({ customer: req.params.customerId }).populate("products.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
