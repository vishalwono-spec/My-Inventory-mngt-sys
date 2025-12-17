import express from "express";
import cors from "cors";
import connectDB from "./db/connection.js";
import dotenv from "dotenv";
dotenv.config();

// ROUTES
import authRoutes from "./routes/auth.js";
import customerRoutes from "./routes/customerRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import lowStockRoutes from "./routes/lowStockAlertRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";  

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Default test route
app.get("/", (req, res) => {
  res.send("<h1>Hello Stark! Server is running successfully</h1>");
});

// ROUTE REGISTRATION

// Auth Routes
app.use("/api/auth", authRoutes);

// Customer Routes
app.use("/api/customer", customerRoutes);

// Admin Dashboard Routes
app.use("/api/admin", dashboardRoutes);

// Staff Routes
app.use("/api/admin", staffRoutes);

// Low Stock Alert Routes
app.use("/api/admin", lowStockRoutes);

// Order Routes
app.use("/api/staff", orderRoutes);

// Staff Routes
app.use("/api/staff", staffRoutes);

// START SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectDB();
  console.log(`App listening on port ${PORT}`);
});
