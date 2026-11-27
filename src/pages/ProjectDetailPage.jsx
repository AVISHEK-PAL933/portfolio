import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { applyThemeProgress } from '../components/ThemeController';
import { assetUrl } from '../utils/assets';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [imgFailed, setImgFailed] = useState(false);

  const projectIndex = projects.findIndex(
    (p) => p.slug === slug || p.id === slug
  );
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    applyThemeProgress(1);
    setImgFailed(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="page-shell projects-page-shell">
        <section className="section-block" style={{ paddingTop: '9rem' }}>
          <div className="container">
            <div className="projects-empty-state">
              <h1 className="section-title-serif" style={{ marginTop: 0 }}>
                Project Not Found
              </h1>
              <p className="projects-empty-sub">
                The requested project does not exist or may have been moved.
              </p>
              <Link to="/projects" className="btn-primary">
                ← Back to Projects
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const hasGithub = Boolean(project.github && project.github.trim());
  const demoUrl = project.liveDemo || project.demo || '';
  const hasDemo = Boolean(demoUrl && demoUrl.trim());
  const accent = project.theme?.accent || 'var(--accent-blue)';
  const hasResults = Array.isArray(project.results) && project.results.length > 0;
  const galleryImages = Array.isArray(project.gallery)
    ? project.gallery.filter((img) => img && img !== project.image)
    : [];

  return (
    <main
      className="page-shell projects-page-shell"
      style={{ '--detail-accent': accent }}
    >
      <article className="project-detail-article">
        <div className="container">
          <div className="detail-top-bar">
            <Link to="/projects" className="back-home-link">
              <span aria-hidden="true">←</span> Back to Projects
            </Link>
            <span className="eyebrow">
              <span
                className="eyebrow-dot"
                style={{ backgroundColor: accent }}
              />
              Project {project.projectNumber}
            </span>
          </div>

          <header className="detail-header">
            <p className="detail-category" style={{ color: accent }}>
              {project.category}
            </p>
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-lead">{project.description}</p>

            <div className="detail-actions">
              {hasGithub ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View on GitHub ↗
                </a>
              ) : (
                <span className="project-link-placeholder">
                  GitHub repository link pending
                </span>
              )}

              {hasDemo && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </header>

          {/* HERO VISUAL */}
          <div className="detail-hero-media">
            {!imgFailed && project.image ? (
              <img
                src={assetUrl(project.image)}
                alt={`${project.title} architecture visual`}
                className="detail-hero-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="project-fallback-visual" style={{ minHeight: 340 }}>
                <span className="eyebrow">Project {project.projectNumber}</span>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 600 }}>
                  {project.title}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                  {(project.technologies || []).join(' · ')}
                </div>
              </div>
            )}
          </div>

          {/* STRUCTURED EDITORIAL BREAKDOWN */}
          <div className="detail-content-grid">
            <div className="detail-main-col">
              {(project.longDescription || project.detailedDescription) && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">Overview</h2>
                  <p className="detail-body-text">
                    {project.longDescription || project.detailedDescription}
                  </p>
                </section>
              )}

              {project.problem && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">Problem Statement</h2>
                  <p className="detail-body-text">{project.problem}</p>
                </section>
              )}

              {project.solution && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">Solution</h2>
                  <p className="detail-body-text">{project.solution}</p>
                </section>
              )}

              {project.architecture && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">Architecture</h2>
                  <p className="detail-body-text">{project.architecture}</p>
                </section>
              )}

              {Array.isArray(project.features) && project.features.length > 0 && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">Key Features</h2>
                  <ul className="detail-feature-list">
                    {project.features.map((feat) => (
                      <li key={feat} className="detail-feature-item">
                        <span
                          className="timeline-bullet-dot"
                          style={{ backgroundColor: accent }}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {hasResults && (
                <section className="detail-section">
                  <h2 className="detail-section-heading">
                    Results &amp; Achievements
                  </h2>
                  <ul className="detail-feature-list">
                    {project.results.map((item) => (
                      <li key={item} className="detail-feature-item">
                        <span
                          className="timeline-bullet-dot"
                          style={{ backgroundColor: accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="detail-sidebar">
              <div className="detail-side-card">
                <span className="contact-label">Technologies</span>
                <div className="project-tech-list" style={{ marginTop: '0.85rem' }}>
                  {(project.technologies || []).map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {Array.isArray(project.categories) && project.categories.length > 0 && (
                <div className="detail-side-card">
                  <span className="contact-label">Domains</span>
                  <div className="project-tech-list" style={{ marginTop: '0.85rem' }}>
                    {project.categories.map((cat) => (
                      <span key={cat} className="tech-chip">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {galleryImages.length > 0 && (
            <div className="detail-gallery-grid">
              {galleryImages.map((imgPath) => (
                <img
                  key={imgPath}
                  src={assetUrl(imgPath)}
                  alt={`${project.title} gallery view`}
                  className="detail-gallery-img"
                  loading="lazy"
                />
              ))}
            </div>
          )}

          {/* BOTTOM NAVIGATION */}
          <div className="detail-bottom-nav">
            <Link to="/projects" className="btn-secondary">
              ← Back to Projects
            </Link>

            {nextProject && nextProject.id !== project.id && (
              <Link
                to={`/projects/${nextProject.slug || nextProject.id}`}
                className="btn-primary"
              >
                Next: {nextProject.title} →
              </Link>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
