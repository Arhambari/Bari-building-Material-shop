import React, { useState } from "react";
import axios from "axios";
import "../styles/Billing.css"; 

function Billing() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [products, setProducts] = useState([{ name: "", quantity: 1, price: 0 }]);
  const [discount, setDiscount] = useState(0);
  const [rent, setRent] = useState(0);
  const [total, setTotal] = useState(0);
  const [employeeName, setEmployeeName] = useState("");

  const handleProductChange = (index, field, value) => {
    const newProducts = [...products];
    newProducts[index][field] = value;
    setProducts(newProducts);
    calculateTotal(newProducts, discount, rent);
  };

  const addProduct = () => {
    setProducts([...products, { name: "", quantity: 1, price: 0 }]);
  };

  const removeProduct = (index) => {
    const newProducts = products.filter((_, i) => i !== index);
    setProducts(newProducts);
    calculateTotal(newProducts, discount, rent);
  };

  const calculateTotal = (productsList, discountValue, rentValue) => {
    let sum = productsList.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    sum = sum - Number(discountValue) + Number(rentValue);
    setTotal(sum);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const billData = {
      customerName,
      customerPhone,
      products,
      discount,
      rent,
      total,
      employeeName,
    };
    try {
      await axios.post("http://localhost:5000/api/billing", billData);
      alert("Bill saved successfully!");
    
      setCustomerName("");
      setCustomerPhone("");
      setProducts([{ name: "", quantity: 1, price: 0 }]);
      setDiscount(0);
      setRent(0);
      setTotal(0);
      setEmployeeName("");
    } catch (err) {
      console.error(err);
      alert("Error saving bill");
    }
  };

  return (
    <div className="billing-container">
      <h2>Bari Building Material Shop</h2>
      <form onSubmit={handleSubmit} className="billing-form">
        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            required
          />
        </div>

        <div className="form-group">
          <label>Customer Phone</label>
          <input
            type="text"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="Enter customer phone"
            required
          />
        </div>

        <div className="form-group">
          <label>Employee Name</label>
          <input
            type="text"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            placeholder="Enter employee name"
            required
          />
        </div>

        <h3>Products</h3>
        {products.map((product, index) => (
          <div key={index} className="product-row">
            <input
              type="text"
              placeholder="Product Name"
              value={product.name}
              onChange={(e) =>
                handleProductChange(index, "name", e.target.value)
              }
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              value={product.quantity}
              onChange={(e) =>
                handleProductChange(index, "quantity", Number(e.target.value))
              }
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={product.price}
              onChange={(e) =>
                handleProductChange(index, "price", Number(e.target.value))
              }
              required
            />
            {products.length > 1 && (
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeProduct(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addProduct}>
          Add Product
        </button>

        <div className="form-group">
          <label>Discount (Rs.)</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => {
              setDiscount(Number(e.target.value));
              calculateTotal(products, e.target.value, rent);
            }}
            placeholder="Enter discount amount"
          />
        </div>

        <div className="form-group">
          <label>Rent (Rs.)</label>
          <input
            type="number"
            value={rent}
            onChange={(e) => {
              setRent(Number(e.target.value));
              calculateTotal(products, discount, e.target.value);
            }}
            placeholder="Enter rent amount"
          />
        </div>

        <h3>Total: Rs. {total}</h3>

        <button type="submit" className="submit-btn">
          Save & Print
        </button>
      </form>
    </div>
  );
}

export default Billing;
