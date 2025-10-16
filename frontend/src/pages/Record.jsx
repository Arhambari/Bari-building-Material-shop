import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Record.css";

function Record() {
  const [customerName, setCustomerName] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [products, setProducts] = useState([{ name: "", quantity: 1 }]);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await axios.get("/api/records"); 
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching records:", err);
    }
  };

  const handleProductChange = (index, field, value) => {
    const updated = [...products];
    updated[index][field] = field === "quantity" ? Number(value) : value;
    setProducts(updated);
  };

  const addProduct = () => setProducts([...products, { name: "", quantity: 1 }]);

  const removeProduct = (index) => {
    if (products.length === 1) return; 
    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !location || !phone || !employeeName) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("/api/records", {
        customerName,
        location,
        phone,
        employeeName,
        products,
      });
      fetchRecords();
      setCustomerName("");
      setLocation("");
      setPhone("");
      setEmployeeName("");
      setProducts([{ name: "", quantity: 1 }]);
    } catch (err) {
      console.error("Error saving record:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/records/${id}`);
      fetchRecords();
    } catch (err) {
      console.error("Error deleting record:", err);
    }
  };

  return (
    <div className="record-container">
      <div className="record-box">
        <h1>📘 Customer Records</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Employee Name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            required
          />

          <h3>Products</h3>
          {products.map((p, index) => (
            <div key={index} className="product-row">
              <input
                type="text"
                placeholder="Product Name"
                value={p.name}
                onChange={(e) => handleProductChange(index, "name", e.target.value)}
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                min="1"
                value={p.quantity}
                onChange={(e) => handleProductChange(index, "quantity", e.target.value)}
                required
              />
              <button type="button" onClick={() => removeProduct(index)}>❌</button>
            </div>
          ))}
          <button type="button" onClick={addProduct}>➕ Add Product</button>
          <button type="submit">💾 Save Record</button>
        </form>

        <h2>All Records</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Location</th>
              <th>Phone</th>
              <th>Employee</th>
              <th>Products</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {records.length > 0 ? (
              records.map((r) => (
                <tr key={r._id}>
                  <td>{r.date ? new Date(r.date).toLocaleDateString() : new Date(parseInt(r._id.substring(0, 8), 16) * 1000).toLocaleDateString()}</td>
                  <td>{r.customerName}</td>
                  <td>{r.location}</td>
                  <td>{r.phone}</td>
                  <td>{r.employeeName}</td>
                  <td>{r.products.map(p => `${p.name} (${p.quantity})`).join(", ")}</td>
                  <td>
                    <button onClick={() => handleDelete(r._id)}>🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Record;
