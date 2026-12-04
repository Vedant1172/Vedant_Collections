import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductListing() {
  const { addToCart } = useCart();
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(3500);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered = products.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchPrice;
  });

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">Complete Catalog</h2>
        <span style={{ color: "#64748b", fontSize: "0.88rem" }}>
          {filtered.length} Styles Available
        </span>
      </div>

      <div className="filter-wrapper">
        <div className="filter-field">
          <span>Category:</span>
          <select
            className="filter-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <span>Max Price: ₹{maxPrice.toLocaleString("en-IN")}</span>
          <input
            type="range"
            min="800"
            max="3500"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="filter-range"
          />
        </div>
      </div>

      <div className="catalog-grid">
        {filtered.map((item) => (
          <div key={item.id} className="item-card">
            <div className="card-media">
              <img src={item.image} alt={item.name} loading="lazy" />
            </div>
            <div className="card-content">
              <span className="card-meta">{item.category}</span>
              <h3 className="card-title">{item.name}</h3>
              <p className="card-price">₹{item.price.toLocaleString("en-IN")}</p>
              <div className="card-action-bar">
                <Link to={`/products/${item.id}`} className="btn btn-secondary">
                  Details
                </Link>
                <button onClick={() => addToCart(item)} className="btn btn-primary">
                  + Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}