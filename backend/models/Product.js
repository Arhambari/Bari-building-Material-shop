import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  category: String,
  types: [
    {
      name: String,
      price: Number
    }
  ]
});

const Product = mongoose.model("Product", productSchema);
export default Product;
