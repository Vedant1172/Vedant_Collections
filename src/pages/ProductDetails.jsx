import React from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="status-dialog">
        <h2>Piece Not Found</h2>
        <p style={{ color: "#94a3b8", margin: "1rem 0 2rem" }}>
          The item you are attempting to locate is unavailable or archived.
        </p>
        <Link to="/products" className="btn btn-primary">
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="details-wrapper">
      <div className="details-gallery">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="details-panel">
        <span className="detail-badge">{product.category}</span>
        <h1>{product.name}</h1>
        <div className="detail-price-tag">
          ₹{product.price.toLocaleString("en-IN")}
        </div>
        <p className="detail-description">{product.description}</p>
        <button
          onClick={() => addToCart(product)}
          className="btn btn-primary"
          style={{ padding: "1rem 2.5rem", alignSelf: "flex-start" }}
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}