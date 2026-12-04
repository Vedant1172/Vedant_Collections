import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="header-nav">
      <div className="header-inner">
        <Link to="/" className="brand-logo">
          <span className="brand-dot"></span>
          VEDANT
        </Link>
        <nav className="nav-menu">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Catalog</NavLink>
          <NavLink to="/cart" className="cart-indicator">
            <span>Bag</span>
            <span className="cart-count">{totalItems}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}