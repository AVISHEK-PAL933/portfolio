import React, { useState } from 'react';
import { EDUCATION, PROFILE } from '../data/profile';
import { assetUrl } from '../utils/assets';

export default function About({ scanPhase = 'idle' }) {
  const [imgError, setImgError] = useState(false);
  const isScanning = scanPhase === 'scanning' || scanPhase === 'memorizing';

  return (
    <section id="about" className="section-block" data-story-chapter="about">
      <div className="container">
        <div className="section-header-row reveal-block">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              About
            </span>
            <h2 className="section-title-serif">
              MATHEMATICS MEETS
              <br />
              APPLIED INTELLIGENCE.
            </h2>
          </div>
          <span className="section-index">02</span>
        </div>

        <div className="about-grid">
          <div className="reveal-block">
            <div className="portrait-frame">
              {!imgError ? (
                <img
                  src={assetUrl(PROFILE.portraitPath)}
                  alt={`${PROFILE.name} portrait`}
                  className="portrait-img"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="portrait-fallback" role="img" aria-label="Avishek Pal portrait placeholder">
                  <span className="portrait-fallback-mono">{PROFILE.monogram}</span>
                  <p style={{ margin: '0.75rem 0 0', fontSize: '0.85rem', color: '#6C665C' }}>
                    Place your portrait at <code>public/images/profile.jpg</code>
                  </p>
                </div>
              )}
            </div>
            <div className="portrait-caption">
              <span>{PROFILE.name}</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className={`about-content reveal-block ${isScanning ? 'is-being-scanned' : ''}`}>
            {isScanning && (
              <div className="scan-status-pill" aria-live="polite">
                <span className="scan-status-dot" />
                <span>
                  {scanPhase === 'scanning'
                    ? 'Scanning profile & credentials...'
                    : 'Memory indexed ✓'}
                </span>
              </div>
            )}
            <h3 className="about-name">{PROFILE.name}</h3>
            <p className="about-lead">{PROFILE.aboutDescription}</p>

            <div>
              <div className="education-heading">Education</div>
              <div className="education-list">
                {EDUCATION.map((item) => (
                  <article key={item.degree} className="education-card">
                    <div className="education-top">
                      <h4 className="education-degree">{item.degree}</h4>
                      <span className="education-period">{item.period}</span>
                    </div>
                    <p className="education-school">{item.institution}</p>
                    {item.highlight && <p className="education-note">{item.highlight}</p>}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
