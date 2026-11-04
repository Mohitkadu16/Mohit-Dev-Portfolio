import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import "./Education.css";

const academicRecord = [
  {
    degree: "Bachelor of Engineering (B.E.) — Computer Science & Engineering",
    institution: "Ideal Institute Of Technology, Palghar, Maharashtra, India",
    period: "Pursuing",
    status: "Currently Pursuing",
    isPursuing: true,
    focus: "Advanced Algorithms, Data Structures, Operating Systems, Computer Architecture & Distributed Systems.",
    transitionNote: "Natural expansion from hardware circuits and embedded microcontrollers into high-level software architectures, distributed computing, and artificial intelligence.",
    tags: ["Computer Science", "Software Architecture", "Algorithms", "AI"],
  },
  {
    degree: "Diploma in Electronics & Telecommunication Engineering",
    institution: "Vidyalankar Polytechnic · Mumbai, India",
    period: "2022 — 2026",
    status: "Completed",
    isPursuing: false,
    focus: "Embedded Systems, Microprocessors, Communication Systems, Circuit Analysis & Digital Electronics.",
    transitionNote: "Cultivated a holistic, low-level understanding of hardware-software interaction, microcontroller logic, and signal processing.",
    tags: ["Electronics", "Telecommunication", "Embedded Systems", "Hardware Logic"],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "IES Raja Shivaji Vidyalay School · Mumbai, India",
    period: "2008 — 2022",
    status: "Completed",
    isPursuing: false,
    focus: "Foundations in Physics, Chemistry, Applied Mathematics & Computer Basics.",
    tags: ["Foundations", "Science", "Applied Mathematics"],
  },
];

const Education = () => (
  <section className="education-editorial-section" id="education">
    <div className="section-header">
      <span className="section-tag">
        <FaGraduationCap /> Academic Foundation
      </span>
      <h2 className="section-title">Education</h2>
      <p className="section-subtitle">
        A multidisciplinary academic trajectory bridging Electronics & Telecommunication into Computer Science.
      </p>
    </div>

    <div className="education-timeline-container">
      {academicRecord.map((edu, idx) => (
        <article className="education-glass-card" key={idx}>
          <div className="edu-meta-strip">
            <span className="edu-period-pill">{edu.period}</span>
            <span className={`edu-status-badge ${edu.isPursuing ? "pursuing" : "completed"}`}>
              {edu.isPursuing && <span className="pursuing-dot"></span>}
              {edu.status}
            </span>
          </div>

          <h3 className="edu-degree-title">{edu.degree}</h3>
          <div className="edu-institution-name">{edu.institution}</div>

          <p className="edu-focus-text">
            <strong>Key Focus:</strong> {edu.focus}
          </p>

          {edu.transitionNote && (
            <p className="edu-transition-callout">
              <strong>Trajectory:</strong> {edu.transitionNote}
            </p>
          )}

          <div className="edu-chips-row">
            {edu.tags.map((tag, tIdx) => (
              <span className="edu-tag-pill" key={tIdx}>
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Education;
