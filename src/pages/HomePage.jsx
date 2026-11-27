import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import RobotAssemblyScene from '../components/RobotAssemblyScene';
import ThemeController, { applyThemeProgress } from '../components/ThemeController';
import ScrollStory from '../components/ScrollStory';
import About from '../components/About';
import Skills from '../components/Skills';
import FeaturedProductShowcase from '../components/FeaturedProductShowcase';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

const DesktopRobotStage = lazy(() =>
  import('../components/RobotScene').then((mod) => ({
    default: mod.DesktopRobotStage,
  }))
);

export default function HomePage({ onResumeClick }) {
  const storyRef = useRef({
    chapter: 'about',
    side: 'right',
    magicBurstId: 0,
    scanBurstId: 0,
    writeBurstId: 0,
    robotColors: null,
  });
  const appRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const [companionVisible, setCompanionVisible] = useState(false);
  const [aboutScanPhase, setAboutScanPhase] = useState('idle');
  const [skillsWritePhase, setSkillsWritePhase] = useState('idle');
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 980 : true
  );

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 980px)');
    setIsDesktop(mq.matches);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Handle cross-route section navigation (e.g. clicking About/Experience/Contact from Projects page)
  useEffect(() => {
    const targetSection = location.state?.scrollTo;
    if (!targetSection) return undefined;

    const timer = setTimeout(() => {
      if (targetSection === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetSection);
        if (el) {
          applyThemeProgress(1);
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      navigate(location.pathname, { replace: true, state: null });
    }, 120);

    return () => clearTimeout(timer);
  }, [location.state, location.pathname, navigate]);

  return (
    <div ref={appRef}>
      <ThemeController initialProgress={prefersReduced ? 1 : 0} />

      <ScrollStory
        appRef={appRef}
        storyRef={storyRef}
        onCompanionVisibleChange={setCompanionVisible}
        onAboutScanPhaseChange={setAboutScanPhase}
        onSkillsWritePhaseChange={setSkillsWritePhase}
      />

      {isDesktop && (
        <Suspense fallback={null}>
          <DesktopRobotStage storyRef={storyRef} visible={companionVisible} />
        </Suspense>
      )}

      <main className="page-shell">
        <RobotAssemblyScene onResumeClick={onResumeClick} />
        <About scanPhase={aboutScanPhase} />
        <Skills writePhase={skillsWritePhase} />
        <FeaturedProductShowcase storyRef={storyRef} />
        <Experience />
        <Contact onResumeClick={onResumeClick} />
      </main>
    </div>
  );
}
