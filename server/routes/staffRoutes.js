import express from "express";
import User from "../models/User.js";
import { SalesHistory, updateStock } from "../controllers/staffController.js";

const router = express.Router();

router.put("/products/:productId/update-stock", updateStock);
router.get("/sales-history", SalesHistory);

// Get all staff
router.get("/staff", async (req, res) => {
  try {
    const staff = await User.find({ role: "staff" }).sort({ createdAt: -1 });
    res.json(staff);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Add new staff
router.post("/add-staff", async (req, res) => {
  try {
    const { name, email, status } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Name and email required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already exists" });

    const staff = new User({
      name,
      email,
      role: "staff",
      status: status || "active",
    });

    await staff.save();


    res.status(201).json(staff);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



// Update staff
router.put("/update-staff/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, status } = req.body;

    const staff = await User.findById(id);
    if (!staff) return res.status(404).json({ error: "Staff not found" });

    staff.name = name || staff.name;
    staff.email = email || staff.email;
    staff.status = status || staff.status;

    await staff.save();
    res.json(staff);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Delete staff
router.delete("/delete-staff/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const staff = await User.findByIdAndDelete(id);
    if (!staff) return res.status(404).json({ error: "Staff not found" });

    res.json({ message: "Staff deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
