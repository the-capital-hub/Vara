
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  LogIn,
} from "lucide-react";

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="vara-navbar">
      <div className="vara-nav-container">

        {/* Logo */}
        <Link
          to="/"
          className="vara-brand"
          onClick={closeMenu}
          aria-label="VARA Home"
        >
          <img
            src="/images/vara-logo.png"
            alt="VARA Architecture Interiors Spatial Design"
            className="vara-logo"
          />
        </Link>

        {/* Navigation */}
        <nav
          id="vara-navigation"
          className={`vara-nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              to={link.href}
              key={link.name}
              end={link.href === "/"}
              className={({ isActive }) =>
                isActive ||
                (link.href === "/projects" &&
                  location.pathname.startsWith("/projects/"))
                  ? "active"
                  : ""
              }
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Login */}
          <Link
            to="/login"
            className="vara-mobile-login"
            onClick={closeMenu}
          >
            <LogIn size={17} />
            Login
          </Link>

          {/* Mobile CTA */}
          <Link
            to="/discuss-project"
            className="vara-mobile-cta"
            onClick={closeMenu}
          >
            Discuss Your Project
            <ArrowUpRight size={17} />
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="vara-nav-actions">

          <Link
            to="/login"
            className="vara-login-btn"
            onClick={closeMenu}
          >
            <LogIn size={16} />
            Login
          </Link>

          <Link
            to="/discuss-project"
            className="vara-nav-cta"
            onClick={closeMenu}
          >
            Discuss Your Project
            <ArrowUpRight size={17} />
          </Link>

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="vara-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="vara-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
