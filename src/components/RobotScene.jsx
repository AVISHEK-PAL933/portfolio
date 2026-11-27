import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { RobotFallback } from './RobotSceneFallback';
import {
  createRobotMaterials,
  hasWebGLSupport,
  usePrefersReducedMotion,
} from './RobotMaterials';

class CanvasErrorBoundary extends Component {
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

const PROJECT_CHAPTERS = new Set([
  'agriculture',
  'recruitment',
  'aviation',
  'mobility',
  'biometrics',
]);

function getChapterTransform(chapter, side, viewport) {
  const halfW = viewport.width / 2;
  const halfH = viewport.height / 2;

  if (PROJECT_CHAPTERS.has(chapter) || chapter === 'projects') {
    const isLeft = side === 'left';
    const xOffset = Math.max(1.3, halfW - 0.5);
    return {
      x: isLeft ? -xOffset : xOffset,
      y: -halfH + 0.78,
      z: 0,
      rotY: isLeft ? 0.45 : -0.45,
      scale: 0.32,
    };
  }

  if (chapter === 'contact') {
    return {
      x: Math.max(1.3, halfW - 0.65),
      y: -halfH + 0.96,
      z: 0,
      rotY: -0.35,
      scale: 0.48,
    };
  }

  // About, Skills, Experience
  return {
    x: Math.max(1.3, halfW - 0.54),
    y: -halfH + 0.88,
    z: 0,
    rotY: -0.48,
    scale: 0.36,
  };
}

function StoryContextProps({ chapter, reducedMotion, hideSkillsOrbit }) {
  const orbitRef = useRef();

  useFrame((_, delta) => {
    if (!orbitRef.current || reducedMotion) return;
    orbitRef.current.rotation.y += delta * 0.45;
  });

  const showNeural = chapter === 'skills' && !hideSkillsOrbit;
  const showAgri = chapter === 'agriculture';
  const showDocs = chapter === 'recruitment';
  const showAviation = chapter === 'aviation';
  const showMobility = chapter === 'mobility';
  const showBiometrics = chapter === 'biometrics';

  const anyProp =
    showNeural || showAgri || showDocs || showAviation || showMobility || showBiometrics;

  if (!anyProp) return null;

  return (
    <group ref={orbitRef} scale={0.78}>
      {showNeural && (
        <group>
          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.25, 0.012, 12, 64]} />
            <meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={0.9} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const angle = (i / 5) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1.25, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 1.25]}
              >
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial color="#2563EB" emissive="#60A5FA" emissiveIntensity={1.2} />
              </mesh>
            );
          })}
        </group>
      )}

      {showAgri && (
        <group>
          <mesh rotation={[Math.PI / 2.2, 0.15, 0]}>
            <torusGeometry args={[1.18, 0.01, 10, 56]} />
            <meshStandardMaterial color="#2E7D32" roughness={0.4} />
          </mesh>
          {[0, 1, 2].map((i) => {
            const angle = (i / 3) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1.15, 0.15 * i - 0.1, Math.sin(angle) * 1.15]}
                rotation={[0.4, angle, 0.5]}
                scale={[0.14, 0.26, 0.03]}
              >
                <sphereGeometry args={[1, 14, 14]} />
                <meshStandardMaterial color="#4D7C5B" roughness={0.35} />
              </mesh>
            );
          })}
        </group>
      )}

      {showDocs && (
        <group>
          {[-0.95, 0.95].map((xPos, idx) => (
            <mesh
              key={idx}
              position={[xPos, idx === 0 ? 0.22 : -0.1, idx === 0 ? 0.2 : -0.2]}
              rotation={[0.15, idx === 0 ? 0.35 : -0.35, idx === 0 ? -0.08 : 0.08]}
            >
              <boxGeometry args={[0.36, 0.48, 0.02]} />
              <meshPhysicalMaterial
                color="#FAF7F2"
                roughness={0.2}
                transmission={0.25}
                transparent
                opacity={0.9}
              />
            </mesh>
          ))}
        </group>
      )}

      {showAviation && (
        <group>
          <mesh rotation={[Math.PI / 2.5, -0.35, 0]}>
            <torusGeometry args={[1.28, 0.012, 12, 64]} />
            <meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={1} />
          </mesh>
          <mesh position={[1.28, 0.12, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.06, 0.18, 12]} />
            <meshStandardMaterial color="#161513" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      )}

      {showMobility && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
            <torusGeometry args={[1.15, 0.016, 12, 64]} />
            <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.95} />
          </mesh>
          <mesh position={[1.15, -0.42, 0]}>
            <boxGeometry args={[0.16, 0.08, 0.09]} />
            <meshStandardMaterial color="#18181B" metalness={0.5} roughness={0.25} />
          </mesh>
        </group>
      )}

      {showBiometrics && (
        <group>
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const yOffset = Math.sin(i * 1.4) * 0.25;
            return (
              <mesh key={i} position={[Math.cos(angle) * 1.2, yOffset, Math.sin(angle) * 1.2]}>
                <sphereGeometry args={[0.042, 12, 12]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#7C3AED' : '#C4B5FD'}
                  emissive={i % 2 === 0 ? '#8B5CF6' : '#A78BFA'}
                  emissiveIntensity={1.1}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
}

const MAGIC_THEMES = {
  agriculture: {
    primary: '#3B7A4B',
    glow: '#86EFAC',
    accent: '#FBBF24',
    shape: 'leaf',
  },
  recruitment: {
    primary: '#FFFFFF',
    glow: '#E2E8F0',
    accent: '#475569',
    shape: 'dossier',
  },
  aviation: {
    primary: '#2563EB',
    glow: '#93C5FD',
    accent: '#FAF7F2',
    shape: 'aero',
  },
  mobility: {
    primary: '#DC2626',
    glow: '#F87171',
    accent: '#18181B',
    shape: 'route',
  },
  biometrics: {
    primary: '#8B5CF6',
    glow: '#C4B5FD',
    accent: '#7C3AED',
    shape: 'pulse',
  },
};

const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  delay: (i / 14) * 0.55,
  ySpread: ((i % 5) - 2) * 0.22 + (i % 2 === 0 ? 0.08 : -0.06),
  zSpread: (((i * 3) % 5) - 2) * 0.14,
  speed: 1.05 + (i % 4) * 0.22,
  swirl: (i % 2 === 0 ? 1 : -1) * (1.8 + (i % 3) * 0.6),
  baseScale: 0.72 + (i % 3) * 0.22,
  isSpark: i % 3 === 0,
}));

function MagicBurstParticles({ chapter, side, burstProgressRef, reducedMotion }) {
  const particleRefs = useRef([]);
  const waveRingRef = useRef();
  const theme = MAGIC_THEMES[chapter] || MAGIC_THEMES.agriculture;
  const inwardDir = side === 'left' ? 1 : -1;

  useFrame((_, delta) => {
    const bp = burstProgressRef.current; // 0..1 during 2.6s burst, >=1 when idle
    const active = !reducedMotion && bp > 0.001 && bp < 1.0;

    if (waveRingRef.current) {
      waveRingRef.current.visible = active && bp < 0.7;
      if (waveRingRef.current.visible) {
        const ringT = bp / 0.7;
        waveRingRef.current.scale.setScalar(0.35 + ringT * 1.9);
        waveRingRef.current.position.x = inwardDir * ringT * 0.65;
        if (waveRingRef.current.material) {
          waveRingRef.current.material.opacity = Math.sin(ringT * Math.PI) * 0.55;
        }
      }
    }

    BURST_PARTICLES.forEach((cfg, idx) => {
      const mesh = particleRefs.current[idx];
      if (!mesh) return;

      if (!active) {
        mesh.visible = false;
        return;
      }

      const localLife = (bp - cfg.delay) / (1 - cfg.delay);
      if (localLife <= 0 || localLife >= 1) {
        mesh.visible = false;
        return;
      }

      mesh.visible = true;
      const easeOut = 1 - Math.pow(1 - localLife, 2.2);

      // Arc gracefully from the robot's extended hand/core inward toward the project card
      const travelX = inwardDir * (0.42 + easeOut * 3.4 * cfg.speed);
      const liftY =
        0.16 +
        cfg.ySpread * easeOut * 1.8 +
        Math.sin(localLife * Math.PI) * 0.35;
      const driftZ =
        0.25 +
        cfg.zSpread * easeOut +
        Math.sin(localLife * Math.PI * 2) * 0.16;

      mesh.position.set(travelX, liftY, driftZ);
      mesh.rotation.x += delta * cfg.swirl;
      mesh.rotation.y += delta * cfg.swirl * 1.15;
      mesh.rotation.z += delta * cfg.swirl * 0.7;

      const popScale = Math.sin(localLife * Math.PI) * cfg.baseScale;
      if (theme.shape === 'leaf' && !cfg.isSpark) {
        mesh.scale.set(popScale * 0.16, popScale * 0.28, popScale * 0.04);
      } else if (theme.shape === 'dossier' && !cfg.isSpark) {
        mesh.scale.set(popScale * 0.22, popScale * 0.28, popScale * 0.025);
      } else {
        mesh.scale.setScalar(popScale * (cfg.isSpark ? 0.075 : 0.11));
      }
    });
  });

  return (
    <group>
      <mesh
        ref={waveRingRef}
        position={[0, 0.17, 0.32]}
        rotation={[0, Math.PI / 2, 0]}
        visible={false}
      >
        <torusGeometry args={[0.55, 0.015, 10, 40]} />
        <meshBasicMaterial color={theme.glow} transparent opacity={0.45} />
      </mesh>

      {BURST_PARTICLES.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            particleRefs.current[idx] = el;
          }}
          visible={false}
        >
          {cfg.isSpark ? (
            <octahedronGeometry args={[1, 0]} />
          ) : theme.shape === 'leaf' ? (
            <sphereGeometry args={[1, 10, 10]} />
          ) : theme.shape === 'dossier' ? (
            <boxGeometry args={[1, 1, 1]} />
          ) : theme.shape === 'aero' ? (
            <coneGeometry args={[0.85, 1.8, 4]} />
          ) : (
            <octahedronGeometry args={[1, 1]} />
          )}
          <meshStandardMaterial
            color={cfg.isSpark ? theme.accent : theme.primary}
            emissive={cfg.isSpark ? theme.glow : theme.primary}
            emissiveIntensity={cfg.isSpark ? 1.85 : 0.75}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

const MEMORY_MOTES = Array.from({ length: 10 }, (_, i) => ({
  delay: (i / 10) * 0.45,
  yOffset: ((i % 5) - 2) * 0.32,
  zOffset: ((i % 3) - 1) * 0.25,
  speed: 0.9 + (i % 3) * 0.25,
}));

const INK_SPARKS = Array.from({ length: 14 }, (_, i) => ({
  delay: (i / 14) * 0.72,
  yOffset: ((i % 5) - 2) * 0.16,
  zOffset: ((i % 3) - 1) * 0.12,
  speed: 0.85 + (i % 3) * 0.25,
  isPink: i % 2 === 0,
}));

function QuillInkTrail({ writeProgressRef, reducedMotion }) {
  const sparkRefs = useRef([]);
  const pinkBeamRef = useRef();
  const blueBeamRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const wp = writeProgressRef.current;
    const active = !reducedMotion && wp > 0.001 && wp < 1.0;

    // Dual-tone Pink + Blue translucent light rays projecting leftward from the robot's hand
    if (pinkBeamRef.current && blueBeamRef.current) {
      pinkBeamRef.current.visible = active;
      blueBeamRef.current.visible = active;
      if (active) {
        const fade = Math.sin(wp * Math.PI);
        const sweep = Math.sin(t * 2.4) * 0.16;
        pinkBeamRef.current.rotation.z = Math.PI / 2 + sweep + 0.07;
        blueBeamRef.current.rotation.z = Math.PI / 2 + sweep - 0.07;
        if (pinkBeamRef.current.material) {
          pinkBeamRef.current.material.opacity = fade * 0.26;
        }
        if (blueBeamRef.current.material) {
          blueBeamRef.current.material.opacity = fade * 0.26;
        }
      }
    }

    INK_SPARKS.forEach((cfg, idx) => {
      const mesh = sparkRefs.current[idx];
      if (!mesh) return;
      if (!active) {
        mesh.visible = false;
        return;
      }
      const localT = ((wp * 2.6) - cfg.delay) % 1;
      if (localT <= 0 || localT >= 0.9) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const life = localT / 0.9;
      const easeOut = 1 - Math.pow(1 - life, 2);
      // Stream smoothly leftward from the robot's raised hand toward the Skills rows
      mesh.position.set(
        -0.55 - easeOut * 2.4 * cfg.speed,
        0.16 + cfg.yOffset * easeOut + Math.sin(life * Math.PI) * 0.18,
        0.25 + cfg.zOffset * easeOut
      );
      mesh.scale.setScalar(Math.sin(life * Math.PI) * 0.052);
    });
  });

  return (
    <group>
      {/* Pink light beam from hand */}
      <mesh
        ref={pinkBeamRef}
        position={[-1.45, 0.18, 0.22]}
        rotation={[0, 0.18, Math.PI / 2]}
        visible={false}
      >
        <coneGeometry args={[0.42, 2.1, 20, 1, true]} />
        <meshBasicMaterial
          color="#F472B6"
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Blue light beam from hand */}
      <mesh
        ref={blueBeamRef}
        position={[-1.45, 0.12, 0.28]}
        rotation={[0, 0.22, Math.PI / 2]}
        visible={false}
      >
        <coneGeometry args={[0.46, 2.25, 20, 1, true]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {INK_SPARKS.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            sparkRefs.current[idx] = el;
          }}
          visible={false}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={cfg.isPink ? '#F472B6' : '#38BDF8'}
            emissive={cfg.isPink ? '#EC4899' : '#3B82F6'}
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}
    </group>
  );
}

function ScanAndMemorizeEffect({ scanProgressRef, reducedMotion }) {
  const beamRef = useRef();
  const memoryRingRef = useRef();
  const moteRefs = useRef([]);

  useFrame((_, delta) => {
    const sp = scanProgressRef.current; // 0..1 over 3.2s, >=1 when done
    const active = !reducedMotion && sp > 0.001 && sp < 1.0;

    // Phase 1 (0 -> 0.58): sweeping optical scanner beam from visor toward About bio
    if (beamRef.current) {
      const scanActive = active && sp < 0.62;
      beamRef.current.visible = scanActive;
      if (scanActive) {
        const st = sp / 0.62;
        const sweep = Math.sin(st * Math.PI * 2.5); // vertical scan oscillation
        beamRef.current.rotation.z = Math.PI / 2 + sweep * 0.22;
        beamRef.current.rotation.y = 0.25;
        if (beamRef.current.material) {
          beamRef.current.material.opacity = Math.sin(st * Math.PI) * 0.32;
        }
      }
    }

    // Absorbed data motes flowing from About cards -> into robot AI Core
    MEMORY_MOTES.forEach((cfg, idx) => {
      const mesh = moteRefs.current[idx];
      if (!mesh) return;
      const moteActive = active && sp < 0.78;
      if (!moteActive) {
        mesh.visible = false;
        return;
      }
      const localT = (sp / 0.78 - cfg.delay) / (1 - cfg.delay);
      if (localT <= 0 || localT >= 1) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const easeIn = localT * localT;
      mesh.position.set(
        THREE.MathUtils.lerp(-2.6, 0.0, easeIn),
        THREE.MathUtils.lerp(0.25 + cfg.yOffset, 0.17, easeIn),
        THREE.MathUtils.lerp(0.2 + cfg.zOffset, 0.33, easeIn)
      );
      mesh.rotation.y += delta * 4 * cfg.speed;
      const s = Math.sin(localT * Math.PI) * 0.065;
      mesh.scale.setScalar(s);
    });

    // Phase 2 (0.58 -> 1.0): closing memory-lock ring around AI Core
    if (memoryRingRef.current) {
      const memActive = active && sp >= 0.55;
      memoryRingRef.current.visible = memActive;
      if (memActive) {
        const mt = (sp - 0.55) / 0.45;
        const shrink = THREE.MathUtils.lerp(1.45, 0.22, mt);
        memoryRingRef.current.scale.setScalar(shrink);
        if (memoryRingRef.current.material) {
          memoryRingRef.current.material.opacity = Math.sin(mt * Math.PI) * 0.72;
        }
      }
    }
  });

  return (
    <group>
      {/* Translucent optical scan cone projecting leftward from the visor */}
      <mesh
        ref={beamRef}
        position={[-1.05, 0.68, 0.28]}
        rotation={[0, 0.25, Math.PI / 2]}
        visible={false}
      >
        <coneGeometry args={[0.62, 2.2, 24, 1, true]} />
        <meshBasicMaterial
          color="#60A5FA"
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Absorbed data motes */}
      {MEMORY_MOTES.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            moteRefs.current[idx] = el;
          }}
          visible={false}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#3B82F6"
            emissiveIntensity={2}
          />
        </mesh>
      ))}

      {/* Concentric memory-lock pulse ring */}
      <mesh
        ref={memoryRingRef}
        position={[0, 0.17, 0.34]}
        visible={false}
      >
        <torusGeometry args={[0.45, 0.014, 10, 36]} />
        <meshBasicMaterial color="#93C5FD" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

const CROWN_LEAF_ANGLES = [0, 0.52, -0.52, 1.05, -1.05, 1.58, -1.58];

/**
 * Sculpted 3D crown worn by the robot when visiting each project:
 * - agriculture: Green botanical leaf laurel crown
 * - recruitment: Architectural gold spires crown
 * - aviation: Aero winged sky-blue crest
 * - mobility: Teal navigator halo crown
 * - biometrics: Coral kinetic chevron crown
 */
function ProjectCrown({ chapter, reducedMotion }) {
  const crownRef = useRef();
  const isProject = PROJECT_CHAPTERS.has(chapter);

  useFrame((state, delta) => {
    if (!crownRef.current) return;
    const targetScale = isProject ? 1 : 0.001;
    const nextScale = THREE.MathUtils.damp(crownRef.current.scale.x, targetScale, 7, delta);
    crownRef.current.scale.setScalar(nextScale);
    crownRef.current.visible = nextScale > 0.02;

    if (!reducedMotion && crownRef.current.visible) {
      const t = state.clock.getElapsedTime();
      crownRef.current.position.y = 0.31 + Math.sin(t * 2.2) * 0.012;
    }
  });

  return (
    <group ref={crownRef} position={[0, 0.31, 0.02]} rotation={[-0.12, 0, 0]} scale={0.001} visible={false}>
      {chapter === 'agriculture' && (
        <group>
          {/* Vine circlet */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.25, 0.014, 10, 32]} />
            <meshStandardMaterial color="#2E7D4B" roughness={0.4} />
          </mesh>
          {/* Sculpted green botanical leaves */}
          {CROWN_LEAF_ANGLES.map((ang, i) => (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh
                position={[0, 0.08 + (i === 0 ? 0.03 : 0), 0.25]}
                rotation={[-0.35, 0, i % 2 === 0 ? 0.22 : -0.22]}
                scale={[0.055, 0.115, 0.016]}
              >
                <sphereGeometry args={[1, 12, 12]} />
                <meshStandardMaterial
                  color={i === 0 ? '#22C55E' : '#2E7D4B'}
                  emissive="#16A34A"
                  emissiveIntensity={0.28}
                  roughness={0.35}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {chapter === 'recruitment' && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.016, 10, 32]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.18} />
          </mesh>
          {[-0.9, -0.45, 0, 0.45, 0.9].map((ang, i) => (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh position={[0, i === 2 ? 0.11 : 0.075, 0.24]}>
                <coneGeometry args={[0.032, i === 2 ? 0.16 : 0.11, 4]} />
                <meshStandardMaterial color="#FFFFFF" emissive="#E2E8F0" emissiveIntensity={0.45} metalness={0.35} roughness={0.18} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {chapter === 'aviation' && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.014, 10, 32]} />
            <meshStandardMaterial color="#C5C0B6" metalness={0.88} roughness={0.2} />
          </mesh>
          {/* Left & right swept aero wings */}
          <mesh position={[-0.24, 0.08, 0.06]} rotation={[0.15, 0.3, 0.48]} scale={[0.18, 0.055, 0.02]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.5} metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0.24, 0.08, 0.06]} rotation={[0.15, -0.3, -0.48]} scale={[0.18, 0.055, 0.02]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.5} metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.09, 0.24]}>
            <octahedronGeometry args={[0.045, 0]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.4} />
          </mesh>
        </group>
      )}

      {chapter === 'mobility' && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.25, 0.016, 12, 36]} />
            <meshStandardMaterial color="#18181B" metalness={0.8} roughness={0.22} />
          </mesh>
          {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((ang, i) => (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh position={[0, 0.05, 0.25]}>
                <octahedronGeometry args={[0.036, 0]} />
                <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={1.5} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {chapter === 'biometrics' && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.015, 10, 32]} />
            <meshStandardMaterial color="#7C3AED" metalness={0.7} roughness={0.22} />
          </mesh>
          {[-0.6, 0, 0.6].map((ang, i) => (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh position={[0, i === 1 ? 0.1 : 0.07, 0.24]} rotation={[0.2, 0, 0]}>
                <coneGeometry args={[0.036, i === 1 ? 0.14 : 0.1, 6]} />
                <meshStandardMaterial color="#C4B5FD" emissive="#8B5CF6" emissiveIntensity={1.05} />
              </mesh>
            </group>
          ))}
        </group>
      )}
      {chapter !== 'agriculture' &&
        chapter !== 'recruitment' &&
        chapter !== 'aviation' &&
        chapter !== 'mobility' &&
        chapter !== 'biometrics' && (
          <group>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.24, 0.015, 10, 32]} />
              <meshStandardMaterial color="#C5C0B6" metalness={0.82} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.08, 0.24]}>
              <octahedronGeometry args={[0.042, 0]} />
              <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.2} />
            </mesh>
          </group>
        )}
    </group>
  );
}

/**
 * Full assembled robot matching the exact anatomy of RobotAssemblyScene.
 */
function AssembledCompanionRobot({ storyRef, pointerRef, reducedMotion }) {
  const { viewport } = useThree();
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const rightArmRef = useRef();
  const leftArmRef = useRef();
  const quillRef = useRef();
  const handPinkLightRef = useRef();
  const handBlueLightRef = useRef();
  const coreRef = useRef();
  const magicLightRef = useRef();

  const [activeChapter, setActiveChapter] = useState('about');
  const [activeSide, setActiveSide] = useState('right');
  const lastChapterRef = useRef('about');
  const lastBurstIdRef = useRef(0);
  const lastScanIdRef = useRef(0);
  const lastWriteIdRef = useRef(0);
  const burstElapsedRef = useRef(99);
  const burstProgressRef = useRef(1);
  const scanElapsedRef = useRef(99);
  const scanProgressRef = useRef(1);
  const writeElapsedRef = useRef(99);
  const writeProgressRef = useRef(1);
  const blinkTimerRef = useRef(0);

  const targetShellColorRef = useRef(new THREE.Color('#F7F3EA'));
  const targetAccentColorRef = useRef(new THREE.Color('#EAE3D5'));
  const targetEyeColorRef = useRef(new THREE.Color('#2563EB'));
  const targetEyeEmissiveRef = useRef(new THREE.Color('#3B82F6'));

  const materials = useMemo(() => createRobotMaterials(), []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const t = state.clock.getElapsedTime();
    const chapter = storyRef?.current?.chapter || 'about';
    const side = storyRef?.current?.side || 'right';
    const burstId = storyRef?.current?.magicBurstId || 0;
    const scanId = storyRef?.current?.scanBurstId || 0;
    const writeId = storyRef?.current?.writeBurstId || 0;

    if (chapter !== lastChapterRef.current) {
      lastChapterRef.current = chapter;
      setActiveChapter(chapter);
      setActiveSide(side);
    }

    // Trigger 2.6s cinematic magic-release burst whenever entering a project
    if (burstId !== lastBurstIdRef.current) {
      lastBurstIdRef.current = burstId;
      if (PROJECT_CHAPTERS.has(chapter)) {
        burstElapsedRef.current = 0;
        setActiveSide(side);
      }
    }

    // Trigger 3.2s scanning & memorising sequence when entering About
    if (scanId !== lastScanIdRef.current) {
      lastScanIdRef.current = scanId;
      if (chapter === 'about') {
        scanElapsedRef.current = 0;
      }
    }

    // Trigger 3.2s feather-quill writing sequence when entering Skills
    if (writeId !== lastWriteIdRef.current) {
      lastWriteIdRef.current = writeId;
      if (chapter === 'skills') {
        writeElapsedRef.current = 0;
      }
    }

    const BURST_DURATION = 2.6;
    if (burstElapsedRef.current < BURST_DURATION) {
      burstElapsedRef.current += delta;
      burstProgressRef.current = Math.min(1, burstElapsedRef.current / BURST_DURATION);
    } else {
      burstProgressRef.current = 1;
    }

    const SCAN_DURATION = 3.2;
    if (scanElapsedRef.current < SCAN_DURATION) {
      scanElapsedRef.current += delta;
      scanProgressRef.current = Math.min(1, scanElapsedRef.current / SCAN_DURATION);
    } else {
      scanProgressRef.current = 1;
    }

    const WRITE_DURATION = 4.2;
    if (writeElapsedRef.current < WRITE_DURATION) {
      writeElapsedRef.current += delta;
      writeProgressRef.current = Math.min(1, writeElapsedRef.current / WRITE_DURATION);
    } else {
      writeProgressRef.current = 1;
    }

    const bp = burstProgressRef.current;
    const sp = scanProgressRef.current;
    const wp = writeProgressRef.current;
    const isCasting = !reducedMotion && bp > 0 && bp < 1;
    const isScanning = !reducedMotion && sp > 0 && sp < 1;
    const isWriting = !reducedMotion && chapter === 'skills' && wp > 0 && wp < 1;
    const scanPhase = isScanning && sp < 0.62;
    const memorizePhase = isScanning && sp >= 0.62;
    const castWave = isCasting ? Math.sin(bp * Math.PI) : 0;

    // Smoothly shift robot body tint + eyes + AI Core color from live scroll theme (scalable for any project!)
    const rc = storyRef?.current?.robotColors;
    if (rc) {
      targetShellColorRef.current.setRGB(
        rc.robotShell[0] / 255,
        rc.robotShell[1] / 255,
        rc.robotShell[2] / 255
      );
      targetAccentColorRef.current.setRGB(
        rc.robotAccent[0] / 255,
        rc.robotAccent[1] / 255,
        rc.robotAccent[2] / 255
      );
      targetEyeColorRef.current.setRGB(
        rc.eyeColorRgb[0] / 255,
        rc.eyeColorRgb[1] / 255,
        rc.eyeColorRgb[2] / 255
      );
      targetEyeEmissiveRef.current.setRGB(
        rc.eyeGlowRgb[0] / 255,
        rc.eyeGlowRgb[1] / 255,
        rc.eyeGlowRgb[2] / 255
      );
    } else {
      targetShellColorRef.current.set('#F7F3EA');
      targetAccentColorRef.current.set('#EAE3D5');
      targetEyeColorRef.current.set('#2563EB');
      targetEyeEmissiveRef.current.set('#3B82F6');
    }

    const colorLerp = Math.min(1, delta * 7.5);
    materials.ceramicCream.color.lerp(targetShellColorRef.current, colorLerp);
    materials.warmAccentShell.color.lerp(targetAccentColorRef.current, colorLerp);
    materials.cobaltGlow.color.lerp(targetEyeColorRef.current, colorLerp);
    materials.cobaltGlow.emissive.lerp(targetEyeEmissiveRef.current, colorLerp);

    // Robot stays poised cleanly on the right side (never flies over text)
    const target = getChapterTransform(chapter, side, viewport);
    const dampSpeed = reducedMotion ? 12 : 4.2;

    rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, target.x, dampSpeed, delta);
    const hoverY = reducedMotion ? 0 : Math.sin(t * 1.45) * 0.05;
    rootRef.current.position.y = THREE.MathUtils.damp(
      rootRef.current.position.y,
      target.y + hoverY + castWave * 0.04,
      dampSpeed,
      delta
    );
    rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, target.z, dampSpeed, delta);

    const nextScale = THREE.MathUtils.damp(rootRef.current.scale.x, target.scale, dampSpeed, delta);
    rootRef.current.scale.setScalar(nextScale);

    const px = reducedMotion ? 0 : pointerRef.current.x;
    const py = reducedMotion ? 0 : pointerRef.current.y;
    const idleSpin = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.09;

    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      target.rotY + px * 0.22 + idleSpin,
      4.5,
      delta
    );
    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, -py * 0.08, 4.5, delta);

    if (headRef.current) {
      const scanLookY = scanPhase ? -0.32 : isWriting ? -0.28 : 0;
      const scanNodX = scanPhase
        ? Math.sin((sp / 0.62) * Math.PI * 2.5) * 0.14
        : memorizePhase
        ? Math.sin(((sp - 0.62) / 0.38) * Math.PI * 3) * 0.1
        : isWriting
        ? 0.08 + Math.sin(t * 2.4) * 0.05
        : 0;

      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        px * 0.24 + castWave * (side === 'left' ? 0.16 : -0.16) + scanLookY,
        6,
        delta
      );
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        -py * 0.15 + (reducedMotion ? 0 : Math.sin(t * 1.1) * 0.03) + scanNodX,
        6,
        delta
      );
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.z += delta * (1.1 + castWave * 4.0 + (isScanning || isWriting ? 3.2 : 0));
    }

    if (magicLightRef.current) {
      if (isScanning) {
        magicLightRef.current.intensity = Math.sin(sp * Math.PI) * 2.6;
        magicLightRef.current.color.set('#60A5FA');
      } else if (isWriting) {
        magicLightRef.current.intensity = Math.sin(wp * Math.PI) * 1.6;
        magicLightRef.current.color.set('#3B82F6');
      } else {
        magicLightRef.current.intensity = castWave * 2.4;
        magicLightRef.current.color.copy(targetEyeEmissiveRef.current);
      }
    }

    if (leftEyeRef.current && rightEyeRef.current && !reducedMotion) {
      blinkTimerRef.current += delta;
      const cycle = blinkTimerRef.current % 4.4;
      // Eyes narrow happily during memorise confirmation phase
      const targetEyeY = memorizePhase ? 0.45 : cycle > 4.22 ? 0.12 : 1;
      leftEyeRef.current.scale.y = THREE.MathUtils.damp(leftEyeRef.current.scale.y, targetEyeY, 24, delta);
      rightEyeRef.current.scale.y = THREE.MathUtils.damp(rightEyeRef.current.scale.y, targetEyeY, 24, delta);
    }

    if (rightArmRef.current && leftArmRef.current) {
      if (chapter === 'contact' && !reducedMotion) {
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(
          rightArmRef.current.rotation.z,
          2.25 + Math.sin(t * 5.2) * 0.22,
          5,
          delta
        );
        leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, 0.08, 5, delta);
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(leftArmRef.current.rotation.x, 0, 5, delta);
      } else if (chapter === 'skills' && !reducedMotion) {
        // Stand on the right side and project pink + blue light smoothly from the raised hand
        const strokeZ = isWriting ? -0.92 + Math.sin(t * 3.2) * 0.14 : -0.42 + Math.sin(t * 1.4) * 0.04;
        const strokeX = isWriting ? -0.52 + Math.cos(t * 2.2) * 0.12 : -0.22;
        leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, strokeZ, 6, delta);
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(leftArmRef.current.rotation.x, strokeX, 6, delta);
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, -0.08, 5, delta);
      } else if (isCasting) {
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(leftArmRef.current.rotation.x, 0, 6, delta);
        // Raise the inner arm toward the project card while releasing magic
        if (side === 'left') {
          rightArmRef.current.rotation.z = THREE.MathUtils.damp(
            rightArmRef.current.rotation.z,
            1.35 * castWave,
            7,
            delta
          );
          leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, 0.08, 5, delta);
        } else {
          leftArmRef.current.rotation.z = THREE.MathUtils.damp(
            leftArmRef.current.rotation.z,
            -1.35 * castWave,
            7,
            delta
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, -0.08, 5, delta);
        }
      } else {
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(leftArmRef.current.rotation.x, 0, 5, delta);
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(
          rightArmRef.current.rotation.z,
          -0.08 + (reducedMotion ? 0 : Math.sin(t * 1.4) * 0.04),
          5,
          delta
        );
        leftArmRef.current.rotation.z = THREE.MathUtils.damp(
          leftArmRef.current.rotation.z,
          0.08 - (reducedMotion ? 0 : Math.sin(t * 1.4) * 0.04),
          5,
          delta
        );
      }
    }

    if (quillRef.current) {
      const showQuill = chapter === 'skills';
      quillRef.current.visible = showQuill;
      if (showQuill && !reducedMotion) {
        quillRef.current.rotation.z = isWriting ? 0.48 + Math.sin(t * 3.6) * 0.08 : 0.42;
      }
    }

    if (handPinkLightRef.current && handBlueLightRef.current) {
      const glowStrength = isWriting ? Math.sin(wp * Math.PI) * 2.2 : chapter === 'skills' ? 0.45 : 0;
      handPinkLightRef.current.intensity = glowStrength;
      handBlueLightRef.current.intensity = glowStrength;
    }
  });

  const isExperienceSuit = activeChapter === 'experience';

  return (
    <group ref={rootRef} position={[2.2, -0.8, 0]} scale={0.38}>
      {/* TORSO */}
      <group position={[0, 0.05, 0]}>
        <mesh material={materials.ceramicCream} castShadow>
          <capsuleGeometry args={[0.32, 0.26, 16, 32]} />
        </mesh>
        <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.brushedMetal}>
          <torusGeometry args={[0.318, 0.018, 12, 36]} />
        </mesh>
        <mesh position={[0, -0.36, 0]} material={materials.warmAccentShell}>
          <cylinderGeometry args={[0.24, 0.2, 0.14, 24]} />
        </mesh>
        <mesh position={[0, 0.44, 0]} material={materials.darkTrim}>
          <cylinderGeometry args={[0.13, 0.16, 0.12, 24]} />
        </mesh>
        <mesh position={[0, 0.41, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.brushedMetal}>
          <torusGeometry args={[0.18, 0.02, 12, 32]} />
        </mesh>
        <mesh position={[0, 0.12, 0.29]} rotation={[Math.PI / 2, 0, 0]} material={materials.darkTrim}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 24]} />
        </mesh>
        <mesh position={[0, 0.12, 0.305]} material={materials.brushedMetal}>
          <torusGeometry args={[0.115, 0.015, 12, 32]} />
        </mesh>

        {/* TAILORED BLAZER & CRISP WHITE SHIRT (worn in Industry Application / Experience) */}
        {isExperienceSuit && (
          <group>
            {/* White button-down shirt front */}
            <mesh position={[0, 0.04, 0.03]}>
              <capsuleGeometry args={[0.326, 0.25, 14, 28]} />
              <meshStandardMaterial color="#F9F8F5" roughness={0.52} />
            </mesh>
            {/* Crisp white open collar flaps */}
            <mesh position={[-0.1, 0.34, 0.18]} rotation={[0.3, 0.25, -0.45]}>
              <boxGeometry args={[0.13, 0.09, 0.025]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
            </mesh>
            <mesh position={[0.1, 0.34, 0.18]} rotation={[0.3, -0.25, 0.45]}>
              <boxGeometry args={[0.13, 0.09, 0.025]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
            </mesh>
            {/* Tailored charcoal-black suit jacket back & sides */}
            <mesh position={[0, -0.02, -0.04]}>
              <capsuleGeometry args={[0.345, 0.29, 14, 28]} />
              <meshStandardMaterial color="#1A1B1F" roughness={0.75} metalness={0.05} />
            </mesh>
            {/* Left & right open jacket front panels framing the white shirt V */}
            <mesh position={[-0.19, -0.03, 0.16]} rotation={[0, -0.35, 0]}>
              <boxGeometry args={[0.24, 0.48, 0.24]} />
              <meshStandardMaterial color="#1A1B1F" roughness={0.75} />
            </mesh>
            <mesh position={[0.19, -0.03, 0.16]} rotation={[0, 0.35, 0]}>
              <boxGeometry args={[0.24, 0.48, 0.24]} />
              <meshStandardMaterial color="#1A1B1F" roughness={0.75} />
            </mesh>
            {/* Blazer lapels */}
            <mesh position={[-0.12, 0.17, 0.29]} rotation={[-0.18, -0.25, -0.28]}>
              <boxGeometry args={[0.075, 0.26, 0.028]} />
              <meshStandardMaterial color="#232429" roughness={0.65} />
            </mesh>
            <mesh position={[0.12, 0.17, 0.29]} rotation={[-0.18, 0.25, 0.28]}>
              <boxGeometry args={[0.075, 0.26, 0.028]} />
              <meshStandardMaterial color="#232429" roughness={0.65} />
            </mesh>
            {/* Pocket square accent */}
            <mesh position={[0.18, 0.16, 0.285]} rotation={[0, 0.3, 0.12]}>
              <boxGeometry args={[0.065, 0.028, 0.018]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
            </mesh>
            {/* Jacket buttons */}
            <mesh position={[0.04, -0.08, 0.335]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.015, 14]} />
              <meshStandardMaterial color="#3F3F46" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0.04, -0.18, 0.33]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.015, 14]} />
              <meshStandardMaterial color="#3F3F46" metalness={0.5} roughness={0.3} />
            </mesh>
            {/* Tailored trousers waistband */}
            <mesh position={[0, -0.35, 0]}>
              <cylinderGeometry args={[0.26, 0.22, 0.15, 24]} />
              <meshStandardMaterial color="#141519" roughness={0.72} />
            </mesh>
          </group>
        )}
      </group>

      {/* ACTIVE AI CORE (tucked behind white shirt when wearing suit) */}
      <group ref={coreRef} position={[0, 0.17, 0.33]} visible={!isExperienceSuit}>
        <mesh material={materials.cobaltGlow}>
          <octahedronGeometry args={[0.068, 1]} />
        </mesh>
        <mesh material={materials.cobaltGlow}>
          <torusGeometry args={[0.088, 0.012, 12, 28]} />
        </mesh>
        <pointLight ref={magicLightRef} color="#60A5FA" intensity={0} distance={4.5} />
      </group>

      {/* HEAD */}
      <group ref={headRef} position={[0, 0.72, 0]}>
        <mesh scale={[1.06, 0.84, 0.9]} material={materials.ceramicCream} castShadow>
          <sphereGeometry args={[0.42, 40, 32]} />
        </mesh>
        <mesh position={[-0.45, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.brushedMetal}>
          <cylinderGeometry args={[0.095, 0.095, 0.065, 24]} />
        </mesh>
        <mesh position={[0.45, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.brushedMetal}>
          <cylinderGeometry args={[0.095, 0.095, 0.065, 24]} />
        </mesh>
        <mesh position={[-0.485, 0.01, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.cobaltGlow}>
          <torusGeometry args={[0.052, 0.01, 10, 24]} />
        </mesh>
        <mesh position={[0.485, 0.01, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.cobaltGlow}>
          <torusGeometry args={[0.052, 0.01, 10, 24]} />
        </mesh>
        <mesh position={[0, 0.39, -0.02]} material={materials.brushedMetal}>
          <cylinderGeometry args={[0.015, 0.02, 0.12, 16]} />
        </mesh>
        <mesh position={[0, 0.46, -0.02]} material={materials.cobaltGlow}>
          <sphereGeometry args={[0.036, 16, 16]} />
        </mesh>
        <mesh position={[0, 0.01, 0.3]} scale={[0.88, 0.54, 0.38]} material={materials.visorGlass}>
          <sphereGeometry args={[0.37, 32, 24]} />
        </mesh>
        <mesh ref={leftEyeRef} position={[-0.12, 0.02, 0.43]} material={materials.cobaltGlow}>
          <capsuleGeometry args={[0.032, 0.05, 10, 16]} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.12, 0.02, 0.43]} material={materials.cobaltGlow}>
          <capsuleGeometry args={[0.032, 0.05, 10, 16]} />
        </mesh>
        <ProjectCrown chapter={activeChapter} reducedMotion={reducedMotion} />
      </group>

      {/* ARMS */}
      <group ref={leftArmRef} position={[-0.39, 0.22, 0]}>
        <mesh material={materials.brushedMetal}>
          <sphereGeometry args={[0.068, 18, 18]} />
        </mesh>
        <mesh position={[0, -0.2, 0]} material={materials.ceramicCream} castShadow>
          <capsuleGeometry args={[0.068, 0.24, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} material={materials.brushedMetal}>
          <cylinderGeometry args={[0.052, 0.044, 0.06, 16]} />
        </mesh>
        {isExperienceSuit && (
          <group>
            {/* Blazer sleeve + white shirt cuff */}
            <mesh position={[0, -0.17, 0]}>
              <capsuleGeometry args={[0.078, 0.22, 12, 18]} />
              <meshStandardMaterial color="#1A1B1F" roughness={0.75} />
            </mesh>
            <mesh position={[0, -0.32, 0]}>
              <cylinderGeometry args={[0.064, 0.062, 0.04, 16]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
            </mesh>
          </group>
        )}

        {/* FEATHER QUILL PEN (held in hand when writing Technical Foundations) */}
        <group ref={quillRef} position={[-0.04, -0.37, 0.08]} rotation={[0.35, 0.2, 0.45]} visible={false}>
          {/* Tapered gold/brass nib */}
          <mesh position={[0, -0.14, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.024, 0.09, 12]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.22} />
          </mesh>
          {/* Glowing pink & blue dual-tone light emitter at tip */}
          <mesh position={[0, -0.185, 0]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial color="#F472B6" emissive="#EC4899" emissiveIntensity={2.2} />
          </mesh>
          <pointLight ref={handPinkLightRef} position={[-0.06, -0.18, 0.05]} color="#EC4899" intensity={0} distance={2.8} />
          <pointLight ref={handBlueLightRef} position={[0.04, -0.18, 0.05]} color="#38BDF8" intensity={0} distance={2.8} />
          {/* Quill shaft */}
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.012, 0.018, 0.54, 10]} />
            <meshStandardMaterial color="#FAF7F2" roughness={0.35} />
          </mesh>
          {/* Sculpted cream-ivory feather vane */}
          <mesh position={[0.015, 0.24, 0]} rotation={[0, 0, -0.08]} scale={[0.085, 0.28, 0.016]}>
            <sphereGeometry args={[1, 14, 14]} />
            <meshStandardMaterial color="#FBF8F1" roughness={0.42} />
          </mesh>
          {/* Delicate cobalt feather tip accent */}
          <mesh position={[0.025, 0.42, 0]} rotation={[0, 0, -0.1]} scale={[0.045, 0.11, 0.014]}>
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={0.45} roughness={0.35} />
          </mesh>
        </group>
      </group>

      <group ref={rightArmRef} position={[0.39, 0.22, 0]}>
        <mesh material={materials.brushedMetal}>
          <sphereGeometry args={[0.068, 18, 18]} />
        </mesh>
        <mesh position={[0, -0.2, 0]} material={materials.ceramicCream} castShadow>
          <capsuleGeometry args={[0.068, 0.24, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} material={materials.brushedMetal}>
          <cylinderGeometry args={[0.052, 0.044, 0.06, 16]} />
        </mesh>
        {isExperienceSuit && (
          <group>
            <mesh position={[0, -0.17, 0]}>
              <capsuleGeometry args={[0.078, 0.22, 12, 18]} />
              <meshStandardMaterial color="#1A1B1F" roughness={0.75} />
            </mesh>
            <mesh position={[0, -0.32, 0]}>
              <cylinderGeometry args={[0.064, 0.062, 0.04, 16]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
            </mesh>
          </group>
        )}
      </group>

      {/* LEGS */}
      <group position={[-0.15, -0.37, 0]}>
        <mesh material={materials.brushedMetal}>
          <sphereGeometry args={[0.072, 18, 18]} />
        </mesh>
        <mesh position={[0, -0.22, 0]} material={materials.ceramicCream} castShadow>
          <capsuleGeometry args={[0.076, 0.24, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.41, 0.03]} material={materials.darkTrim}>
          <boxGeometry args={[0.14, 0.07, 0.21]} />
        </mesh>
        <mesh position={[0, -0.44, 0.03]} material={materials.brushedMetal}>
          <boxGeometry args={[0.15, 0.022, 0.22]} />
        </mesh>
        {isExperienceSuit && (
          <group>
            {/* Tailored black trousers + black & white-sole sneaker */}
            <mesh position={[0, -0.2, 0]}>
              <capsuleGeometry args={[0.086, 0.25, 12, 18]} />
              <meshStandardMaterial color="#141519" roughness={0.72} />
            </mesh>
            <mesh position={[0, -0.41, 0.035]}>
              <boxGeometry args={[0.148, 0.068, 0.225]} />
              <meshStandardMaterial color="#16171A" roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.448, 0.035]}>
              <boxGeometry args={[0.156, 0.026, 0.235]} />
              <meshStandardMaterial color="#F5F4F0" roughness={0.4} />
            </mesh>
          </group>
        )}
      </group>

      <group position={[0.15, -0.37, 0]}>
        <mesh material={materials.brushedMetal}>
          <sphereGeometry args={[0.072, 18, 18]} />
        </mesh>
        <mesh position={[0, -0.22, 0]} material={materials.ceramicCream} castShadow>
          <capsuleGeometry args={[0.076, 0.24, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.41, 0.03]} material={materials.darkTrim}>
          <boxGeometry args={[0.14, 0.07, 0.21]} />
        </mesh>
        <mesh position={[0, -0.44, 0.03]} material={materials.brushedMetal}>
          <boxGeometry args={[0.15, 0.022, 0.22]} />
        </mesh>
        {isExperienceSuit && (
          <group>
            <mesh position={[0, -0.2, 0]}>
              <capsuleGeometry args={[0.086, 0.25, 12, 18]} />
              <meshStandardMaterial color="#141519" roughness={0.72} />
            </mesh>
            <mesh position={[0, -0.41, 0.035]}>
              <boxGeometry args={[0.148, 0.068, 0.225]} />
              <meshStandardMaterial color="#16171A" roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.448, 0.035]}>
              <boxGeometry args={[0.156, 0.026, 0.235]} />
              <meshStandardMaterial color="#F5F4F0" roughness={0.4} />
            </mesh>
          </group>
        )}
      </group>

      <StoryContextProps
        chapter={activeChapter}
        reducedMotion={reducedMotion}
        hideSkillsOrbit={activeChapter === 'skills'}
      />
      <QuillInkTrail
        writeProgressRef={writeProgressRef}
        reducedMotion={reducedMotion}
      />
      <ScanAndMemorizeEffect
        scanProgressRef={scanProgressRef}
        reducedMotion={reducedMotion}
      />
      <MagicBurstParticles
        chapter={activeChapter}
        side={activeSide}
        burstProgressRef={burstProgressRef}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}

/**
 * Fixed desktop viewport stage that hands off cleanly after the Hero assembly finishes.
 */
export function DesktopRobotStage({ storyRef, visible }) {
  const [webglReady, setWebglReady] = useState(true);
  const reducedMotion = usePrefersReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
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

  return (
    <div
      className="robot-stage-fixed"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transition: 'opacity 0.35s ease, visibility 0.35s ease',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {webglReady ? (
        <CanvasErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.1, 4.6], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            style={{ width: '100%', height: '100%', background: 'transparent', pointerEvents: 'none' }}
            events={() => ({})}
          >
            <ambientLight intensity={0.78} color="#FFFBF4" />
            <directionalLight position={[4, 6, 5]} intensity={1.35} color="#FFFDF9" />
            <directionalLight position={[-4, 2, -3]} intensity={0.55} color="#DBEAFE" />
            <Environment resolution={128}>
              <Lightformer form="rect" intensity={1.6} color="#FFFBF2" position={[0, 4, 3]} scale={[6, 3, 1]} />
              <Lightformer form="circle" intensity={0.9} color="#DBEAFE" position={[-4, 1, 2]} scale={3} />
              <Lightformer form="rect" intensity={0.7} color="#F4EFE6" position={[4, -1, 2]} scale={[4, 2, 1]} />
            </Environment>
            <Float
              speed={reducedMotion ? 0 : 1.4}
              rotationIntensity={reducedMotion ? 0 : 0.08}
              floatIntensity={reducedMotion ? 0 : 0.16}
            >
              <AssembledCompanionRobot
                storyRef={storyRef}
                pointerRef={pointerRef}
                reducedMotion={reducedMotion}
              />
            </Float>
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <RobotFallback />
      )}
    </div>
  );
}
