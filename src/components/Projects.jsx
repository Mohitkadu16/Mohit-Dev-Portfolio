import React from "react";
import { FaExternalLinkAlt, FaGithub, FaLayerGroup, FaFlask } from "react-icons/fa";
import "./Projects.css";

const featuredProjects = [
  {
    title: "StudKits — EdTech Startup Platform",
    category: "EdTech · Startup · Full-Stack Development",
    role: "Co-Founder & Web Developer",
    desc: "An educational startup platform focused on electronics and IoT project kits, interactive learning resources, student project mentorship, and peer collaboration across Mumbai.",
    image: "/projects/studkits.webp",
    tags: ["React", "Next.js", "Firebase", "JavaScript", "TypeScript"],
    liveUrl: "https://studkits.vercel.app/",
    githubUrl: "https://github.com/Mohitkadu16/StudKits",
    statusBadge: "Live Startup",
  },
  {
    title: "AURA — Personal AI Assistant",
    category: "Artificial Intelligence · Agentic AI · Full-Stack",
    role: "Creator & Lead Developer",
    desc: "A multi-agent personal assistant engineered for intelligent workflows, developer assistance, and contextual memory. Features a React conversational interface with a FastAPI backend; working prototype currently running Ollama, with an active upgrade exploring Google ADK, Gemini, and Firebase AI Logic.",
    image: "/projects/aura ai.webp",
    tags: ["React", "TypeScript", "Python", "FastAPI", "Google ADK", "Gemini", "Firebase AI Logic", "Firestore"],
    statusBadge: "Prototype · In Active Upgrade",
    isPrototype: true,
  },
  {
    title: "LoyalManuka — Photography Portfolio",
    category: "Creative Technology · Photography · Visual Storytelling",
    role: "Photographer & UI Designer",
    desc: "A personal mobile photography and visual storytelling exhibition featuring Mumbai street photography, urban architecture, cinematic Lightroom editing, and the signature 'SOBO to NOBO' curated series.",
    image: "/projects/loyalmanuka.webp",
    tags: ["Mobile Photography", "React", "Lightroom", "Framer Motion", "Visual Storytelling"],
    liveUrl: "https://loyalmanuka.vercel.app/",
    instagramUrl: "https://www.instagram.com/loyalmanuka/",
    statusBadge: "Published Exhibition",
  },
  {
    title: "Basic Portfolio - First Portfolio",
    category: "Electronics · IoT · Coding · Creative",
    role: "First Portfolio",
    desc: "This is my first ever website/portfolio, built with basic HTML, CSS, and JavaScript. It showcases my skills and interests in electronics, IoT, coding, and creative technology.",
    image: "/projects/portfolio.webp",
    tags: ["ESP32", "IoT", "Creative", "Photography"],
    liveUrl: "https://mohitkadu.vercel.app/",
    statusBadge: "Published Portfolio",
  },
];

const Projects = () => {
  return (
    <section className="projects-editorial-section" id="projects">
      <div className="section-header">
        <span className="section-tag">
          <FaLayerGroup /> Curated Portfolio
        </span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Tangible systems across software, artificial intelligence, hardware prototyping, and creative visual media.
        </p>
      </div>

      <div className="projects-editorial-grid">
        {featuredProjects.map((project, idx) => (
          <article className="project-liquid-card" key={idx}>
            {/* Visual Thumbnail */}
            <div className="project-glass-thumbnail">
              <img
                src={project.image}
                alt={project.title}
                className="project-image-asset"
                loading="lazy"
              />
              <div className="thumbnail-gradient-curtain"></div>
              <span className={`project-status-tag ${project.isPrototype ? "prototype-pill" : ""}`}>
                {project.isPrototype && <FaFlask className="flask-icon" />}
                {project.statusBadge}
              </span>
            </div>

            {/* Editorial Body */}
            <div className="project-glass-body">
              <div className="project-meta-header">
                <span className="project-category-text">{project.category}</span>
                <span className="project-role-text">{project.role}</span>
              </div>

              <h3 className="project-heading">{project.title}</h3>
              <p className="project-narrative">{project.desc}</p>

              {/* Technology Tags */}
              <div className="project-chips-row">
                {project.tags.map((tag, tIdx) => (
                  <span className="tech-glass-chip" key={tIdx}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="project-links-footer">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-primary"
                  >
                    <span>View Project</span>
                    <FaExternalLinkAlt className="external-glyph" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-secondary"
                  >
                    <FaGithub />
                    <span>Source Code</span>
                  </a>
                )}
                {project.instagramUrl && (
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-secondary"
                  >
                    <span>Instagram @loyalmanuka</span>
                    <FaExternalLinkAlt className="external-glyph" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
