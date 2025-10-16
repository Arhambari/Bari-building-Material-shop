import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

// ✅ Replace with your connection string
mongoose.connect("your MongoDB Atlas URL here")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

const products = [
  {
    category: "Cement",
    types: [
      { name: "Bestway Cement", price: 1200 },
      { name: "Maple Leaf Cement", price: 1180 }
    ]
  },
  {
    category: "Bricks",
    types: [
      { name: "A-Class Brick", price: 16 },
      { name: "B-Class Brick", price: 14 }
    ]
  },
  {
    category: "Sand",
    types: [
      { name: "River Sand", price: 2000 },
      { name: "Chenab Sand", price: 1800 }
    ]
  },
  {
    category: "Tiles",
    types: [
      { name: "Floor Tile", price: 250 },
      { name: "Wall Tile", price: 300 }
    ]
  },
  {
    category: "Tile Bond",
    types: [
      { name: "Master Bond", price: 850 },
      { name: "Bison Bond", price: 820 }
    ]
  },
  {
    category: "Pebbles",
    types: [
      { name: "White Pebbles", price: 400 },
      { name: "Black Pebbles", price: 450 }
    ]
  }
];

await Product.deleteMany({});
await Product.insertMany(products);
console.log("✅ Sample product data added successfully!");
mongoose.connection.close();
