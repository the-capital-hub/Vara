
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

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = menuOpen ? "hidden" : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header
      className={`vara-navbar ${scrolled ? "is-scrolled" : ""} ${
        menuOpen ? "menu-open" : ""
      }`}
    >
      <div className="vara-nav-container">

        {/* Brand */}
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
            <LogIn size={17} strokeWidth={1.7} />
            <span>Login</span>
          </Link>

          {/* Mobile CTA */}
          <Link
            to="/discuss-project"
            className="vara-mobile-cta"
            onClick={closeMenu}
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight size={18} />
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="vara-nav-actions">

          <Link
            to="/login"
            className="vara-login-btn"
            onClick={closeMenu}
          >
            <LogIn size={16} strokeWidth={1.7} />
            <span>Login</span>
          </Link>

          <Link
            to="/discuss-project"
            className="vara-nav-cta"
            onClick={closeMenu}
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight size={18} />
          </Link>

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="vara-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="vara-navigation"
        >
          {menuOpen ? (
            <X size={25} strokeWidth={1.5} />
          ) : (
            <Menu size={25} strokeWidth={1.5} />
          )}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
