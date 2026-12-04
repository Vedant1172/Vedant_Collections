import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, subtotal, placeOrder } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });

  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <div className="status-dialog">
        <h2>Your Bag is Empty</h2>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.city || !form.pincode) {
      setError("Please complete all shipping address fields.");
      return;
    }

    const orderData = {
      orderId: `VC-${Date.now().toString().slice(-6)}`,
      items: cart,
      total: subtotal,
      shipping: form,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    placeOrder(orderData);
    navigate("/order-confirmation");
  };

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">Shipping & Payment</h2>
      </div>

      <form onSubmit={handleCheckout} className="two-column-layout">
        <div className="panel-card">
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1.25rem" }}>Delivery Address</h3>
          {error && <div className="form-error-alert">{error}</div>}

          <div className="form-input-group">
            <label>Recipient Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Vedant Tamore"
            />
          </div>

          <div className="form-input-group">
            <label>Street Address</label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Flat / Apartment, Street area"
            />
          </div>

          <div className="input-split">
            <div className="form-input-group">
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Thane"
              />
            </div>
            <div className="form-input-group">
              <label>Postal Code</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="400601"
              />
            </div>
          </div>
        </div>

        <div className="panel-card">
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1.25rem" }}>Payment Method</h3>

          <label className="payment-tile">
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={form.payment === "COD"}
              onChange={handleChange}
            />
            Cash On Delivery (COD)
          </label>

          <label className="payment-tile">
            <input
              type="radio"
              name="payment"
              value="UPI / Cards"
              checked={form.payment === "UPI / Cards"}
              onChange={handleChange}
            />
            UPI / Net Banking / Cards
          </label>

          <div className="summary-metric total" style={{ marginTop: "1.5rem" }}>
            <span>Final Amount</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: "1.5rem" }}>
            Confirm & Place Order
          </button>
        </div>
      </form>
    </div>
  );
}