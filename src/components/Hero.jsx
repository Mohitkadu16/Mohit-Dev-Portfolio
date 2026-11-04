import React, { useEffect, useRef, useState } from "react";
import { FaMapMarkerAlt, FaDownload, FaGithub, FaLinkedin, FaInstagram, FaArrowDown } from "react-icons/fa";
import "./Hero.css";

const roles = [
  "Full-Stack Developer",
  "AI Enthusiast",
  "Electronics & IoT Explorer",
  "Product Builder",
  "Mobile Photographer",
];

const TYPING_SPEED = 70;
const ERASING_SPEED = 45;
const DELAY_BETWEEN = 1500;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);
  const timeoutRef = useRef();

  useEffect(() => {
    let timeout;
    if (typing) {
      if (display.length < roles[current].length) {
        timeout = setTimeout(() => {
          setDisplay(roles[current].slice(0, display.length + 1));
        }, TYPING_SPEED);
      } else {
        timeout = setTimeout(() => setTyping(false), DELAY_BETWEEN);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => {
          setDisplay(display.slice(0, -1));
        }, ERASING_SPEED);
      } else {
        setTyping(true);
        setCurrent((prev) => (prev + 1) % roles.length);
      }
    }
    timeoutRef.current = timeout;
    return () => clearTimeout(timeout);
  }, [display, typing, current]);

  const stats = [
    { value: "5+", label: "Projects Completed" },
    { value: "Co-Founder", label: "StudKits EdTech" },
    { value: "2+ Yrs", label: "Hardware & Code Exp" },
  ];

  return (
    <section className="liquid-hero-section" id="hero">
      <div className="hero-editorial-container">
        {/* Availability Pill */}
        <div className="hero-status-pill">
          <span className="live-status-dot"></span>
          <span>Available for opportunities & collaborations</span>
        </div>

        {/* Liquid Glass Avatar */}
        <div className="hero-avatar-glass-card">
          <img
            src="/Images/pfp1.webp"
            alt="Mohit Kadu"
            className="hero-portrait"
          />
          <div className="avatar-glass-specular"></div>
        </div>

        {/* Main Heading */}
        <h1 className="hero-main-title">
          Hi, I'm <span className="hero-name-accent">Mohit Kadu.</span>
        </h1>

        {/* Supporting Headline */}
        <h2 className="hero-supporting-headline">
          Building across Code, AI & Hardware.
        </h2>

        {/* Animated Role Rotation */}
        <div className="hero-role-ticker">
          <span className="role-prefix">Focus: </span>
          <span className="role-current-text">{display}</span>
          <span className="ticker-cursor">|</span>
        </div>

        {/* Professional Description */}
        <p className="hero-editorial-bio">
          I'm a Full-Stack Developer and technology enthusiast from Mumbai, passionate about building useful digital products, exploring intelligent systems and connecting software with the physical world.
        </p>

        {/* Meta: Location */}
        <div className="hero-meta-strip">
          <span className="location-chip">
            <FaMapMarkerAlt className="meta-icon" /> Mumbai, Maharashtra, India
          </span>
        </div>

        {/* CTAs */}
        <div className="hero-action-buttons">
          <a href="#projects" className="btn-primary">
            <span>View My Work</span>
            <FaArrowDown className="btn-arrow-down" />
          </a>
          <a
            href="/Documents/Mohit Kadu ATS Resume.pdf"
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaDownload />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Minimal Social Dock */}
        <div className="hero-social-dock">
          <a
            href="https://github.com/Mohitkadu16"
            target="_blank"
            rel="noopener noreferrer"
            className="social-dock-btn"
            title="GitHub Profile"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/mohit-kadu-856410243/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-dock-btn"
            title="LinkedIn Profile"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/loyalmanuka"
            target="_blank"
            rel="noopener noreferrer"
            className="social-dock-btn"
            title="Instagram (@loyalmanuka)"
          >
            <FaInstagram />
          </a>
        </div>

        {/* Liquid Glass Metric Bar */}
        <div className="hero-metric-glass-bar">
          {stats.map((s, idx) => (
            <div className="metric-glass-item" key={idx}>
              <div className="metric-glass-val">{s.value}</div>
              <div className="metric-glass-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
