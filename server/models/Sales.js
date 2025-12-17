import mongoose from "mongoose";

const saleSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    productName: String,
    quantity: Number,
    price: Number,
    total: Number,
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    staffId: { type: mongoose.Schema.Types.ObjectId, ref: "Staff" },
  },
  { timestamps: true }
);

export default mongoose.model("Sale", saleSchema);
