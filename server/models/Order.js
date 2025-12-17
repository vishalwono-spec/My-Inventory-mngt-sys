import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  customerName: { type: String, required: true },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: String,
      quantity: Number,
    },
  ],
  status: { type: String, enum: ["pending", "processed"], default: "pending" },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
