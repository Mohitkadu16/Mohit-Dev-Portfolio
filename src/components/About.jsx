import React from "react";
import { FaCode, FaMicrochip, FaCameraRetro } from "react-icons/fa";
import "./About.css";

const aboutHighlights = [
  {
    icon: FaCode,
    title: "Software & Product Development",
    desc: "React, TypeScript, JavaScript, Python, backend APIs, databases and building complete, responsive web applications with clean architecture.",
    tags: ["React", "TypeScript", "Python", "FastAPI", "Next.js"],
  },
  {
    icon: FaMicrochip,
    title: "AI, Electronics & IoT",
    desc: "AI assistants, agentic workflows, LLMs, embedded systems, microcontrollers (ESP32/Arduino), sensors and connected physical devices.",
    tags: ["Agentic AI", "LLMs", "ESP32", "Arduino", "IoT"],
  },
  {
    icon: FaCameraRetro,
    title: "Creative Technology",
    desc: "Mobile photography, visual storytelling, Lightroom post-processing, DaVinci Resolve, graphic design and digital media experiences.",
    tags: ["Photography", "Lightroom", "Visual Storytelling", "UI/UX"],
  },
];

const About = () => {
  return (
    <section className="about-editorial-section" id="about">
      <div className="section-header">
        <span className="section-tag">About Me</span>
        <h2 className="section-title">More Than Just Code.</h2>
        <p className="section-subtitle">
          A multidisciplinary journey spanning hardware circuits, intelligent systems and creative visual storytelling.
        </p>
      </div>

      <div className="about-editorial-layout">
        {/* Narrative Liquid Glass Card */}
        <div className="about-narrative-glass-card">
          <div className="narrative-prose">
            <p>
              I'm Mohit, a developer and technology enthusiast from Mumbai. My journey started with <strong>Electronics and Telecommunication Engineering</strong>, where I developed an interest in circuits, embedded systems and understanding how technology works.
            </p>
            <p>
              Over time, that curiosity expanded into <strong>software engineering, full-stack development and artificial intelligence</strong>.
            </p>
            <p>
              I enjoy building applications, experimenting with AI agents, working with hardware and exploring ideas that connect different areas of technology.
            </p>
            <p>
              Alongside development, I have a creative side through <strong>mobile photography, visual storytelling and design</strong>.
            </p>
          </div>
        </div>

        {/* 3 Pillars of Identity */}
        <div className="about-pillars-grid">
          {aboutHighlights.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div className="pillar-glass-card" key={idx}>
                <div className="pillar-icon-box">
                  <Icon />
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
                <div className="pillar-tags-row">
                  {pillar.tags.map((tag, tIdx) => (
                    <span className="pillar-tag-chip" key={tIdx}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
