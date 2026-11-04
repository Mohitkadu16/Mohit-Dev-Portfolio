import React from "react";
import { FaCameraRetro, FaHeadphones, FaPalette, FaInstagram, FaExternalLinkAlt } from "react-icons/fa";
import "./Beyond.css";

const creativePillars = [
  {
    icon: FaCameraRetro,
    title: "Mobile & Street Photography",
    desc: "Capturing the raw energy, vintage architectural geometry, and cinematic light of Mumbai. Known for the curated 'SOBO to NOBO' street photo series.",
    tool: "Shot on Mobile · Edited in Lightroom",
  },
  {
    icon: FaPalette,
    title: "Color Grading & Visual Aesthetics",
    desc: "Exploring deep shadows, cinematic tones, and moody aesthetics through custom color profiles and DaVinci Resolve grading.",
    tool: "Adobe Lightroom · DaVinci Resolve",
  },
  {
    icon: FaHeadphones,
    title: "Music & Audio Technology",
    desc: "An enduring fascination with sound design, acoustics, and audio technology that complements visual storytelling and creative coding.",
    tool: "Acoustics & Audio Tech",
  },
];

const Beyond = () => {
  return (
    <section className="beyond-editorial-section" id="beyond">
      <div className="section-header">
        <span className="section-tag">
          <FaCameraRetro /> Creative Persona
        </span>
        <h2 className="section-title">Beyond the Screen.</h2>
        <p className="section-subtitle">
          Where technology intersects with art. Visual storytelling, cinematic street photography, and analog curiosity.
        </p>
      </div>

      <div className="beyond-liquid-layout">
        {/* Visual Showcase Card */}
        <div className="beyond-photo-glass-card">
          <div className="photo-preview-wrapper">
            <img
              src="/projects/loyalmanuka.webp"
              alt="LoyalManuka Photography Collection"
              className="photo-preview-img"
              loading="lazy"
            />
            <div className="photo-preview-gradient"></div>
            <div className="photo-badge-overlay">
              <span className="badge-sobo">SOBO to NOBO</span>
              <span className="badge-brand">LoyalManuka</span>
            </div>
          </div>

          <div className="beyond-photo-content">
            <h3>Visual Storytelling by LoyalManuka</h3>
            <p>
              Photography is how I observe the world beyond source code. Exploring Mumbai's historic heritage, neon alleyways, and quiet urban rhythms through an editorial, cinematic perspective.
            </p>
            <a
              href="https://www.instagram.com/loyalmanuka/"
              target="_blank"
              rel="noopener noreferrer"
              className="beyond-instagram-btn"
            >
              <FaInstagram />
              <span>Explore @loyalmanuka on Instagram</span>
              <FaExternalLinkAlt className="external-tiny" />
            </a>
          </div>
        </div>

        {/* 3 Creative Cards Grid */}
        <div className="beyond-cards-grid">
          {creativePillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div className="creative-glass-card" key={idx}>
                <div className="creative-icon-bubble">
                  <Icon />
                </div>
                <h4 className="creative-card-title">{item.title}</h4>
                <p className="creative-card-desc">{item.desc}</p>
                <span className="creative-tool-tag">{item.tool}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Beyond;

