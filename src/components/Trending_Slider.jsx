import React from "react";
import { trendingProducts } from "../context/Data";

const TrendingSlider = () => {
  return (
    <div className="container text-center my-5">
      <h2>Trending Products</h2>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "20px",
          padding: "10px",
        }}
      >
        {trendingProducts?.map((product, index) => (
          <div key={index}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                height: "150px",
                width: "150px",
                objectFit: "cover",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingSlider;