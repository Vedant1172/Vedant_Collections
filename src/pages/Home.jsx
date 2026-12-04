import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-pill">Limited Edition 2026</span>
          <h1 className="hero-title">ENGINEERED FOR THE STREETS.</h1>
          <p className="hero-subtitle">
            Subtle palettes, heavyweight custom loopback fabrics, and dropped shoulders.
          </p>
          <Link to="/products" className="btn btn-primary">
            Explore Collection →
          </Link>
        </div>
      </section>

      <div className="section-header">
        <h2 className="section-title">Featured Drops</h2>
        <Link to="/products" style={{ color: "#94a3b8", fontSize: "0.88rem", textDecoration: "none" }}>
          View All ({products.length})
        </Link>
      </div>

      <div className="catalog-grid">
        {featured.map((item) => (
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