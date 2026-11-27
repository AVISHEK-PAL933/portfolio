import React, { Component, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import AssemblyController from './AssemblyController';
import { applyThemeProgress } from './ThemeController';
import { RobotFallback } from './RobotSceneFallback';
import { hasWebGLSupport, usePrefersReducedMotion } from './RobotMaterials';

gsap.registerPlugin(ScrollTrigger);

class AssemblyErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

const ASSEMBLY_MILESTONES = [
  { max: 0.1, num: '01', label: '01 · Disassembled' },
  { max: 0.25, num: '02', label: '02 · Structure Starts' },
  { max: 0.45, num: '03', label: '03 · Body Assembly' },
  { max: 0.65, num: '04', label: '04 · Connections' },
  { max: 0.82, num: '05', label: '05 · AI Activation' },
  { max: 1.01, num: '06', label: '06 · Intelligence Online' },
];

export default function RobotAssemblyScene({ onResumeClick }) {
  const sectionRef = useRef(null);
  const stageARef = useRef(null);
  const stageBRef = useRef(null);
  const stageCRef = useRef(null);
  const progressBarRef = useRef(null);
  const stageLabelRef = useRef(null);
  const stageNumRef = useRef(null);
  const percentRef = useRef(null);

  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [webglReady, setWebglReady] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );
  const [isLowPerf, setIsLowPerf] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
    if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) {
      setIsLowPerf(navigator.hardwareConcurrency <= 4);
    }

    const mq = window.matchMedia('(max-width: 899px)');
    setIsMobile(mq.matches);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current = {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
      };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (reducedMotion) {
      progressRef.current = 1;
      applyThemeProgress(1);
      if (stageARef.current) {
        stageARef.current.style.opacity = '0';
        stageARef.current.style.pointerEvents = 'none';
      }
      if (stageBRef.current) {
        stageBRef.current.style.opacity = '0';
        stageBRef.current.style.pointerEvents = 'none';
      }
      if (stageCRef.current) {
        stageCRef.current.style.opacity = '1';
        stageCRef.current.style.pointerEvents = 'auto';
      }
      return undefined;
    }

    // Ensure initial load starts strictly at 0% (disassembled + dark theme)
    progressRef.current = 0;
    applyThemeProgress(0);

    const ctx = gsap.context(() => {
      const scrollDistance = isMobile ? '+=650' : '+=1050';

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: scrollDistance,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          refreshPriority: 1,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;
            applyThemeProgress(p);

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p)})`;
            }
            if (percentRef.current) {
              percentRef.current.textContent = `${Math.round(p * 100)}%`;
            }
            const milestone =
              ASSEMBLY_MILESTONES.find((m) => p <= m.max) ||
              ASSEMBLY_MILESTONES[ASSEMBLY_MILESTONES.length - 1];
            if (stageLabelRef.current) {
              stageLabelRef.current.textContent = milestone.label;
            }
            if (stageNumRef.current) {
              stageNumRef.current.textContent = milestone.num;
            }

            if (stageARef.current) {
              stageARef.current.style.pointerEvents = p < 0.35 ? 'auto' : 'none';
            }
            if (stageBRef.current) {
              stageBRef.current.style.pointerEvents = p >= 0.35 && p < 0.72 ? 'auto' : 'none';
            }
            if (stageCRef.current) {
              stageCRef.current.style.pointerEvents = p >= 0.72 ? 'auto' : 'none';
            }
          },
          onLeave: () => {
            progressRef.current = 1;
            applyThemeProgress(1);
          },
          onEnterBack: (self) => {
            progressRef.current = self.progress;
            applyThemeProgress(self.progress);
          },
        },
      });

      // Stage A (0%) -> Stage B (40-60%) -> Stage C (80-100%)
      tl.to(stageARef.current, { opacity: 0, y: -22, duration: 0.16, ease: 'power2.inOut' }, 0.28)
        .fromTo(
          stageBRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' },
          0.36
        )
        .to(stageBRef.current, { opacity: 0, y: -22, duration: 0.15, ease: 'power2.inOut' }, 0.64)
        .fromTo(
          stageCRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
          0.74
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="assembly-hero-section"
      aria-label="Interactive 3D Robot Assembly Hero"
    >
      <div className="container assembly-hero-inner">
        <div className="assembly-grid">
          {/* LEFT EDITORIAL COPY COLUMN (3-stage scroll evolution) */}
          <div className="assembly-copy-stack">
            {/* STAGE A: 0% DISASSEMBLED */}
            <div ref={stageARef} className="assembly-copy-layer is-stage-1">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Avishek Pal · Building Intelligence
              </span>
              <h1 className="hero-headline">
                <span className="hero-headline-line">BUILDING</span>
                <span className="hero-headline-line">INTELLIGENCE</span>
                <span className="hero-headline-line">FROM THE</span>
                <span className="hero-headline-line">GROUND UP.</span>
              </h1>
              <p className="hero-supporting" style={{ marginTop: '1.15rem' }}>
                DATA SCIENCE · MACHINE LEARNING · GENERATIVE AI
              </p>
              <p className="hero-description" style={{ marginTop: '0.7rem', maxWidth: '40ch' }}>
                I build intelligent systems by combining data, algorithms, and AI.
              </p>
              <div className="assembly-scroll-cue">
                <span className="scroll-line" />
                <span>SCROLL TO ASSEMBLE</span>
              </div>
            </div>

            {/* STAGE B: ~40-60% MID-ASSEMBLY */}
            <div
              ref={stageBRef}
              className="assembly-copy-layer is-stage-mid"
              style={{ opacity: 0, pointerEvents: 'none' }}
            >
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Structural Assembly · Core Alignment
              </span>
              <h2 className="hero-headline">
                <span className="hero-headline-line">DATA.</span>
                <span className="hero-headline-line">MODELS.</span>
                <span className="hero-headline-line">INTELLIGENCE.</span>
              </h2>
              <p className="hero-description" style={{ marginTop: '1.15rem', maxWidth: '40ch' }}>
                Connecting mathematical foundations, predictive models, and
                generative architectures into one cohesive system.
              </p>
            </div>

            {/* STAGE C: 80-100% ASSEMBLED & ALIVE */}
            <div
              ref={stageCRef}
              className="assembly-copy-layer is-stage-5"
              style={{
                opacity: reducedMotion ? 1 : 0,
                pointerEvents: reducedMotion ? 'auto' : 'none',
              }}
            >
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Intelligence, Built · System Online
              </span>
              <h2 className="hero-headline">
                <span className="hero-headline-line">INTELLIGENCE,</span>
                <span className="hero-headline-line">READY TO</span>
                <span className="hero-headline-line">BUILD.</span>
              </h2>
              <p className="hero-description" style={{ marginTop: '1.15rem', maxWidth: '42ch' }}>
                I build machine learning systems, Generative AI applications, and
                data-driven solutions that solve practical problems.
              </p>
              <div className="hero-cta-group" style={{ marginTop: '1.45rem' }}>
                <Link to="/projects" className="btn-primary">
                  EXPLORE MY PROJECTS
                  <span aria-hidden="true">→</span>
                </Link>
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

          {/* CENTER / RIGHT 3D DISASSEMBLED-TO-ASSEMBLED ROBOT STAGE */}
          <div className="assembly-canvas-stage">
            <div className="assembly-studio-halo" />
            {webglReady ? (
              <AssemblyErrorBoundary fallback={<RobotFallback />}>
                <Canvas
                  dpr={isMobile || isLowPerf ? [1, 1.35] : [1, 1.75]}
                  camera={{ position: [0, 0.02, isMobile ? 5.65 : 5.45], fov: 38 }}
                  gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                  style={{ width: '100%', height: '100%', background: 'transparent' }}
                >
                  <Environment resolution={128}>
                    <Lightformer form="rect" intensity={1.5} color="#FFFBF2" position={[0, 4, 3]} scale={[6, 3, 1]} />
                    <Lightformer form="circle" intensity={0.95} color="#38BDF8" position={[-4, 1, 2]} scale={3} />
                    <Lightformer form="rect" intensity={0.75} color="#E2E8F0" position={[4, -1, 2]} scale={[4, 2, 1]} />
                  </Environment>

                  <AssemblyController
                    progressRef={progressRef}
                    pointerRef={pointerRef}
                    isMobile={isMobile}
                    isLowPerf={isLowPerf}
                    reducedMotion={reducedMotion}
                  />

                  {!isLowPerf && (
                    <ContactShadows
                      position={[0, -1.08, 0]}
                      opacity={0.22}
                      scale={4}
                      blur={2.4}
                      far={2.4}
                    />
                  )}
                </Canvas>
              </AssemblyErrorBoundary>
            ) : (
              <RobotFallback />
            )}
          </div>

          {/* VERTICAL ASSEMBLY RAIL */}
          <div className="assembly-rail" aria-hidden="true">
            <span ref={stageNumRef} className="assembly-rail-num">
              {reducedMotion ? '06' : '01'}
            </span>
            <div className="assembly-rail-track">
              <div
                ref={progressBarRef}
                className="assembly-rail-fill"
                style={{ transform: `scaleY(${reducedMotion ? 1 : 0.06})` }}
              />
            </div>
            <span ref={stageLabelRef} className="assembly-rail-label">
              {reducedMotion ? ASSEMBLY_MILESTONES[5].label : ASSEMBLY_MILESTONES[0].label}
            </span>
          </div>
        </div>

        {/* BOTTOM TELEMETRY SCRUB READOUT (Inspired by reference) */}
        <div className="assembly-bottom-telemetry" aria-hidden="true">
          <span>SCROLL</span>
          <span ref={percentRef} className="assembly-percent-num">
            {reducedMotion ? '100%' : '0%'}
          </span>
          <span>TO ASSEMBLE</span>
        </div>
      </div>
    </section>
  );
}
