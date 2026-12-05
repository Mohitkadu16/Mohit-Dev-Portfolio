import React from "react";
import {
  FaCodeBranch,
  FaGithub,
  FaFileAlt,
  FaGlobe,
  FaHeadphones,
  FaCheckCircle,
  FaExternalLinkAlt,
} from "react-icons/fa";
import "./OpenSource.css";

const featuredContribution = {
  project: "Mornye",
  role: "Open-Source Contributor",
  release: "v5.5.0",
  description:
    "Contributed to Android headset media controls in Mornye, enabling users to double-press their headset button to skip to the next track and triple-press to return to the previous track.",
  recognition:
    "Publicly credited in the Mornye v5.5.0 release notes, in-app changelog, official website changelog and contributor list.",
  logoOrScreenshot: "/projects/mornye-logo.svg",
  links: {
    contributionUrl: "https://github.com/mornyeapp/Mornye/pull/960",
    repositoryUrl: "https://github.com/mornyeapp/Mornye",
    releaseNotesUrl: "https://github.com/mornyeapp/Mornye/releases/tag/v5.5.0",
    websiteUrl: "https://mornye.com/",
  },
};

const OpenSource = () => {
  const { project, role, release, description, recognition, logoOrScreenshot, links } =
    featuredContribution;

  const actionLinks = [
    {
      label: "GitHub Contribution",
      url: links.contributionUrl,
      icon: FaCodeBranch,
      variant: "primary",
      placeholderTitle: "Placeholder: Add verified GitHub PR/commit URL",
    },
    {
      label: "Repository",
      url: links.repositoryUrl,
      icon: FaGithub,
      variant: "secondary",
      placeholderTitle: "Placeholder: Add verified Mornye repository URL",
    },
    {
      label: "Release Notes",
      url: links.releaseNotesUrl,
      icon: FaFileAlt,
      variant: "secondary",
      placeholderTitle: "Placeholder: Add verified v5.5.0 release notes URL",
    },
    {
      label: "Website",
      url: links.websiteUrl,
      icon: FaGlobe,
      variant: "secondary",
      placeholderTitle: "Placeholder: Add verified Mornye website URL",
    },
  ];

  return (
    <section className="opensource-editorial-section" id="open-source">
      <div className="section-header">
        <span className="section-tag">
          <FaCodeBranch /> Open Source
        </span>
        <h2 className="section-title">Open-Source Contributions</h2>
        <p className="section-subtitle">
          Building beyond my own projects through collaboration and open-source software.
        </p>
      </div>

      <article className="opensource-featured-card">
        {/* Left Visual: Mornye Logo / App Screenshot */}
        <div className="opensource-visual-panel">
          {logoOrScreenshot ? (
            <img
              src={logoOrScreenshot}
              alt={`${project} logo`}
              className="opensource-media-img"
              loading="lazy"
            />
          ) : (
            <div className="opensource-placeholder-media" aria-label={`${project} logo placeholder`}>
              <div className="opensource-emblem-ring">
                <FaHeadphones className="opensource-emblem-icon" />
              </div>
              <span className="opensource-emblem-name">{project}</span>
              <span className="opensource-emblem-hint">Logo / Screenshot Placeholder</span>
            </div>
          )}

          <span className="opensource-release-floating-badge">{release}</span>
        </div>

        {/* Right Content */}
        <div className="opensource-card-body">
          <div className="opensource-meta-row">
            <span className="opensource-role-pill">{role}</span>
            <span className="opensource-version-pill">Release {release}</span>
          </div>

          <h3 className="opensource-project-title">{project}</h3>
          <p className="opensource-description">{description}</p>

          <div className="opensource-recognition-box">
            <FaCheckCircle className="recognition-check-icon" />
            <p className="opensource-recognition-text">
              <strong>Recognition:</strong> {recognition}
            </p>
          </div>

          <div className="opensource-actions-row">
            {actionLinks.map((item) => {
              const Icon = item.icon;
              const hasUrl = Boolean(item.url);

              return (
                <a
                  key={item.label}
                  href={hasUrl ? item.url : "#open-source"}
                  target={hasUrl ? "_blank" : undefined}
                  rel={hasUrl ? "noopener noreferrer" : undefined}
                  onClick={hasUrl ? undefined : (e) => e.preventDefault()}
                  aria-disabled={!hasUrl}
                  title={hasUrl ? item.label : item.placeholderTitle}
                  className={`opensource-action-btn ${item.variant}`}
                >
                  <Icon className="opensource-btn-icon" />
                  <span>{item.label}</span>
                  {hasUrl && <FaExternalLinkAlt className="opensource-external-glyph" />}
                </a>
              );
            })}
          </div>
        </div>
      </article>
    </section>
  );
};

export default OpenSource;
