import React, { useState } from "react";
import { FaTools, FaMicrochip, FaServer, FaBrain } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiGoogle,
  SiOllama,
  SiFirebase,
  SiSupabase,
  SiPostgresql,
  SiGithub,
  SiVercel,
  SiEspressif,
  SiArduino,
  SiRaspberrypi,
  SiFigma,
  SiCanva,
  SiAdobelightroom,
  SiDavinciresolve,
  SiGimp,
} from "react-icons/si";
import "./Skills.css";

const skillsArsenal = [
  // Programming Languages
  { name: "JavaScript", icon: SiJavascript, category: "Languages", color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, category: "Languages", color: "#3178c6" },
  { name: "Python", icon: SiPython, category: "Languages", color: "#3776ab" },
  { name: "C", icon: SiC, category: "Languages", color: "#a8b9cc" },
  { name: "C++", icon: SiCplusplus, category: "Languages", color: "#00599c" },

  // Frontend Development
  { name: "React", icon: SiReact, category: "Frontend", color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, category: "Frontend", color: "#ffffff" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend", color: "#38bdf8" },
  { name: "HTML5", icon: SiHtml5, category: "Frontend", color: "#e34f26" },
  { name: "CSS3", icon: SiCss3, category: "Frontend", color: "#1572b6" },
  { name: "Framer Motion", icon: SiFramer, category: "Frontend", color: "#f01e8a" },

  // Backend Development
  { name: "Node.js", icon: SiNodedotjs, category: "Backend", color: "#5fa04e" },
  { name: "Express.js", icon: SiExpress, category: "Backend", color: "#ffffff" },
  { name: "FastAPI", icon: SiFastapi, category: "Backend", color: "#009688" },
  { name: "REST APIs", icon: FaServer, category: "Backend", color: "#8b5cf6" },

  // AI & Agentic Systems
  { name: "Generative AI", icon: FaBrain, category: "AI & Agentic", color: "#a855f7" },
  { name: "LLM Integrations", icon: FaBrain, category: "AI & Agentic", color: "#c084fc" },
  { name: "Google ADK", icon: SiGoogle, category: "AI & Agentic", color: "#4285f4" },
  { name: "Agentic AI", icon: FaBrain, category: "AI & Agentic", color: "#38bdf8" },
  { name: "Ollama (Local LLMs)", icon: SiOllama, category: "AI & Agentic", color: "#ffffff" },
  { name: "Gemini API", icon: SiGoogle, category: "AI & Agentic", color: "#4285f4" },
  { name: "Prompt Engineering", icon: FaBrain, category: "AI & Agentic", color: "#ec4899" },
  { name: "AI App Dev", icon: FaBrain, category: "AI & Agentic", color: "#8b5cf6" },

  // Databases & Cloud
  { name: "Firebase & Firestore", icon: SiFirebase, category: "Cloud & DB", color: "#ffca28" },
  { name: "Supabase", icon: SiSupabase, category: "Cloud & DB", color: "#3ecf8e" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "Cloud & DB", color: "#4169e1" },
  { name: "GitHub", icon: SiGithub, category: "Cloud & DB", color: "#ffffff" },
  { name: "Vercel", icon: SiVercel, category: "Cloud & DB", color: "#ffffff" },

  // Electronics & IoT
  { name: "ESP32", icon: SiEspressif, category: "Electronics & IoT", color: "#e7352f" },
  { name: "ESP8266", icon: SiEspressif, category: "Electronics & IoT", color: "#e7352f" },
  { name: "Arduino", icon: SiArduino, category: "Electronics & IoT", color: "#00979d" },
  { name: "Raspberry Pi", icon: SiRaspberrypi, category: "Electronics & IoT", color: "#c51a4a" },
  { name: "Embedded Systems", icon: FaMicrochip, category: "Electronics & IoT", color: "#38bdf8" },
  { name: "Circuit & PCB Design", icon: FaMicrochip, category: "Electronics & IoT", color: "#8b5cf6" },
  { name: "Sensors & Automation", icon: FaMicrochip, category: "Electronics & IoT", color: "#34d399" },

  // Design & Creative Tools
  { name: "Figma", icon: SiFigma, category: "Creative Tools", color: "#f24e1e" },
  { name: "Canva", icon: SiCanva, category: "Creative Tools", color: "#00c4cc" },
  { name: "Adobe Lightroom", icon: SiAdobelightroom, category: "Creative Tools", color: "#31a8ff" },
  { name: "DaVinci Resolve", icon: SiDavinciresolve, category: "Creative Tools", color: "#ff5e5e" },
  { name: "GIMP", icon: SiGimp, category: "Creative Tools", color: "#5c5543" },
];

const categoryList = [
  "All",
  "Frontend",
  "Backend",
  "AI & Agentic",
  "Electronics & IoT",
  "Cloud & DB",
  "Creative Tools",
  "Languages",
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsArsenal
      : skillsArsenal.filter((s) => s.category === activeCategory);

  return (
    <section className="skills-editorial-section" id="skills">
      <div className="section-header">
        <span className="section-tag">
          <FaTools /> Technical Arsenal
        </span>
        <h2 className="section-title">Technical Expertise</h2>
        <p className="section-subtitle">
          Technologies, frameworks, microcontrollers, and creative tools I genuinely build and prototype with.
        </p>
      </div>

      {/* Category Pills */}
      <div className="skills-category-dock">
        {categoryList.map((cat) => (
          <button
            key={cat}
            className={`category-pill-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liquid Glass Compact Grid */}
      <div className="skills-liquid-grid">
        {filteredSkills.map((skill, idx) => {
          const Icon = skill.icon;
          return (
            <div
              className="skill-compact-card"
              key={idx}
              style={{ "--brand-accent": skill.color }}
            >
              <div className="skill-brand-icon">
                <Icon />
              </div>
              <span className="skill-name-label">{skill.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
