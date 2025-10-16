import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  employeeName: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  remarks: {
    type: String,
  },
});

const Loan = mongoose.model("Loan", loanSchema);
export default Loan;
