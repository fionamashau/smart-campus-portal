import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      {/* Brand / Logo */}
      <div style={styles.brand}>Smart Campus</div>

      {/* Links */}
      <ul style={styles.navLinks}>
        <li>
          <NavLink to="/" style={getActiveStyle} end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/services" style={getActiveStyle}>
            Services
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" style={getActiveStyle}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/login" style={getActiveStyle}>
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

// Inline styles (you can move these to a CSS file if you prefer)
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#004aad",
    color: "white",
    fontWeight: "bold",
  },
  brand: {
    fontSize: "1.5rem",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  },
};

// Style for active vs inactive links
function getActiveStyle({ isActive }) {
  return {
    color: isActive ? "#ffd700" : "white",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  };
}
