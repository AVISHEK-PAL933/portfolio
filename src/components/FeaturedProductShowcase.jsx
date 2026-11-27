import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import { assetUrl } from '../utils/assets';
import { interpolateThemes, LIGHT_EDITORIAL_THEME, applyThemeProgress } from './ThemeController';

gsap.registerPlugin(ScrollTrigger);

// Custom SVG Icons matching the PlayStation 12hr / 1ms specs style
function SpecIcon({ name }) {
  switch (name) {
    case 'leaf':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case 'shield':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case 'database':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case 'file':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'bar-chart':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      );
    case 'activity':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case 'cpu':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
        </svg>
      );
    case 'award':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      );
    case 'zap':
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
  }
}

export default function FeaturedProductShowcase({ storyRef, isPinned: initialPinned = false }) {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const pinTriggerRef = useRef(null);
  const lastIndexRef = useRef(0);
  const isNavigatingRef = useRef(false);
  const navTimerRef = useRef(null);
  const isSectionActiveRef = useRef(!storyRef); // Active immediately on dedicated ProjectsPage, active only when in view on HomePage

  const [isPinned, setIsPinned] = useState(initialPinned);
  const [autoPlay, setAutoPlay] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeMediaModal, setActiveMediaModal] = useState(false);

  const featuredProjects = useMemo(() => {
    const list = projects.filter((p) => p.featured !== false);
    return list.length > 0 ? list : projects;
  }, []);

  const total = featuredProjects.length;
  const currentProject = featuredProjects[currentIndex] || featuredProjects[0];

  const resetToEditorialTheme = useCallback(() => {
    if (storyRef?.current) {
      storyRef.current.robotColors = null;
    }
    applyThemeProgress(1);
  }, [storyRef]);

  const applyProjectTheme = useCallback((idx) => {
    const proj = featuredProjects[idx];
    if (!proj) return;
    const robotColors = interpolateThemes(proj.theme, proj.theme, 0, 1);
    if (storyRef?.current) {
      storyRef.current.chapter = proj.storyTheme;
      storyRef.current.side = 'right';
      storyRef.current.robotColors = robotColors;
      storyRef.current.magicBurstId += 1;
    }
  }, [featuredProjects, storyRef]);

  // Smooth project navigation (supports seamless looping and boundary wrap)
  const goToProject = useCallback((nextIdx) => {
    const targetIdx = ((nextIdx % total) + total) % total;
    if (targetIdx === currentIndex && !isNavigatingRef.current) return;

    lastIndexRef.current = targetIdx;
    setCurrentIndex(targetIdx);
    if (isSectionActiveRef.current) {
      applyProjectTheme(targetIdx);
    }

    // Scroll to matching pinned position only if actively in pinned scroll mode
    if (pinTriggerRef.current && isPinned) {
      isNavigatingRef.current = true;
      const trigger = pinTriggerRef.current;
      const targetScroll =
        trigger.start + (targetIdx / (total - 1)) * (trigger.end - trigger.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });

      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      navTimerRef.current = setTimeout(() => {
        isNavigatingRef.current = false;
      }, 850);
    }
  }, [currentIndex, total, applyProjectTheme, isPinned]);

  const handlePrev = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    goToProject(currentIndex - 1);
  };

  const handleNext = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    goToProject(currentIndex + 1);
  };

  // Immediate unlock of programmatic scroll lock on user mouse-wheel or touch
  useEffect(() => {
    const cancelNavigationLock = () => {
      if (isNavigatingRef.current) {
        isNavigatingRef.current = false;
        if (navTimerRef.current) clearTimeout(navTimerRef.current);
      }
    };
    window.addEventListener('wheel', cancelNavigationLock, { passive: true });
    window.addEventListener('touchmove', cancelNavigationLock, { passive: true });
    return () => {
      window.removeEventListener('wheel', cancelNavigationLock);
      window.removeEventListener('touchmove', cancelNavigationLock);
    };
  }, []);

  // Auto-play presentation timer
  useEffect(() => {
    if (!autoPlay) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % total;
        lastIndexRef.current = next;
        if (isSectionActiveRef.current) {
          applyProjectTheme(next);
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [autoPlay, total, applyProjectTheme]);

  // GSAP ScrollTrigger Integration:
  // - When isPinned is false (default): normal unpinned section allowing smooth, natural page scrolling
  // - When isPinned is true (opt-in): pins showcase to scrub through projects via mouse-wheel
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return undefined;

    const ctx = gsap.context(() => {
      if (!isPinned) {
        pinTriggerRef.current = null;
        ScrollTrigger.create({
          trigger: wrapper,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => {
            isSectionActiveRef.current = true;
            applyProjectTheme(lastIndexRef.current);
          },
          onEnterBack: () => {
            isSectionActiveRef.current = true;
            applyProjectTheme(lastIndexRef.current);
          },
          onLeave: () => {
            isSectionActiveRef.current = false;
            resetToEditorialTheme();
          },
          onLeaveBack: () => {
            isSectionActiveRef.current = false;
            resetToEditorialTheme();
          },
        });
        return;
      }

      // Pinned mode enabled: pin showcase to scrub through projects
      pinTriggerRef.current = ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: `+=${(total - 1) * 850}px`,
        pin: stage,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          // If navigation is active via button/tab click, prevent scroll lag from resetting index or theme
          if (isNavigatingRef.current) return;

          const p = self.progress; // 0..1
          const raw = p * (total - 1);
          const base = Math.min(total - 2, Math.floor(raw));
          const sub = raw - base;
          const targetIndex = Math.min(total - 1, Math.round(raw));

          // Continuous color & atmospheric interpolation between projects
          if (isSectionActiveRef.current && base >= 0 && base < total - 1) {
            const pA = featuredProjects[base].theme;
            const pB = featuredProjects[base + 1].theme;
            const robotColors = interpolateThemes(pA, pB, sub, 1);
            if (storyRef?.current) {
              storyRef.current.robotColors = robotColors;
            }
          }

          if (targetIndex !== lastIndexRef.current) {
            lastIndexRef.current = targetIndex;
            setCurrentIndex(targetIndex);

            if (storyRef?.current) {
              storyRef.current.chapter = featuredProjects[targetIndex].storyTheme;
              storyRef.current.side = 'right';
              storyRef.current.magicBurstId += 1;
            }
          }
        },
        onEnter: () => {
          isSectionActiveRef.current = true;
          applyProjectTheme(lastIndexRef.current);
        },
        onEnterBack: () => {
          isSectionActiveRef.current = true;
          applyProjectTheme(lastIndexRef.current);
        },
        onLeave: () => {
          isSectionActiveRef.current = false;
          resetToEditorialTheme();
        },
        onLeaveBack: () => {
          isSectionActiveRef.current = false;
          resetToEditorialTheme();
        },
      });
    }, wrapper);

    return () => {
      ctx.revert();
      if (storyRef) {
        resetToEditorialTheme();
      }
    };
  }, [featuredProjects, total, storyRef, applyProjectTheme, resetToEditorialTheme, isPinned]);

  // Keyboard navigation
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="projects"
      ref={wrapperRef}
      className={`ps-cinematic-pin-wrapper ${!isPinned ? 'is-unpinned' : ''}`}
      aria-label="PlayStation-style Cinematic Featured Projects Showcase"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        ref={stageRef}
        className="ps-cinematic-stage"
        style={{
          '--background': currentProject.theme?.background || '#08080C',
          '--accent': currentProject.theme?.accent || '#EAB308',
          '--project-glow': currentProject.theme?.glow || 'rgba(234, 179, 8, 0.25)',
          backgroundColor: currentProject.theme?.background || '#08080C',
        }}
      >
        {/* Dynamic Project Radial Glow Backdrop */}
        <div
          className="ps-atmosphere-bloom"
          style={{
            background: `radial-gradient(circle 650px at 50% 48%, ${currentProject.theme?.glow || 'rgba(56, 189, 248, 0.28)'} 0%, rgba(0, 0, 0, 0) 72%)`,
          }}
          aria-hidden="true"
        />

        {/* Cinematic Watermark Calligraphy behind product (Smoothly Stacked) */}
        <div className="ps-watermark-typography" aria-hidden="true">
          {featuredProjects.map((p, idx) => (
            <span
              key={p.id}
              className={`ps-watermark-item ${idx === currentIndex ? 'is-active' : ''}`}
            >
              {p.title}
            </span>
          ))}
        </div>

        <div className="container ps-showcase-container">
          {/* TOP BAR: Brand + Interactive Project Pill Tabs + Category Readout */}
          <header className="ps-topbar">
            {/* Minimal Brand Mark (PlayStation style) */}
            <div className="ps-top-brand">
              <span className="ps-brand-glyph" aria-hidden="true">AP</span>
              <span className="ps-brand-sub">INTELLIGENCE</span>
            </div>

            {/* Center Pill Tabs (Direct Project Selectors) */}
            <nav className="ps-project-pill-nav" aria-label="Project switch tabs">
              {featuredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  className={`ps-nav-tab-pill ${idx === currentIndex ? 'is-active' : ''}`}
                  onClick={() => goToProject(idx)}
                >
                  {proj.title}
                </button>
              ))}
            </nav>

            {/* Right Top Status (PS5 badge style) + Scroll Lock Mode Toggle + All Works Pill */}
            <div className="ps-top-status">
              <span className="ps-system-badge">
                ( {currentProject.projectNumber} / 0{total} )
              </span>
              <button
                type="button"
                className={`ps-mode-toggle-btn ${isPinned ? 'is-active' : ''}`}
                onClick={() => {
                  if (isPinned) {
                    setIsPinned(false);
                    const exp = document.getElementById('experience');
                    if (exp) exp.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setIsPinned(true);
                    const wrap = wrapperRef.current;
                    if (wrap) wrap.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                aria-label={isPinned ? 'Exit scroll lock mode and continue down' : 'Lock showcase to scrub through projects'}
                title={isPinned ? 'Exit scroll lock and continue down page' : 'Pin showcase to scrub with scroll wheel'}
              >
                <span className="ps-mode-icon" aria-hidden="true">{isPinned ? '✕' : '◈'}</span>
                <span>{isPinned ? 'EXIT PIN' : 'PIN TO SCROLL'}</span>
              </button>
              <Link
                to="/projects"
                className="ps-explore-all-pill"
                aria-label="Explore all portfolio projects"
              >
                <span>ALL WORKS</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </header>

          {/* MAIN STAGE (LEFT EDITORIAL / CENTER PRODUCT / RIGHT THUMBNAIL RACK) */}
          <div className="ps-main-stage-grid">
            {/* LEFT COLUMN: Stacked Synchronized Editorial Slides */}
            <div className="ps-col-left">
              <div className="ps-editorial-viewport">
                {featuredProjects.map((proj, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <div
                      key={proj.id}
                      className={`ps-editorial-slide ${isActive ? 'is-active' : ''}`}
                      aria-hidden={!isActive}
                    >
                      <div className="ps-eyebrow-container">
                        <span className="ps-eyebrow-text">
                          ( {proj.category?.toUpperCase()} )
                        </span>
                      </div>

                      <h2 className="ps-headline-title">
                        {proj.title}
                      </h2>

                      <p className="ps-body-copy">
                        {proj.description}
                      </p>

                      {/* Action Button Row (Mirroring "[ADD TO CART] $79.99" in reference) */}
                      <div className="ps-action-cluster">
                        <Link
                          to={`/projects/${proj.slug}`}
                          className="ps-gold-pill-btn"
                          aria-label={`Open system architecture case study for ${proj.title}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/projects/${proj.slug}`);
                          }}
                        >
                          <span className="ps-pill-icon" aria-hidden="true">◈</span>
                          <span>VIEW CASE STUDY</span>
                        </Link>

                        <div className="ps-price-tag-badge">
                          <span>SYSTEM {proj.projectNumber}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CENTER: Hardware-Accelerated Sliding Track of Free-Floating Cutouts */}
            <div className="ps-col-center">
              <div className="ps-center-visual-arena">
                {/* 3D Circular Illuminated Pedestal Halo */}
                <div className="ps-pedestal-3d" aria-hidden="true">
                  <div className="ps-halo-ring ps-halo-outer" />
                  <div className="ps-halo-ring ps-halo-inner" />
                  {/* Interactive Dual-Arrow Pill Slider Handle (mirroring ◀ | ▶) */}
                  <div className="ps-halo-slider-handle">
                    <span className="ps-handle-arrow">◀</span>
                    <span className="ps-handle-divider" />
                    <span className="ps-handle-arrow">▶</span>
                  </div>
                </div>

                {/* Sliding Hero Track (Glides seamlessly with translate3d) */}
                <div className="ps-hero-viewport">
                  <div
                    className="ps-hero-track"
                    style={{
                      transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
                    }}
                  >
                    {featuredProjects.map((proj, idx) => {
                      const isActive = idx === currentIndex;
                      const isNeighbor = Math.abs(idx - currentIndex) === 1;
                      return (
                        <div
                          key={proj.id}
                          className={`ps-hero-slide ${isActive ? 'is-active' : ''} ${isNeighbor ? 'is-neighbor' : ''}`}
                        >
                          <div className="ps-hero-visual-card">
                            <img
                              src={assetUrl(proj.image)}
                              alt={`${proj.title} autonomous system showcase`}
                              className="ps-hero-img-element"
                              loading="eager"
                            />
                            {/* Floor Reflection Gradient */}
                            <div className="ps-floor-reflection-glow" aria-hidden="true" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Horizontal-Scrolling Preview Thumbnail Cards Rack */}
            <div className="ps-col-right">
              <div
                className="ps-cards-carousel-track"
                style={{
                  transform: `translate3d(-${Math.max(0, currentIndex - 1) * 165}px, 0, 0)`,
                }}
                role="tablist"
                aria-label="Featured projects carousel"
              >
                {featuredProjects.map((proj, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ps-carousel-card ${isActive ? 'is-selected' : ''}`}
                      onClick={() => goToProject(idx)}
                      aria-label={`View ${proj.title}`}
                    >
                      <div className="ps-carousel-img-box">
                        <img
                          src={assetUrl(proj.image)}
                          alt=""
                          className="ps-carousel-thumb"
                          loading="lazy"
                        />
                      </div>
                      <div className="ps-carousel-card-info">
                        <span className="ps-carousel-num">{proj.projectNumber}</span>
                        <span className="ps-carousel-name">{proj.title}</span>
                      </div>
                      {isActive && <div className="ps-card-active-ring" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {/* Far right vertical scroll indicator track */}
              <div className="ps-vertical-track-indicator" aria-hidden="true">
                <div
                  className="ps-vertical-thumb"
                  style={{
                    top: `${(currentIndex / (total - 1)) * 75}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* BOTTOM BAR: Left Video Preview + Center [ ← ] [ → ] Controls + Right 12hr/1ms Specs */}
          <footer className="ps-bottom-controls-bar">
            {/* BOTTOM LEFT: Architecture Video/Demo Preview Card */}
            <div className="ps-bottom-left-card">
              <button
                type="button"
                className="ps-video-thumb-card"
                onClick={() => setActiveMediaModal(true)}
                aria-label="Watch system preview demonstration"
              >
                <div className="ps-video-poster">
                  <img
                    src={assetUrl(currentProject.image)}
                    alt=""
                    className="ps-video-img"
                  />
                  <div className="ps-play-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>
                <div className="ps-video-meta">
                  <span className="ps-video-eyebrow">DEMO ARCHITECTURE</span>
                  <span className="ps-video-title">{currentProject.title}</span>
                </div>
              </button>
            </div>

            {/* BOTTOM CENTER: Slider Track + Gold [ ← ] [ → ] Arrow Buttons */}
            <div className="ps-bottom-center-nav">
              {/* Sliding Pill Progress Track */}
              <div className="ps-slider-pill-track" aria-hidden="true">
                <div
                  className="ps-slider-pill-thumb"
                  style={{
                    left: `${(currentIndex / (total - 1)) * 68}%`,
                  }}
                />
              </div>

              {/* PlayStation Gold Polygon Buttons + AutoPlay */}
              <div className="ps-arrow-buttons-group">
                <button
                  type="button"
                  className="ps-gold-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous project"
                >
                  <svg style={{ pointerEvents: 'none' }} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </button>

                <button
                  type="button"
                  className={`ps-autoplay-toggle-btn ${autoPlay ? 'is-active' : ''}`}
                  onClick={() => setAutoPlay((prev) => !prev)}
                  aria-label={autoPlay ? 'Pause auto presentation' : 'Play auto presentation'}
                  title={autoPlay ? 'Pause auto presentation' : 'Auto-play projects'}
                >
                  <span aria-hidden="true">{autoPlay ? '❚❚' : '▶'}</span>
                  <span>{autoPlay ? 'PAUSE' : 'AUTO-PLAY'}</span>
                </button>

                <button
                  type="button"
                  className="ps-gold-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next project"
                >
                  <svg style={{ pointerEvents: 'none' }} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>

              {/* Quick Jump: Scroll Down to Experience */}
              <a
                href="#experience"
                className="ps-skip-to-experience"
                onClick={(e) => {
                  e.preventDefault();
                  if (isPinned) setIsPinned(false);
                  isSectionActiveRef.current = false;
                  resetToEditorialTheme();
                  const exp = document.getElementById('experience');
                  if (exp) exp.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="Scroll down to Experience section"
              >
                <span>SCROLL DOWN TO EXPERIENCE</span>
                <span className="ps-down-chevron" aria-hidden="true">↓</span>
              </a>
            </div>

            {/* BOTTOM RIGHT: Specification Badges (Mirroring "12 hr Battery / 1 ms Latency" exactly) */}
            <div className="ps-bottom-right-specs">
              <div className="ps-specs-viewport">
                {featuredProjects.map((p, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <div
                      key={p.id}
                      className={`ps-specs-slide ${isActive ? 'is-active' : ''}`}
                    >
                      {(p.specs || []).map((spec, i) => (
                        <div key={i} className="ps-spec-card-box">
                          <div className="ps-spec-icon-box">
                            <SpecIcon name={spec.icon} />
                          </div>
                          <div className="ps-spec-data">
                            <span className="ps-spec-value-text">{spec.value}</span>
                            <span className="ps-spec-label-text">{spec.label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </footer>
        </div>

        {/* Interactive Architecture Media Modal (when clicking bottom-left demo) */}
        {activeMediaModal && (
          <div
            className="ps-media-modal-backdrop"
            onClick={() => setActiveMediaModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="System Architecture Preview"
          >
            <div
              className="ps-media-modal-window"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="ps-modal-close-btn"
                onClick={() => setActiveMediaModal(false)}
                aria-label="Close preview"
              >
                ✕
              </button>

              <div className="ps-modal-header">
                <span className="ps-modal-tag">ARCHITECTURE DEEP DIVE</span>
                <h3 className="ps-modal-title">{currentProject.title}</h3>
              </div>

              <div className="ps-modal-media-frame">
                <img
                  src={assetUrl(currentProject.image)}
                  alt={currentProject.title}
                  className="ps-modal-image"
                />
              </div>

              <p className="ps-modal-desc">
                {currentProject.detailedDescription || currentProject.description}
              </p>

              <div className="ps-modal-footer">
                <button
                  type="button"
                  className="ps-gold-pill-btn"
                  onClick={() => {
                    setActiveMediaModal(false);
                    navigate(`/projects/${currentProject.slug}`);
                  }}
                >
                  READ FULL CASE STUDY →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
