import React, { useEffect } from 'react';
import { EDUCATION, PROFILE } from '../data/profile';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Resume Placeholder
            </span>
            <h3
              id="resume-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                margin: '0.4rem 0 0',
                lineHeight: 1.05,
              }}
            >
              {PROFILE.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: '1px solid var(--border-strong)',
              background: 'transparent',
            }}
          >
            ✕
          </button>
        </div>

        <p style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
          Your actual resume PDF is not yet added at{' '}
          <code>public/resume.pdf</code>. Once you place your PDF file there and
          push to GitHub, clicking any Resume button will automatically open and
          download your real resume.
        </p>

        <div
          style={{
            padding: '1rem 1.15rem',
            borderRadius: 14,
            backgroundColor: 'var(--bg-cream)',
            border: '1px solid var(--border-hairline)',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: '0.45rem' }}>
            Quick Profile Summary
          </div>
          <div style={{ color: 'var(--ink-secondary)' }}>
            {PROFILE.tagline}
          </div>
          <ul style={{ margin: '0.65rem 0 0', paddingLeft: '1.1rem', color: 'var(--ink-muted)' }}>
            {EDUCATION.map((edu) => (
              <li key={edu.degree}>
                {edu.degree} — {edu.institution} ({edu.period})
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href={`mailto:${PROFILE.email}`} className="btn-primary">
            Request Resume via Email
          </a>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
