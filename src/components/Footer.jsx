import React from "react";
import { FaArrowUp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-liquid-dock">
      <div className="footer-editorial-inner">
        <div className="footer-brand-col">
          <p className="footer-copyright-line">
            Designed & Engineered by <strong>Mohit Kadu</strong> · <em>LoyalManuka</em> © {new Date().getFullYear()}
          </p>
          <span className="footer-micro-tag">Dark Liquid Glass × Minimal Editorial</span>
        </div>

        <div className="footer-actions-col">
          <div className="footer-icons-dock">
            <a
              href="https://github.com/Mohitkadu16"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mohit-kadu-856410243/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.instagram.com/loyalmanuka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <FaInstagram />
            </a>
          </div>

          <button
            className="footer-scroll-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Scroll to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
