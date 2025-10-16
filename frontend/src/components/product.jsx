import React, { useEffect, useState } from "react";
import { getProducts } from "../api/api";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - Rs. {p.price} - Quantity: {p.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Product;
