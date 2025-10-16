import React, { useState, useEffect } from "react";
import "../styles/Loan.css"; 

function Loan() {
  const [loans, setLoans] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const savedLoans = JSON.parse(localStorage.getItem("loans")) || [];
    setLoans(savedLoans);
  }, []);

  const addLoan = () => {
    if (!name || !amount || !date) return alert("Fill all fields!");
    const newLoan = { name, amount, date };
    const updatedLoans = [...loans, newLoan];
    setLoans(updatedLoans);
    localStorage.setItem("loans", JSON.stringify(updatedLoans));
    setName(""); setAmount(""); setDate("");
  };

  const deleteLoan = (index) => {
    const updatedLoans = loans.filter((_, i) => i !== index);
    setLoans(updatedLoans);
    localStorage.setItem("loans", JSON.stringify(updatedLoans));
  };

  return (
    <div className="loan-container">
      <div className="loan-box">
        <h2>🏦 Employee Loan Record</h2>
        <div className="loan-form">
          <input 
            type="text" 
            placeholder="Employee Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          <input 
            type="number" 
            placeholder="Loan Amount" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
          />
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
          <button onClick={addLoan}>Add Loan</button>
        </div>

        <h3>📋 Loan List</h3>
        <table className="loan-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan, i) => (
              <tr key={i}>
                <td>{loan.name}</td>
                <td>Rs. {loan.amount}</td>
                <td>{loan.date}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteLoan(i)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Loan;
