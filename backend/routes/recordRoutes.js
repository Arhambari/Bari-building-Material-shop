import express from "express";
import Record from "../models/recordModel.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const records = await Record.find().sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { customerName, location, phone, employeeName, products } = req.body;
    const newRecord = new Record({ customerName, location, phone, employeeName, products });
    const savedRecord = await newRecord.save();
    res.status(201).json(savedRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    await record.remove();
    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
