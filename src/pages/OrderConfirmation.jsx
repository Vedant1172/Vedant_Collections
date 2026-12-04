import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function OrderConfirmation() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="status-dialog">
        <h2>No Active Order</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="status-dialog">
      <span className="status-badge">✓ Confirmed</span>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem" }}>
        ORDER RECEIVED
      </h2>
      <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>
        Order reference: <strong>{lastOrder.orderId}</strong>
      </p>

      <div className="receipt-card">
        <p><strong>Deliver To:</strong> {lastOrder.shipping.name}</p>
        <p>
          {lastOrder.shipping.address}, {lastOrder.shipping.city} - {lastOrder.shipping.pincode}
        </p>
        <p><strong>Method:</strong> {lastOrder.shipping.payment}</p>

        <hr style={{ margin: "1rem 0", borderColor: "var(--surface-border)" }} />

        {lastOrder.items.map((i) => (
          <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
            <span>{i.name} × {i.quantity}</span>
            <strong>₹{(i.price * i.quantity).toLocaleString("en-IN")}</strong>
          </div>
        ))}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", fontSize: "1.05rem", fontWeight: 700 }}>
          <span>Total Paid</span>
          <span>₹{lastOrder.total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <Link to="/products" className="btn btn-primary">
        Back to Store
      </Link>
    </div>
  );
}