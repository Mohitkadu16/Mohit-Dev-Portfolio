import React from "react";
import { FaBriefcase, FaExternalLinkAlt } from "react-icons/fa";
import "./Experience.css";

const workHistory = [
  {
    role: "Co-Founder & Web Developer",
    company: "StudKits",
    url: "https://studkits.vercel.app/",
    period: "2024 — Present",
    type: "EdTech Startup",
    bullets: [
      "Co-founded and engineered the StudKits educational platform providing IoT, robotics, and electronics project kits & learning resources for engineering students.",
      "Architected responsive, mobile-first interfaces and resource-sharing features to foster peer collaboration and hands-on project discovery.",
      "Spearheaded product development and technical workflows, delivering 15+ student hardware/software project kits within the first 6 months.",
    ],
  },
  {
    role: "Engineering Intern",
    company: "Technovision India Pvt Ltd",
    url: "https://technovisionindia.in/",
    period: "2023",
    type: "Internship",
    bullets: [
      "Supported senior engineers with electronic hardware testing, benchmark validation, and technical documentation.",
      "Assisted in integrating microcontroller modules and troubleshooting real-world industrial systems.",
      "Gained hands-on experience with industry-standard instrumentation, circuit debugging, and collaborative engineering workflows.",
    ],
  },
];

const Experience = () => (
  <section className="experience-editorial-section" id="experience">
    <div className="section-header">
      <span className="section-tag">
        <FaBriefcase /> Professional Journey
      </span>
      <h2 className="section-title">Work Experience</h2>
      <p className="section-subtitle">
        Hands-on experience co-founding an EdTech venture, architecting software, and testing hardware systems.
      </p>
    </div>

    <div className="experience-timeline-container">
      {workHistory.map((item, idx) => (
        <article className="experience-glass-card" key={idx}>
          <div className="exp-card-header">
            <div>
              <div className="exp-badge-row">
                <span className="exp-period-pill">{item.period}</span>
                <span className="exp-type-pill">{item.type}</span>
              </div>
              <h3 className="exp-role-heading">{item.role}</h3>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="exp-company-link"
              >
                {item.company} <FaExternalLinkAlt className="external-tiny-glyph" />
              </a>
            </div>
          </div>

          <ul className="exp-bullet-points">
            {item.bullets.map((bullet, bIdx) => (
              <li key={bIdx}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
