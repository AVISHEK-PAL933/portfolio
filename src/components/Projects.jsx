import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_FILTERS, projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects({
  onFilterChange,
  activeMagicProject,
  focusedProjectId,
  featuredOnly = true,
}) {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const baseProjects = useMemo(() => {
    if (!featuredOnly) return projects;
    const featured = projects.filter((p) => p.featured !== false);
    return featured.length > 0 ? featured : projects;
  }, [featuredOnly]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return baseProjects;
    return baseProjects.filter((project) => {
      const tags = (project.filterCategories || []).map((t) => t.toUpperCase());
      const categoryUpper = (project.category || '').toUpperCase();
      return tags.includes(activeFilter) || categoryUpper.includes(activeFilter);
    });
  }, [activeFilter, baseProjects]);

  useEffect(() => {
    if (onFilterChange) onFilterChange(activeFilter);
  }, [activeFilter, onFilterChange]);

  const activeIdx = filteredProjects.findIndex((p) => p.id === focusedProjectId);
  const currentProject = activeIdx >= 0 ? filteredProjects[activeIdx] : null;
  const progressRatio =
    activeIdx >= 0 && filteredProjects.length > 0
      ? (activeIdx + 1) / filteredProjects.length
      : 0;

  return (
    <section id="projects" className="section-block projects-cinematic-section">
      <div className="container">
        <div className="section-header-row reveal-block">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Featured Works
            </span>
            <h2 className="section-title-serif">
              SYSTEMS BUILT
              <br />
              FOR IMPACT.
            </h2>
          </div>

          <div className="projects-header-meta">
            {currentProject && (
              <div className="project-scroll-indicator" aria-live="polite">
                <div className="project-scroll-meta">
                  <span>
                    {currentProject.projectNumber} / 0{filteredProjects.length}
                  </span>
                  <span>·</span>
                  <span>{currentProject.title}</span>
                </div>
                <div className="project-scroll-bar">
                  <div
                    className="project-scroll-bar-fill"
                    style={{ width: `${Math.round(progressRatio * 100)}%` }}
                  />
                </div>
              </div>
            )}
            <span className="section-index">04</span>
          </div>
        </div>

        <div className="filter-bar reveal-block" role="tablist" aria-label="Filter featured projects">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-showcase-list">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isMagicActive={activeMagicProject === project.id}
              isFocused={focusedProjectId === project.id}
            />
          ))}
        </div>

        <div className="projects-view-all-row reveal-block">
          <Link to="/projects" className="btn-primary projects-view-all-btn">
            VIEW ALL PROJECTS ({projects.length})
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
