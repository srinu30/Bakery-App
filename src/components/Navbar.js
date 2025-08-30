import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">🍞 Bakery</h1>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
