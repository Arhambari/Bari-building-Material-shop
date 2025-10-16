import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const products = [
    { name: "CEMENT", categoryId: "cement", img: "/images/cement.jpeg" },
    { name: "BRICKS", categoryId: "bricks-tiles", img: "/images/bricks.jpg" },
    { name: "PEBBLES", categoryId: "pebbles", img: "/images/pebbles.jpeg" },
    { name: "SAND", categoryId: "sand", img: "/images/sand.jpeg" },
    { name: "TILES", categoryId: "bricks-tiles", img: "/images/tiles1.jpg" },
    { name: "TILE BOND", categoryId: "tilebond", img: "/images/tilebonds.jpg" },
  ];

  const goToCategory = (categoryId) => {
    navigate(`/products#${categoryId}`); // Navigate to Products page with hash
  };

  return (
    <div className="home-container">
      <div className="bari-store">
        <div className="bari">
          <div>
            <h1>BARI BUILDING MATERIAL SHOP</h1>
            <h4>Quality Products for Every Construction Need</h4>
          </div>
        </div>
      </div>

      <div className="products">
        {products.map((p, i) => (
          <div
            key={i}
            className="product-card"
            onClick={() => goToCategory(p.categoryId)}
            style={{ cursor: "pointer" }}
          >
            <img src={p.img} alt={p.name} />
            <div className="product-info">
              <h4>{p.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
