import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { applyThemeProgress } from './ThemeController';

export default function Navbar({ onResumeClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isProjectsRoute = location.pathname.startsWith('/projects');
  const isHomeRoute = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const goHome = () => {
    setMenuOpen(false);
    if (isHomeRoute) {
      applyThemeProgress(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: 'top' } });
    }
  };

  const goToHomeSection = (sectionId) => {
    setMenuOpen(false);
    if (isHomeRoute) {
      if (sectionId !== 'projects') {
        applyThemeProgress(1);
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  const handleProjectsNav = () => {
    setMenuOpen(false);
    if (isHomeRoute) {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/projects');
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <button
            type="button"
            onClick={goHome}
            className="brand-mark nav-btn-reset"
            aria-label="Avishek Pal Home"
          >
            <span className="brand-monogram">{PROFILE.monogram}</span>
            <span className="brand-subtitle">Intelligence, Built.</span>
          </button>

          <nav className="nav-links" aria-label="Primary Navigation">
            <button
              type="button"
              onClick={goHome}
              className={`nav-link nav-btn-reset ${isHomeRoute ? 'is-active' : ''}`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => goToHomeSection('about')}
              className="nav-link nav-btn-reset"
            >
              About
            </button>
            <button
              type="button"
              onClick={handleProjectsNav}
              className={`nav-link nav-btn-reset ${isProjectsRoute ? 'is-active' : ''}`}
              aria-current={isProjectsRoute ? 'page' : undefined}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => goToHomeSection('experience')}
              className="nav-link nav-btn-reset"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => goToHomeSection('contact')}
              className="nav-link nav-btn-reset"
            >
              Contact
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn-primary nav-resume-btn"
              onClick={onResumeClick}
            >
              Resume
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <button type="button" className="nav-btn-reset" onClick={goHome}>
            Home
          </button>
          <button
            type="button"
            className="nav-btn-reset"
            onClick={() => goToHomeSection('about')}
          >
            About
          </button>
          <button
            type="button"
            className={`nav-btn-reset ${isProjectsRoute ? 'is-active-mobile' : ''}`}
            onClick={handleProjectsNav}
          >
            Projects
          </button>
          <button
            type="button"
            className="nav-btn-reset"
            onClick={() => goToHomeSection('experience')}
          >
            Experience
          </button>
          <button
            type="button"
            className="nav-btn-reset"
            onClick={() => goToHomeSection('contact')}
          >
            Contact
          </button>
          <button
            type="button"
            className="btn-primary"
            style={{ width: 'fit-content', marginTop: '0.5rem' }}
            onClick={() => {
              setMenuOpen(false);
              onResumeClick();
            }}
          >
            View Resume
          </button>
        </div>
      )}
    </>
  );
}
