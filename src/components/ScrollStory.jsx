import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyThemeProgress } from './ThemeController';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates homepage scroll storytelling across About (scan & memorise),
 * Skills (feather quill writing), Experience (robot in suit & pants),
 * Contact (welcoming wave), and single-robot handoff visibility.
 */
export default function ScrollStory({
  appRef,
  storyRef,
  onCompanionVisibleChange,
  onAboutScanPhaseChange,
  onSkillsWritePhaseChange,
}) {
  const scanTimersRef = useRef([]);
  const writeTimersRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerAboutScan = () => {
      storyRef.current.chapter = 'about';
      storyRef.current.side = 'right';
      storyRef.current.robotColors = null;
      storyRef.current.scanBurstId += 1;

      scanTimersRef.current.forEach((id) => clearTimeout(id));
      onAboutScanPhaseChange('scanning');
      const t1 = setTimeout(() => onAboutScanPhaseChange('memorizing'), 1900);
      const t2 = setTimeout(() => onAboutScanPhaseChange('idle'), 3300);
      scanTimersRef.current = [t1, t2];
    };

    const triggerSkillsWrite = () => {
      storyRef.current.chapter = 'skills';
      storyRef.current.side = 'right';
      storyRef.current.robotColors = null;
      storyRef.current.writeBurstId += 1;

      writeTimersRef.current.forEach((id) => clearTimeout(id));
      onSkillsWritePhaseChange('writing');
      const w1 = setTimeout(() => onSkillsWritePhaseChange('done'), 3800);
      const w2 = setTimeout(() => onSkillsWritePhaseChange('idle'), 5200);
      writeTimersRef.current = [w1, w2];
    };

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.utils.toArray('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }

      // Single-robot handoff: companion appears only after Hero scrolls off-screen
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 55%',
        end: 'bottom top',
        onEnter: () => {
          onCompanionVisibleChange(true);
          triggerAboutScan();
        },
        onLeaveBack: () => {
          onCompanionVisibleChange(false);
          onAboutScanPhaseChange('idle');
        },
      });

      // Main homepage section story chapters below Hero
      gsap.utils.toArray('section[data-story-chapter]').forEach((el) => {
        const chapterName = el.getAttribute('data-story-chapter');
        const chapterSide = el.getAttribute('data-story-side') || 'right';
        if (!chapterName || chapterName === 'projects') return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            storyRef.current.robotColors = null;
            applyThemeProgress(1);
            if (chapterName === 'skills') {
              triggerSkillsWrite();
            } else {
              storyRef.current.chapter = chapterName;
              storyRef.current.side = chapterSide;
            }
          },
          onEnterBack: () => {
            storyRef.current.robotColors = null;
            applyThemeProgress(1);
            if (chapterName === 'about') {
              triggerAboutScan();
            } else if (chapterName === 'skills') {
              triggerSkillsWrite();
            } else {
              storyRef.current.chapter = chapterName;
              storyRef.current.side = chapterSide;
            }
          },
        });
      });
    }, appRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      clearTimeout(timer);
      scanTimersRef.current.forEach((id) => clearTimeout(id));
      writeTimersRef.current.forEach((id) => clearTimeout(id));
      ctx.revert();
    };
  }, [
    appRef,
    storyRef,
    onCompanionVisibleChange,
    onAboutScanPhaseChange,
    onSkillsWritePhaseChange,
  ]);

  return null;
}
