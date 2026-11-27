import React from 'react';
import { PROFILE } from '../data/profile';
import ParticleTextHeadline from './ParticleTextHeadline';

export default function Contact({ onResumeClick }) {
  const hasLinkedIn = Boolean(PROFILE.linkedin && PROFILE.linkedin.trim());
  const hasGitHub = Boolean(PROFILE.github && PROFILE.github.trim());

  return (
    <section id="contact" className="contact-section" data-story-chapter="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal-block">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Contact · 05
            </span>
            <ParticleTextHeadline />
            <p
              style={{
                maxWidth: '52ch',
                color: 'var(--ink-secondary)',
                fontSize: '1.05rem',
                margin: '0 0 2rem',
              }}
            >
              Open to Data Science, Machine Learning, and Generative AI roles,
              applied research collaborations, and product engineering
              conversations.
            </p>
            <div className="hero-cta-group">
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                EMAIL AVISHEK
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={onResumeClick}
              >
                VIEW RESUME
              </button>
            </div>
          </div>

          <div className="contact-card reveal-block">
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <a href={`mailto:${PROFILE.email}`} className="contact-value">
                {PROFILE.email}
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">LinkedIn</span>
              {hasLinkedIn ? (
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {PROFILE.linkedin} ↗
                </a>
              ) : (
                <span className="contact-placeholder-note">
                  LinkedIn URL placeholder — add yours in src/data/profile.js
                </span>
              )}
            </div>

            <div className="contact-item">
              <span className="contact-label">GitHub</span>
              {hasGitHub ? (
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {PROFILE.github} ↗
                </a>
              ) : (
                <span className="contact-placeholder-note">
                  GitHub URL placeholder — add yours in src/data/profile.js
                </span>
              )}
            </div>

            <div className="contact-item">
              <span className="contact-label">Resume</span>
              <button
                type="button"
                onClick={onResumeClick}
                className="contact-value"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                }}
              >
                Open / Download Resume PDF →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
