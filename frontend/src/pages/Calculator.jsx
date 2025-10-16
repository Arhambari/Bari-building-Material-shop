import React, { useState } from "react";
import "../styles/Calculator.css";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleAdd = () => setResult(parseFloat(num1) + parseFloat(num2));
  const handleSubtract = () => setResult(parseFloat(num1) - parseFloat(num2));
  const handleMultiply = () => setResult(parseFloat(num1) * parseFloat(num2));
  const handleDivide = () => {
    if (parseFloat(num2) === 0) {
      setResult("Error: Division by zero");
    } else {
      setResult(parseFloat(num1) / parseFloat(num2));
    }
  };

  const handleReset = () => {
    setNum1(""); setNum2(""); setResult("");
  };

  return (
    <div className="calc-container">
      <div className="calc-box">
        <h1>🔢 Calculator</h1>
        <input 
          type="number" 
          placeholder="Number 1" 
          value={num1} 
          onChange={(e) => setNum1(e.target.value)} 
        />
        <input 
          type="number" 
          placeholder="Number 2" 
          value={num2} 
          onChange={(e) => setNum2(e.target.value)} 
        />

        <div className="button-group">
          <button onClick={handleAdd}>+</button>
          <button onClick={handleSubtract}>-</button>
          <button onClick={handleMultiply}>*</button>
          <button onClick={handleDivide}>/</button>
          <button onClick={handleReset}>Reset</button>
        </div>

        {result !== "" && <div className="result-box">Result: {result}</div>}
      </div>
    </div>
  );
}

export default Calculator;
