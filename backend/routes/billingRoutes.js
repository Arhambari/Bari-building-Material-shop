import express from "express";
import Bill from "../models/Bill.js";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newBill = new Bill(req.body);
    await newBill.save();
    res.status(201).json(newBill);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save bill" });
  }
});

export default router;
