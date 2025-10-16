import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
});

const recordSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  location: { type: String, required: true },
  phone: { type: String, required: true },
  employeeName: { type: String, required: true },
  products: [productSchema],
  date: { type: Date, default: Date.now },
});

const Record = mongoose.model("Record", recordSchema);
export default Record;
