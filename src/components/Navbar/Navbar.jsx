
import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="vara-navbar">
      <div className="vara-nav-container">

        {/* Logo */}
        <a href="/" className="vara-brand" onClick={closeMenu}>
          <img
            src="/images/vara-logo.png"
            alt="VARA Architecture Interiors Spatial Design"
            className="vara-logo"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className={`vara-nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link, index) => (
            <a
              href={link.href}
              key={index}
              className={index === 0 ? "active" : ""}
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="https://wa.me/919585051952"
            className="vara-mobile-cta"
            target="_blank"
            rel="noreferrer"
          >
            Discuss Your Project
            <ArrowUpRight size={17} />
          </a>
        </nav>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/919585051952"
          className="vara-nav-cta"
          target="_blank"
          rel="noreferrer"
        >
          <span>Discuss Your Project</span>
          <ArrowUpRight size={19} />
        </a>

        {/* Mobile Toggle */}
        <button
          className="vara-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
