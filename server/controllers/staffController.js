import Product from "../models/Product.js";
import Sale from "../models/Sales.js";

//UpdateStock
export const updateStock = async (req, res) => {
  console.log("Product ID from params:", req.params.productId);
  console.log("Quantity from body:", req.body.quantity);
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity == null || quantity < 0) {
      return res.status(400).json({ error: "Invalid quantity" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    product.stock = quantity;
    await product.save();

    res.json({ message: "Stock updated successfully", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};



export const SalesHistory = async (req, res) => {
  try {
    
    const { period } = req.query;              // period matalab ki 'daily', 'weekly', 'monthly'

    let startDate = new Date();

    if (period === "daily") {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "weekly") {
      startDate.setDate(startDate.getDate() - 7);
    } else if (period === "monthly") {
      startDate.setMonth(startDate.getMonth() - 1);
    } else {
      startDate = new Date(0);
    }

    const sales = await Sale.find({ createdAt: { $gte: startDate } }).sort({
      createdAt: -1,
    });

    res.json({ sales });
  } catch (error) {
    console.error("Error fetching sales history:", error);
    res.status(500).json({ error: "Server error" });
  }
};