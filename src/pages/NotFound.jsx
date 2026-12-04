import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="center-box">
      <h1 style={{ fontSize: "3.5rem", fontWeight: 800 }}>404</h1>
      <h2 style={{ marginBottom: "0.5rem" }}>Page Not Found</h2>
      <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">Return to Store</Link>
    </div>
  );
}