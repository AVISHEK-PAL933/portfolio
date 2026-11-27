import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assets';

export default function ProjectCard({ project, index, isMagicActive, isFocused }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isReversed = index % 2 === 1;
  const hasGithub = Boolean(project.github && project.github.trim());
  const demoUrl = project.liveDemo || project.demo || '';
  const hasDemo = Boolean(demoUrl && demoUrl.trim());
  const detailPath = `/projects/${project.slug || project.id}`;

  return (
    <article
      className={`project-showcase reveal-block ${isReversed ? 'is-reversed' : ''} ${
        isFocused ? 'is-project-focused' : ''
      } ${isMagicActive ? 'is-magic-active' : ''}`}
      data-project-id={project.id}
      data-story-chapter={project.storyTheme || 'projects'}
      data-story-side={isReversed ? 'left' : 'right'}
      data-story-theme={project.storyTheme || 'projects'}
    >
      <Link
        to={detailPath}
        className="project-media-col"
        aria-label={`View ${project.title} details`}
      >
        {!imgFailed && project.image ? (
          <img
            src={assetUrl(project.image)}
            alt={`${project.title} showcase visual`}
            className="project-image"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-fallback-visual" role="img" aria-label={`${project.title} preview`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Project {project.projectNumber}
              </span>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: 'var(--ink-muted)' }}>
                {project.category}
              </span>
            </div>

            <div style={{ margin: 'auto 0' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  fontWeight: 600,
                  lineHeight: 1.05,
                }}
              >
                {project.title}
              </div>
              <div
                style={{
                  width: 64,
                  height: 2,
                  backgroundColor: 'var(--accent-blue)',
                  marginTop: '1rem',
                }}
              />
            </div>

            <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--ink-muted)' }}>
              {(project.technologies || []).slice(0, 4).join(' · ')}
            </div>
          </div>
        )}

        <span className="project-number-badge">
          PROJECT {project.projectNumber}
        </span>
      </Link>

      <div className="project-info-col">
        <div className="project-meta-top">
          <span className="project-category-label">{project.category}</span>
          {project.featured && (
            <span className="eyebrow" style={{ fontSize: '0.66rem' }}>
              Featured System
            </span>
          )}
        </div>

        <h3 className="project-title">
          <Link to={detailPath}>{project.title}</Link>
        </h3>

        <p className="project-short-desc">{project.description}</p>

        {project.detailedDescription && (
          <p className="project-detailed-desc">{project.detailedDescription}</p>
        )}

        <div className="project-tech-list" aria-label="Technologies used">
          {(project.technologies || []).map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links-row">
          <Link to={detailPath} className="project-link-btn">
            View Project
            <span aria-hidden="true">→</span>
          </Link>

          {hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn is-outline"
            >
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="project-link-placeholder">GitHub link pending</span>
          )}

          {hasDemo ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn is-outline"
            >
              Live Demo
              <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
