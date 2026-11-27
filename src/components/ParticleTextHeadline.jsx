import React, { useEffect, useRef, useState } from 'react';

const LINES = ["LET'S BUILD", 'SOMETHING', 'INTELLIGENT.'];

// Rich editorial-tech palette for cinematic incoming light/ink particles
const FLIGHT_PALETTE = [
  [16, 185, 129],  // Emerald
  [6, 182, 212],   // Cyan
  [59, 130, 246],  // Electric Blue
  [139, 92, 246],  // Violet
  [20, 20, 19],    // Deep Ink
];

function parseRgb(colorStr) {
  const m = colorStr && colorStr.match(/\d+/g);
  if (m && m.length >= 3) {
    return [Number(m[0]), Number(m[1]), Number(m[2])];
  }
  return [20, 20, 19];
}

// Smooth cinematic quintic ease-out (long, velvety deceleration at the end)
function easeOutQuint(t) {
  return t >= 1 ? 1 : 1 - Math.pow(1 - t, 5);
}

// Smooth cubic ease-in-out for swirl decay
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ParticleTextHeadline() {
  const wrapperRef = useRef(null);
  const textRef = useRef(null);
  const canvasRef = useRef(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const triggeredRef = useRef(false);
  const startTimeRef = useRef(0);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const particlesRef = useRef([]);
  const dimsRef = useRef({ w: 0, h: 0, padX: 90, padY: 80, dpr: 1, dotRadius: 1.4 });
  const rafRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCanvasReady(false);
      return;
    }

    let cancelled = false;
    let resizeTimer = null;

    const buildParticles = () => {
      const textEl = textRef.current;
      const canvas = canvasRef.current;
      if (!textEl || !canvas || cancelled) return;

      const rect = textEl.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      const style = window.getComputedStyle(textEl);
      const fontSize = parseFloat(style.fontSize) || 64;
      const fontWeight = style.fontWeight || '600';
      const fontFamily = style.fontFamily || 'Cormorant Garamond, Georgia, serif';
      const lineHeightPx = parseFloat(style.lineHeight) || fontSize * 0.94;
      const letterSpacing = style.letterSpacing || '-0.03em';
      const inkRgb = parseRgb(style.color);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const padX = 90;
      const padY = 80;
      const w = Math.ceil(rect.width);
      const h = Math.ceil(rect.height);

      // Offscreen text rasterizer
      const offscreen = document.createElement('canvas');
      offscreen.width = w;
      offscreen.height = h;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      octx.clearRect(0, 0, w, h);
      octx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      if ('letterSpacing' in octx) {
        octx.letterSpacing = letterSpacing;
      }
      octx.fillStyle = '#000000';
      octx.textBaseline = 'top';

      const verticalOffset = Math.max(0, (lineHeightPx - fontSize) * 0.5);
      LINES.forEach((line, idx) => {
        const y = idx * lineHeightPx + verticalOffset;
        octx.fillText(line, 0, y);
      });

      const imgData = octx.getImageData(0, 0, w, h).data;

      const gap = w < 460 ? 2.5 : w < 720 ? 3.0 : 3.4;
      const dotRadius = gap * 0.44;
      const particles = [];
      const centerX = w * 0.5 + padX;
      const centerY = h * 0.5 + padY;

      for (let py = 0; py < h; py += gap) {
        const lineIndex = Math.min(2, Math.floor(py / Math.max(1, lineHeightPx)));
        for (let px = 0; px < w; px += gap) {
          const ix = Math.round(px);
          const iy = Math.round(py);
          if (ix >= w || iy >= h) continue;
          const alpha = imgData[(iy * w + ix) * 4 + 3];
          if (alpha > 95) {
            const tx = px + padX;
            const ty = py + padY;

            // Cinematic orbital origin: wide sweeping spiral around focal center
            const dx = tx - centerX;
            const dy = ty - centerY;
            const baseAngle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.4;
            const dist = 130 + Math.random() * Math.max(w * 0.65, 260);
            const sx = tx + Math.cos(baseAngle) * dist;
            const sy = ty + Math.sin(baseAngle) * dist * 0.62;

            // Virtual Z-depth for 3D camera parallax & size scaling during flight
            const zDepth = (Math.random() - 0.35) * 1.6; // -0.56 (far) to +1.04 (near)

            // Perpendicular swirl amplitude for curved gravitational arc
            const swirlSign = Math.random() > 0.5 ? 1 : -1;
            const swirlAmp = swirlSign * (28 + Math.random() * 68);

            const startColor =
              FLIGHT_PALETTE[Math.floor(Math.random() * FLIGHT_PALETTE.length)];

            // Choreographed 3-act timing across the 3 lines + left-to-right wave
            const normalizedX = px / Math.max(1, w);
            const actDelay = lineIndex * 180;
            const waveDelay = normalizedX * 260 + Math.random() * 140;
            const delay = actDelay + waveDelay;

            // Longer, velvet deceleration especially on the final word "INTELLIGENT."
            const duration =
              1250 + lineIndex * 160 + Math.random() * 340;

            particles.push({
              tx,
              ty,
              sx,
              sy,
              x: sx,
              y: sy,
              prevX: sx,
              prevY: sy,
              ox: 0,
              oy: 0,
              zDepth,
              swirlAmp,
              delay,
              duration,
              startColor,
              inkColor: inkRgb,
              alphaNorm: Math.min(1, alpha / 220),
              sizeJitter: 0.92 + Math.random() * 0.16,
            });
          }
        }
      }

      canvas.width = Math.ceil((w + padX * 2) * dpr);
      canvas.height = Math.ceil((h + padY * 2) * dpr);
      dimsRef.current = { w, h, padX, padY, dpr, dotRadius };
      particlesRef.current = particles;
      setCanvasReady(true);

      if (triggeredRef.current) {
        drawFrame(performance.now());
      }
    };

    const drawFrame = (now) => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { w, h, padX, padY, dpr, dotRadius } = dimsRef.current;
      const particles = particlesRef.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w + padX * 2, h + padY * 2);

      if (!triggeredRef.current) return;

      const elapsed = now - startTimeRef.current;
      const ptr = pointerRef.current;
      let needsNextFrame = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const localTime = elapsed - p.delay;

        if (localTime <= 0) {
          needsNextFrame = true;
          continue;
        }

        const rawT = Math.min(1, localTime / p.duration);
        const eased = easeOutQuint(rawT);
        if (rawT < 1) needsNextFrame = true;

        // Linear interpolation + perpendicular orbital swirl curve
        const linX = p.sx + (p.tx - p.sx) * eased;
        const linY = p.sy + (p.ty - p.sy) * eased;

        const dirX = p.tx - p.sx;
        const dirY = p.ty - p.sy;
        const len = Math.hypot(dirX, dirY) || 1;
        const perpX = -dirY / len;
        const perpY = dirX / len;

        // Swirl peaks mid-flight and resolves cleanly to 0 at target
        const swirlFactor = Math.sin(eased * Math.PI) * (1 - easeInOutCubic(rawT));
        const baseX = linX + perpX * p.swirlAmp * swirlFactor;
        const baseY = linY + perpY * p.swirlAmp * swirlFactor;

        // Interactive cursor magnetic ripple once mostly settled
        if (ptr.active && rawT > 0.82) {
          const dx = baseX + p.ox - ptr.x;
          const dy = baseY + p.oy - ptr.y;
          const distSq = dx * dx + dy * dy;
          const repelR = 54;
          if (distSq < repelR * repelR && distSq > 0.1) {
            const dist = Math.sqrt(distSq);
            const force = ((repelR - dist) / repelR) * 16;
            p.ox += ((dx / dist) * force - p.ox) * 0.22;
            p.oy += ((dy / dist) * force - p.oy) * 0.22;
            needsNextFrame = true;
          } else if (Math.abs(p.ox) > 0.08 || Math.abs(p.oy) > 0.08) {
            p.ox *= 0.86;
            p.oy *= 0.86;
            needsNextFrame = true;
          } else {
            p.ox = 0;
            p.oy = 0;
          }
        } else if (Math.abs(p.ox) > 0.08 || Math.abs(p.oy) > 0.08) {
          p.ox *= 0.86;
          p.oy *= 0.86;
          needsNextFrame = true;
        } else {
          p.ox = 0;
          p.oy = 0;
        }

        p.prevX = p.x;
        p.prevY = p.y;
        p.x = baseX + p.ox;
        p.y = baseY + p.oy;

        // Z-depth scale resolves smoothly to 1.0 as particle lands on focal plane
        const depthScale = 1 + p.zDepth * 0.55 * (1 - eased);
        const radius = Math.max(0.55, dotRadius * p.sizeJitter * depthScale);

        // Color transitions from vivid flight palette into crisp editorial ink
        const colorMix = Math.min(1, Math.max(0, (rawT - 0.42) / 0.50));
        const r = Math.round(
          p.startColor[0] + (p.inkColor[0] - p.startColor[0]) * colorMix
        );
        const g = Math.round(
          p.startColor[1] + (p.inkColor[1] - p.startColor[1]) * colorMix
        );
        const b = Math.round(
          p.startColor[2] + (p.inkColor[2] - p.startColor[2]) * colorMix
        );

        // Soft fade-in + subtle depth attenuation in flight
        const fadeIn = Math.min(1, rawT * 3.2);
        const depthAlpha = rawT < 1 ? Math.max(0.35, 1 - Math.abs(p.zDepth) * 0.25 * (1 - eased)) : 1;
        const dotAlpha = fadeIn * depthAlpha * p.alphaNorm;

        // Subtle cinematic motion-blur streak during high-velocity approach
        if (rawT > 0.04 && rawT < 0.72) {
          const vx = p.x - p.prevX;
          const vy = p.y - p.prevY;
          const speedSq = vx * vx + vy * vy;
          if (speedSq > 4) {
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(dotAlpha * 0.28).toFixed(3)})`;
            ctx.lineWidth = radius * 1.35;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p.x - vx * 1.4, p.y - vy * 1.4);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (needsNextFrame && !cancelled) {
        rafRef.current = requestAnimationFrame(drawFrame);
      } else {
        rafRef.current = 0;
      }
    };

    const kickAnimation = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(drawFrame);
    };

    const init = async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Fallback immediately
      }
      if (!cancelled) buildParticles();
    };

    init();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !triggeredRef.current) {
            triggeredRef.current = true;
            startTimeRef.current = performance.now();
            kickAnimation();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.22 }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildParticles();
        if (triggeredRef.current) kickAnimation();
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    const canvas = canvasRef.current;
    const onPointerMove = (e) => {
      if (!canvas || !triggeredRef.current) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      if (!rafRef.current) kickAnimation();
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
      if (triggeredRef.current && !rafRef.current) kickAnimation();
    };

    if (canvas) {
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="particle-headline-wrap">
      <h2
        ref={textRef}
        className={`contact-headline ${canvasReady ? 'is-particle-active' : ''}`}
      >
        LET&apos;S BUILD
        <br />
        SOMETHING
        <br />
        INTELLIGENT.
      </h2>
      <canvas
        ref={canvasRef}
        className="particle-headline-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
