import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../styles/Products.css";

const Products = () => {
  const location = useLocation();

  const products = [
    {
      id: "cement",
      category: "🏗 Cement",
      items: [
        { name: "Maple Leaf Cement", price: 1250 },
        { name: "Bestway Cement", price: 1200 },
      ],
    },
    {
      id: "sand",
      category: "🏖 Sand",
      items: [
        { name: "Chenab Sand", price: 1800 },
        { name: "River Sand", price: 2000 },
      ],
    },
    {
      id: "bricks-tiles",
      category: "🧱 Bricks & Tiles",
      items: [
        { name: "A Level", price: 15000 },
        { name: "B Level", price: 13000 },
        { name: "C Level", price: 11000 },
      ],
    },
    {
      id: "pebbles",
      category: "🪨 Pebbles",
      items: [
        { name: "A Level", price: 8000 },
        { name: "B Level", price: 6000 },
        { name: "C Level", price: 5000 },
      ],
    },
    {
      id: "tilebond",
      category: "🧴 Tilebond",
      items: [
        { name: "Metro Bond", price: 900 },
        { name: "Master Lucky", price: 850 },
      ],
    },
  ];

  // Scroll to category if hash exists in URL
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <div className="products-page">
      <h1 className="page-heading">🏗 Bari Building Material Products</h1>

      {products.map((section, index) => (
        <div key={index} className="category" id={section.id}>
          <h2 className="category-title">{section.category}</h2>
          <ul className="product-list">
            {section.items.map((item, i) => (
              <li key={i} className="product-item">
                <span className="product-name">{item.name}</span>
                <span className="product-price">Rs. {item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Products;
