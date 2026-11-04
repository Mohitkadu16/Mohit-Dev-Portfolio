import React, { useState, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  FaEnvelope,
  FaCopy,
  FaCheck,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [state, handleSubmit] = useForm("xyzpzrkr");
  const [copied, setCopied] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (state.succeeded) {
      setShowNotification(true);
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  const copyEmail = () => {
    navigator.clipboard.writeText("mohitkadu13@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="contact-editorial-section" id="contact">
      <div className="section-header">
        <span className="section-tag">
          <FaEnvelope /> Get In Touch
        </span>
        <h2 className="section-title">Let's Build Something Meaningful.</h2>
        <p className="section-subtitle">
          Whether you have an ambitious product idea, an engineering role, or just want to explore technology together.
        </p>
      </div>

      {showNotification && (
        <div className="contact-toast success">
          <span className="toast-glyph">✓</span>
          <div>
            <h4>Message Sent Successfully!</h4>
            <p>Thank you for reaching out. I'll get back to you soon.</p>
          </div>
        </div>
      )}

      {state.errors && state.errors.length > 0 && (
        <div className="contact-toast error">
          <span className="toast-glyph">✕</span>
          <div>
            <h4>Unable to send message</h4>
            <p>Please check the fields or email me directly at mohitkadu13@gmail.com.</p>
          </div>
        </div>
      )}

      <div className="contact-liquid-card">
        {/* Left Column: Direct Info */}
        <div className="contact-direct-column">
          <div className="direct-header">
            <h3>Start a conversation</h3>
            <p>
              Open to full-stack engineering roles, technical advisory, startup collaboration, and creative technology experiments.
            </p>
          </div>

          {/* Quick Copy Email Pill */}
          <div
            className="email-copy-dock"
            onClick={copyEmail}
            role="button"
            tabIndex={0}
            aria-label="Click to copy email address"
          >
            <div className="dock-left-content">
              <FaEnvelope className="dock-mail-icon" />
              <span className="dock-mail-address">mohitkadu13@gmail.com</span>
            </div>
            <button className="dock-copy-btn" type="button" aria-label="Copy email">
              {copied ? (
                <>
                  <FaCheck className="copied-check" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FaCopy />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Location & Response Badge */}
          <div className="response-time-pill">
            <span className="response-indicator-dot"></span>
            <span>Based in Mumbai, India · Typically replies within 24 hours</span>
          </div>

          {/* Social Links */}
          <div className="contact-social-section">
            <span className="social-subheading">Connect across networks:</span>
            <div className="social-pill-group">
              <a
                href="https://github.com/Mohitkadu16"
                target="_blank"
                rel="noopener noreferrer"
                className="social-glass-pill"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/mohit-kadu-856410243/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-glass-pill"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="https://www.instagram.com/loyalmanuka"
                target="_blank"
                rel="noopener noreferrer"
                className="social-glass-pill"
              >
                <FaInstagram /> Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="contact-form-column">
          <form className="liquid-contact-form" onSubmit={handleSubmit}>
            <div className="form-double-row">
              <div className="input-field-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Smith"
                  required
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>

              <div className="input-field-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="alex@example.com"
                  required
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>
            </div>

            <div className="input-field-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Project inquiry / Opportunity / Hello"
                required
              />
              <ValidationError prefix="Subject" field="subject" errors={state.errors} />
            </div>

            <div className="input-field-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project, idea, or questions..."
                rows="4"
                required
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>

            <button
              type="submit"
              className="btn-primary form-submit-btn"
              disabled={state.submitting}
            >
              {state.submitting ? (
                "Sending message..."
              ) : (
                <>
                  <span>Send Message</span>
                  <FaPaperPlane className="plane-icon" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
