import React, { Suspense, lazy, useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { RobotFallback } from './RobotSceneFallback';

const MobileHeroRobot = lazy(() =>
  import('./RobotScene').then((mod) => ({
    default: mod.MobileHeroRobot,
  }))
);

export default function Hero({ onResumeClick }) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 980 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 980px)');
    setIsDesktop(mq.matches);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section id="hero" className="hero-section" data-story-chapter="hero">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="hero-grid">
          {/* Left Editorial Headline */}
          <div className="hero-left hero-reveal">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Avishek Pal · Portfolio
            </span>
            <h1 className="hero-headline">
              {PROFILE.heroHeadline.map((line) => (
                <span key={line} className="hero-headline-line">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          {/* Center Studio Stage for 3D AI Robot */}
          <div className="hero-center-stage hero-reveal">
            <div className="hero-studio-halo">
              {!isDesktop && (
                <Suspense fallback={<RobotFallback compact />}>
                  <MobileHeroRobot />
                </Suspense>
              )}
              <span className="hero-studio-caption">
                Interactive AI Companion · Move Cursor
              </span>
            </div>
          </div>

          {/* Right Editorial Summary & CTAs */}
          <div className="hero-right hero-reveal">
            <div className="hero-index-row">
              <span className="hero-edition-num">01</span>
              <span className="eyebrow">Intelligence, Built.</span>
            </div>

            <p className="hero-supporting">{PROFILE.tagline}</p>

            <p className="hero-description">{PROFILE.heroDescription}</p>

            <div className="hero-cta-group">
              <a href="#projects" className="btn-primary">
                EXPLORE PROJECTS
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
        </div>

        <div className="hero-footer-bar hero-reveal">
          <span>Selected AI &amp; ML Systems · 2024–2026</span>
          <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
            <span>Scroll to explore</span>
            <span className="scroll-line" />
          </a>
        </div>
      </div>
    </section>
  );
}
