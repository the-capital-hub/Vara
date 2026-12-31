
import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import "./Footer.css";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Our Presence", path: "/#presence" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    "Residential Architecture",
    "Interior Design",
    "Spatial Planning",
    "Commercial Space Concepts",
    "3D Design Visualisation",
  ];

  const socialLinks = [
    { icon: <FaInstagram />, label: "Instagram", url: null },
    { icon: <FaFacebookF />, label: "Facebook", url: null },
    { icon: <FaLinkedinIn />, label: "LinkedIn", url: null },
    { icon: <FaPinterestP />, label: "Pinterest", url: null },
  ];

  return (
    <footer className="vara-footer" id="footer">
      <div className="vara-footer-main">

        {/* Architectural Background */}
        <div className="vara-footer-architecture"></div>

        <div className="vara-footer-container">

          {/* Brand Column */}
          <div className="vara-footer-brand">
            <Link to="/" className="vara-footer-logo-link">
              <img
                src="/images/vara-logo.png"
                alt="VARA Architecture and Interiors"
                className="vara-footer-logo"
              />
            </Link>

            <p className="vara-footer-brand-type">
              ARCHITECTURE <span>/</span> INTERIORS <span>/</span> SPATIAL DESIGN
            </p>

            <div className="vara-footer-small-line"></div>

            <p className="vara-footer-description">
              A design studio focused on creating meaningful architecture,
              refined interiors and thoughtful spatial experiences.
            </p>

            <div className="vara-footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url || undefined}
                  className={`vara-footer-social ${
                    social.url ? "" : "is-unavailable"
                  }`}
                  aria-label={social.label}
                  onClick={(event) => {
                    if (!social.url) event.preventDefault();
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="vara-footer-column">
            <h3 className="vara-footer-title">QUICK LINKS</h3>
            <div className="vara-footer-title-line"></div>

            <ul className="vara-footer-list">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path}>
                    {item.name}
                    <FiArrowUpRight className="vara-footer-link-icon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="vara-footer-column">
            <h3 className="vara-footer-title">OUR SERVICES</h3>
            <div className="vara-footer-title-line"></div>

            <ul className="vara-footer-list">
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services">
                    {service}
                    <FiArrowUpRight className="vara-footer-link-icon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="vara-footer-column vara-footer-contact">
            <h3 className="vara-footer-title">GET IN TOUCH</h3>
            <div className="vara-footer-title-line"></div>

            <div className="vara-footer-contact-list">

              <a href="tel:+919585051952" className="vara-footer-contact-item">
                <FiPhone />
                <span>+91 95850 51952</span>
              </a>

              <a
                href="mailto:Varaarchitects1@gmail.com"
                className="vara-footer-contact-item"
              >
                <FiMail />
                <span>Varaarchitects1@gmail.com</span>
              </a>

              <div className="vara-footer-contact-item">
                <FiMapPin />
                <span>Bangalore, India</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="vara-footer-bottom">
        <div className="vara-footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} VARA. All Rights Reserved.
          </p>

          <div className="vara-footer-bottom-right">
            <span>Architecture / Interiors / Spatial Design</span>

            <a href="#top" className="vara-footer-back-top">
              Back to Top <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
