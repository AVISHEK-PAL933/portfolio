import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_PAGE_CATEGORIES, projects } from '../data/projects';
import { applyThemeProgress } from '../components/ThemeController';
import { assetUrl } from '../utils/assets';
import FeaturedProductShowcase from '../components/FeaturedProductShowcase';

function GalleryProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const detailPath = `/projects/${project.slug || project.id}`;
  const hasGithub = Boolean(project.github && project.github.trim());
  const demoUrl = project.liveDemo || project.demo || '';
  const hasDemo = Boolean(demoUrl && demoUrl.trim());
  const accent = project.theme?.accent || '#2563EB';
  const glow = project.theme?.glow || 'rgba(37, 99, 235, 0.16)';

  return (
    <article
      className="gallery-card"
      style={{
        '--card-accent': accent,
        '--card-glow': glow,
      }}
    >
      <Link
        to={detailPath}
        className="gallery-card-media"
        aria-label={`Open ${project.title} details`}
      >
        {!imgFailed && project.image ? (
          <img
            src={assetUrl(project.image)}
            alt={`${project.title} preview`}
            className="gallery-card-img"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-fallback-visual" role="img" aria-label={`${project.title} placeholder`}>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Project {project.projectNumber}
            </span>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', fontWeight: 600 }}>
              {project.title}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
              {(project.technologies || []).slice(0, 4).join(' · ')}
            </div>
          </div>
        )}
        <span className="project-number-badge">PROJECT {project.projectNumber}</span>
      </Link>

      <div className="gallery-card-body">
        <div className="gallery-card-meta">
          <span className="gallery-card-category">{project.category}</span>
        </div>

        <h2 className="gallery-card-title">
          <Link to={detailPath}>{project.title}</Link>
        </h2>

        <p className="gallery-card-desc">{project.description}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {(project.technologies || []).map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links-row" style={{ marginTop: 'auto' }}>
          <Link to={detailPath} className="project-link-btn gallery-view-btn">
            View Project
            <span className="btn-arrow" aria-hidden="true">→</span>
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
            <span className="project-link-placeholder">GitHub pending</span>
          )}

          {hasDemo && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn is-outline"
            >
              Live Demo
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    applyThemeProgress(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All Projects' ||
        (project.categories || []).some(
          (cat) => cat.toLowerCase() === selectedCategory.toLowerCase()
        ) ||
        (project.category || '').toLowerCase().includes(selectedCategory.toLowerCase());

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.category,
        project.description,
        project.longDescription,
        ...(project.technologies || []),
        ...(project.categories || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All Projects');
    setSearchQuery('');
  };

  return (
    <main className="page-shell projects-page-shell">
      {/* PLAYSTATION-INSPIRED CINEMATIC PRODUCT SHOWCASE */}
      <FeaturedProductShowcase isPinned={false} />

      {/* SEARCH & FILTER ARCHIVE SECTION */}
      <section className="section-block" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Complete Project Archive
              </span>
              <h2 className="section-title-serif" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
                EXPLORE ALL
                <br />
                SYSTEMS &amp; MODELS
              </h2>
            </div>
            <div className="stat-pill" style={{ height: 'fit-content' }}>
              <span className="stat-value">0{filteredProjects.length}</span>
              <span className="stat-label">Results</span>
            </div>
          </div>
          <div className="projects-toolbar">
            <div className="search-input-wrap">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="search-icon"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, technology, or topic (e.g. PyTorch, RAG, FAISS)..."
                aria-label="Search projects"
                className="projects-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="search-clear-btn"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="projects-count-readout" aria-live="polite">
              Showing <strong>{filteredProjects.length}</strong> of{' '}
              <strong>{projects.length}</strong> projects
            </div>
          </div>

          <div
            className="projects-filter-scroll"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {PROJECTS_PAGE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${
                  selectedCategory === category ? 'is-active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="projects-gallery-grid">
              {filteredProjects.map((project) => (
                <GalleryProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="projects-empty-state" role="status">
              <p className="projects-empty-title">
                No projects found. Try another search.
              </p>
              <p className="projects-empty-sub">
                Try clearing your search term or selecting &ldquo;All Projects&rdquo;.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
