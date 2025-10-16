import mongoose from "mongoose";

const billSchema = new mongoose.Schema({
  customerName: String,
  customerPhone: String,
  address: String,
  employeeName: String,
  products: [
    {
      product: String,
      category: String,
      quantity: Number,
      price: Number,
      total: Number,
    },
  ],
  discount: Number,
  rent: Number,
  finalTotal: Number,
}, { timestamps: true });

export default mongoose.model("Bill", billSchema);
