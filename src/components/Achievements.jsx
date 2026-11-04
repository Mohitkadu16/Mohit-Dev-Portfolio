import React from "react";
import { FaTrophy, FaRocket, FaRobot, FaCamera } from "react-icons/fa";
import "./Achievements.css";

const verifiedMilestones = [
  {
    icon: FaRocket,
    category: "Startup Delivery",
    title: "Delivered 15+ Projects in 6 Months via StudKits",
    desc: "Spearheaded the technical roadmap and end-to-end delivery of 15+ student-focused hardware and software projects within 6 months at StudKits, enabling hands-on engineering education at speed.",
    tags: ["Startup Execution", "Product Delivery", "StudKits"],
  },
  {
    icon: FaTrophy,
    category: "Platform Engineering",
    title: "Co-Founded & Architected StudKits Platform",
    desc: "Architected and built the full-stack StudKits web platform with responsive layouts and peer-collaboration resources, actively serving engineering students across Mumbai.",
    tags: ["EdTech", "Full-Stack", "Web Architecture"],
  },
  {
    icon: FaRobot,
    category: "Intelligent Systems",
    title: "Built AURA: Personal AI Assistant Prototype",
    desc: "Engineered a working multi-agent AI assistant prototype combining conversational React UI, FastAPI backend, local model inference with Ollama, and contextual memory architectures.",
    tags: ["Agentic AI", "FastAPI", "React", "AI Prototype"],
  },
  {
    icon: FaCamera,
    category: "Creative Recognition",
    title: "WallMag Recognition — 'SOBO to NOBO' Photography",
    desc: "Received recognition from WallMag for the curated 'SOBO to NOBO' Mumbai street photography collection, alongside launching the LoyalManuka visual storytelling web platform.",
    tags: ["WallMag Recognized", "Street Photography", "Visual Storytelling"],
  },
];

const Achievements = () => (
  <section className="achievements-editorial-section" id="achievements">
    <div className="section-header">
      <span className="section-tag">
        <FaTrophy /> Verified Milestones
      </span>
      <h2 className="section-title">Achievements</h2>
      <p className="section-subtitle">
        Tangible impact delivered across technical ventures, artificial intelligence prototypes, and creative recognition.
      </p>
    </div>

    <div className="achievements-liquid-grid">
      {verifiedMilestones.map((item, idx) => {
        const Icon = item.icon;
        return (
          <article className="achievement-glass-card" key={idx}>
            <div className="achievement-top-strip">
              <div className="achievement-icon-circle">
                <Icon />
              </div>
              <span className="achievement-meta-label">{item.category}</span>
            </div>

            <h3 className="achievement-title-text">{item.title}</h3>
            <p className="achievement-narrative-text">{item.desc}</p>

            <div className="achievement-pills-row">
              {item.tags.map((tag, tIdx) => (
                <span className="achievement-glass-pill" key={tIdx}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default Achievements;
