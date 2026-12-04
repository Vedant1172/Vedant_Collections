import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="status-dialog">
        <h2>Your Bag is Empty</h2>
        <p style={{ color: "#94a3b8", margin: "1rem 0 2rem" }}>
          Discover new releases and elevate your everyday style.
        </p>
        <Link to="/products" className="btn btn-primary">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">Shopping Bag</h2>
        <span style={{ color: "#64748b" }}>{totalItems} Items</span>
      </div>

      <div className="two-column-layout">
        <div className="panel-card">
          {cart.map((item) => (
            <div key={item.id} className="cart-item-row">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-meta-group">
                <h4 className="cart-meta-title">{item.name}</h4>
                <p className="cart-meta-unit">₹{item.price.toLocaleString("en-IN")}</p>
              </div>
              <div className="qty-counter">
                <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
              <div className="cart-item-total">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="btn-remove-icon"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="panel-card">
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1.25rem" }}>Order Summary</h3>
          <div className="summary-metric">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-metric">
            <span>Standard Shipping</span>
            <span style={{ color: "var(--success)" }}>COMPLIMENTARY</span>
          </div>
          <div className="summary-metric total">
            <span>Total</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block" style={{ marginTop: "1.5rem" }}>
            Proceed to Checkout →
          </Link>
        </div>
      </div>
    </div>
  );
}