import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="customer-navbar">

      {/* Logo */}
      <div className="customer-navbar-logo">
        Spana's<span>Kitchen</span>
      </div>

      {/* Desktop Links */}
      <ul className="customer-navbar-links-desktop">
        <li><a href="#home">Home</a></li>
        <li><a href="#sweets">Sweets</a></li>
        <li><a href="#hot">Hot</a></li>
        <li><a href="#telangana-specials">Telangana Specials</a></li>
        <li><a href="#pickels">Pickels</a></li>
        <li><a href="#homechef">Homechef</a></li>
      </ul>

      {/* Hamburger Icon (Mobile) */}
      <div className="customer-menu-icon" onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile Sidebar */}
      <div className={`customer-sidebar ${isOpen ? "open" : ""}`}>
        <ul>
          <li><a href="#home" onClick={toggleMenu}>Home</a></li>
          <li><a href="#sweets" onClick={toggleMenu}>Sweets</a></li>
          <li><a href="#hot" onClick={toggleMenu}>Hot</a></li>
          <li><a href="#telangana-specials" onClick={toggleMenu}>Telangana Specials</a></li>
          <li><a href="#pickels" onClick={toggleMenu}>Pickels</a></li>
          <li><a href="#homechef" onClick={toggleMenu}>Homechef</a></li>
        </ul>
      </div>

      {/* Overlay Behind Sidebar */}
      {isOpen && <div className="customer-overlay" onClick={toggleMenu}></div>}
    </nav>
  );
};

export default Navbar;
