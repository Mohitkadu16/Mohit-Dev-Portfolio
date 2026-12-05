import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaArrowRight } from "react-icons/fa";
import "./Header.css";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Open Source", href: "#open-source" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      // Detect active section
      const sections = ["hero", "about", "projects", "skills", "experience", "education", "open-source", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e, target) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <header className={`liquid-header ${scrolled ? "scrolled" : ""}`}>
      <nav className="liquid-nav-dock">
        {/* Brand / Identity */}
        <a
          href="#hero"
          className="liquid-brand"
          onClick={(e) => handleSmoothScroll(e, "#hero")}
          title="Mohit Kadu (LoyalManuka)"
        >
          <img
            src="/Images/github-pfp.webp"
            alt="Mohit Kadu"
            className="brand-avatar-img"
          />
          <div className="brand-text-col">
            <span className="brand-title">Mohit Kadu</span>
            <span className="brand-alias">LoyalManuka</span>
          </div>
          <span className="status-indicator-dot" title="Available for opportunities"></span>
        </a>

        {/* Desktop Links */}
        <ul className="liquid-nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={activeSection === link.href.replace("#", "") ? "active" : ""}
                onClick={(e) => handleSmoothScroll(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="liquid-actions">
          <a
            href="#contact"
            className="liquid-cta-btn"
            onClick={(e) => handleSmoothScroll(e, "#contact")}
          >
            <span>Let's Talk</span>
            <FaArrowRight className="cta-arrow-icon" />
          </a>

          <button
            className="liquid-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`liquid-mobile-drawer ${menuOpen ? "open" : ""}`}>
        <ul className="mobile-drawer-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
