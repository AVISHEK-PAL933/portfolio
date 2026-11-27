import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import RobotPart from './RobotPart';
import RobotCore from './RobotCore';
import { createRobotMaterials } from './RobotMaterials';
import { sampleThemeAtProgress } from './ThemeController';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const NEURAL_NODES = [
  { start: [-1.15, 0.78, 0.25], end: [-0.88, 0.4, 0.12], color: '#38BDF8' },
  { start: [1.15, 0.72, -0.25], end: [0.88, 0.22, -0.22], color: '#60A5FA' },
  { start: [-1.18, -0.52, -0.2], end: [-0.82, -0.15, -0.18], color: '#3B82F6' },
  { start: [1.12, -0.64, 0.3], end: [0.84, -0.22, 0.25], color: '#93C5FD' },
  { start: [0.0, 1.18, -0.35], end: [0.0, 0.88, -0.45], color: '#38BDF8' },
];

/**
 * Orchestrates the complete scroll-driven disassembled-to-assembled 3D robot,
 * lighting, shell material color transition, AI core activation, and alive idle.
 */
export default function AssemblyController({
  progressRef,
  pointerRef,
  isMobile = false,
  isLowPerf = false,
  reducedMotion = false,
}) {
  const rootRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const ambientRef = useRef();
  const keyLightRef = useRef();
  const rimLightRef = useRef();
  const nodeRefs = useRef([]);
  const blinkTimerRef = useRef(0);

  const materials = useMemo(() => createRobotMaterials(), []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = reducedMotion ? 1 : progressRef.current;

    // Theme-synced robot shell & lighting transition (metallic dark -> warm cream ceramic)
    const theme = sampleThemeAtProgress(p);
    materials.ceramicCream.color.setRGB(
      theme.robotShell[0] / 255,
      theme.robotShell[1] / 255,
      theme.robotShell[2] / 255
    );
    materials.warmAccentShell.color.setRGB(
      theme.robotAccent[0] / 255,
      theme.robotAccent[1] / 255,
      theme.robotAccent[2] / 255
    );

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.45, 0.85, p);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(1.1, 1.45, p);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(1.35, 0.65, p);
    }

    // Eye activation (0.65 -> 0.82) + natural blink when assembled
    const eyeActivateT = easeInOutCubic(clamp01((p - 0.65) / 0.17));
    materials.cobaltEyeDynamic.emissiveIntensity = 0.05 + eyeActivateT * 1.9;

    if (leftEyeRef.current && rightEyeRef.current) {
      let targetEyeY = 0.12 + eyeActivateT * 0.88;
      if (p > 0.82 && !reducedMotion) {
        blinkTimerRef.current += delta;
        const cycle = blinkTimerRef.current % 4.3;
        if (cycle > 4.14) targetEyeY = 0.12;
      }
      leftEyeRef.current.scale.y = THREE.MathUtils.damp(leftEyeRef.current.scale.y, targetEyeY, 18, delta);
      rightEyeRef.current.scale.y = THREE.MathUtils.damp(rightEyeRef.current.scale.y, targetEyeY, 18, delta);
    }

    // Completed alive float & subtle mouse parallax only after 80% assembly
    if (rootRef.current) {
      const baseScale = isMobile ? 0.68 : 0.78;
      rootRef.current.scale.setScalar(baseScale);

      const aliveT = easeInOutCubic(clamp01((p - 0.8) / 0.2));
      const px = reducedMotion ? 0 : pointerRef.current.x;
      const py = reducedMotion ? 0 : pointerRef.current.y;

      const targetRotY = aliveT * (px * 0.26 + Math.sin(t * 0.6) * 0.08);
      const targetRotX = aliveT * (-py * 0.09);
      const targetPosY = (isMobile ? 0.02 : 0.0) + aliveT * Math.sin(t * 1.35) * 0.04;

      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 5, delta);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 5, delta);
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetPosY, 5, delta);
    }

    // Floating technology micro-nodes (simplified/skipped on low-perf devices)
    if (!isLowPerf) {
      const nodeInT = easeInOutCubic(clamp01((p - 0.2) / 0.55));
      NEURAL_NODES.forEach((cfg, idx) => {
        const mesh = nodeRefs.current[idx];
        if (!mesh) return;
        const orbitAngle = idx * 1.25 + t * (0.22 + eyeActivateT * 0.28);
        const orbitPos = [
          Math.cos(orbitAngle) * 1.08,
          cfg.end[1] + Math.sin(t * 1.2 + idx) * 0.08,
          Math.sin(orbitAngle) * 1.08,
        ];
        mesh.position.set(
          THREE.MathUtils.lerp(cfg.start[0], orbitPos[0], nodeInT),
          THREE.MathUtils.lerp(cfg.start[1], orbitPos[1], nodeInT),
          THREE.MathUtils.lerp(cfg.start[2], orbitPos[2], nodeInT)
        );
        if (!reducedMotion) {
          mesh.rotation.x += delta * 0.45;
          mesh.rotation.y += delta * 0.55;
        }
        mesh.scale.setScalar(THREE.MathUtils.lerp(0.85, 0.5 + eyeActivateT * 0.22, nodeInT));
      });
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.45} color="#EEF4FF" />
      <directionalLight ref={keyLightRef} position={[4, 6, 5]} intensity={1.1} color="#FFFDF9" />
      <directionalLight ref={rimLightRef} position={[-4, 2, -3]} intensity={1.35} color="#38BDF8" />

      <group ref={rootRef}>
        {/* CENTRAL TORSO ANCHOR (settles 10% -> 45%) */}
        <RobotPart
          progressRef={progressRef}
          startPos={[-0.12, 0.04, -0.22]}
          endPos={[0, 0.05, 0]}
          startRot={[0.16, 0.36, -0.1]}
          endRot={[0, 0, 0]}
          segment={[0.08, 0.48]}
          floatAmp={0.04}
          floatPhase={0.2}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.ceramicCream} castShadow={!isMobile}>
            <capsuleGeometry args={[0.32, 0.26, 14, 28]} />
          </mesh>
          <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.brushedMetal}>
            <torusGeometry args={[0.318, 0.018, 12, 32]} />
          </mesh>
          <mesh position={[0, 0.12, 0.29]} rotation={[Math.PI / 2, 0, 0]} material={materials.darkTrim}>
            <cylinderGeometry args={[0.12, 0.12, 0.05, 22]} />
          </mesh>
          <mesh position={[0, 0.12, 0.305]} material={materials.brushedMetal}>
            <torusGeometry args={[0.115, 0.015, 12, 28]} />
          </mesh>
        </RobotPart>

        {/* NECK COLLAR COMPONENT (separate mechanical ring -> locks 35% -> 62%) */}
        <RobotPart
          progressRef={progressRef}
          startPos={[0.06, 0.62, -0.14]}
          endPos={[0, 0.46, 0]}
          startRot={[-0.2, 0.35, 0.18]}
          endRot={[0, 0, 0]}
          segment={[0.22, 0.6]}
          floatAmp={0.05}
          floatPhase={1.1}
          reducedMotion={reducedMotion}
        >
          <mesh position={[0, 0.03, 0]} material={materials.darkTrim}>
            <cylinderGeometry args={[0.13, 0.16, 0.12, 22]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brushedMetal}>
            <torusGeometry args={[0.18, 0.02, 12, 28]} />
          </mesh>
        </RobotPart>

        {/* PELVIS / WAIST JOINT (separate lower anchor -> locks 20% -> 58%) */}
        <RobotPart
          progressRef={progressRef}
          startPos={[-0.06, -0.48, 0.16]}
          endPos={[0, -0.31, 0]}
          startRot={[0.2, -0.3, -0.14]}
          endRot={[0, 0, 0]}
          segment={[0.18, 0.56]}
          floatAmp={0.04}
          floatPhase={2.2}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.warmAccentShell}>
            <cylinderGeometry args={[0.24, 0.2, 0.14, 22]} />
          </mesh>
        </RobotPart>

        {/* AI CORE MODULE (floats in front -> enters chest 15%-65% -> activates 65%-85%) */}
        <RobotCore
          progressRef={progressRef}
          coreMaterial={materials.cobaltCoreDynamic}
          bezelMaterial={materials.cobaltCoreDynamic}
          reducedMotion={reducedMotion}
        />

        {/* HEAD & GLASS VISOR (floats above -> attaches 10% -> 64%) */}
        <RobotPart
          progressRef={progressRef}
          startPos={[0.1, 0.98, 0.12]}
          endPos={[0, 0.72, 0]}
          startRot={[-0.18, -0.42, 0.12]}
          endRot={[0, 0, 0]}
          segment={[0.12, 0.64]}
          floatAmp={0.05}
          floatPhase={0.8}
          pointerRef={pointerRef}
          lookTrack
          reducedMotion={reducedMotion}
        >
          <mesh scale={[1.06, 0.84, 0.9]} material={materials.ceramicCream} castShadow={!isMobile}>
            <sphereGeometry args={[0.42, 32, 26]} />
          </mesh>
          <mesh position={[-0.45, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.brushedMetal}>
            <cylinderGeometry args={[0.095, 0.095, 0.065, 20]} />
          </mesh>
          <mesh position={[0.45, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.brushedMetal}>
            <cylinderGeometry args={[0.095, 0.095, 0.065, 20]} />
          </mesh>
          <mesh position={[-0.485, 0.01, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.cobaltEyeDynamic}>
            <torusGeometry args={[0.052, 0.01, 10, 22]} />
          </mesh>
          <mesh position={[0.485, 0.01, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.cobaltEyeDynamic}>
            <torusGeometry args={[0.052, 0.01, 10, 22]} />
          </mesh>
          <mesh position={[0, 0.39, -0.02]} material={materials.brushedMetal}>
            <cylinderGeometry args={[0.015, 0.02, 0.12, 14]} />
          </mesh>
          <mesh position={[0, 0.46, -0.02]} material={materials.cobaltEyeDynamic}>
            <sphereGeometry args={[0.036, 14, 14]} />
          </mesh>
          <mesh position={[0, 0.01, 0.3]} scale={[0.88, 0.54, 0.38]} material={materials.visorGlass}>
            <sphereGeometry args={[0.37, 28, 22]} />
          </mesh>
          <mesh ref={leftEyeRef} position={[-0.12, 0.02, 0.43]} material={materials.cobaltEyeDynamic}>
            <capsuleGeometry args={[0.032, 0.05, 8, 14]} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.12, 0.02, 0.43]} material={materials.cobaltEyeDynamic}>
            <capsuleGeometry args={[0.032, 0.05, 8, 14]} />
          </mesh>
        </RobotPart>

        {/* LEFT SHOULDER JOINT (floats separately between torso & left arm) */}
        <RobotPart
          progressRef={progressRef}
          startPos={[-0.64, 0.34, 0.12]}
          endPos={[-0.39, 0.22, 0]}
          startRot={[0.3, 0.5, 0.2]}
          endRot={[0, 0, 0]}
          segment={[0.25, 0.6]}
          floatAmp={0.04}
          floatPhase={1.5}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.brushedMetal}>
            <sphereGeometry args={[0.068, 16, 16]} />
          </mesh>
        </RobotPart>

        {/* LEFT ARM */}
        <RobotPart
          progressRef={progressRef}
          startPos={[-0.96, 0.18, 0.22]}
          endPos={[-0.39, 0.22, 0]}
          startRot={[0.28, -0.4, 0.38]}
          endRot={[0, 0, 0.06]}
          segment={[0.16, 0.64]}
          floatAmp={0.05}
          floatPhase={1.9}
          reducedMotion={reducedMotion}
        >
          <mesh position={[0, -0.2, 0]} material={materials.ceramicCream} castShadow={!isMobile}>
            <capsuleGeometry args={[0.068, 0.24, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.35, 0]} material={materials.brushedMetal}>
            <cylinderGeometry args={[0.052, 0.044, 0.06, 14]} />
          </mesh>
        </RobotPart>

        {/* RIGHT SHOULDER JOINT */}
        <RobotPart
          progressRef={progressRef}
          startPos={[0.64, 0.28, -0.14]}
          endPos={[0.39, 0.22, 0]}
          startRot={[-0.3, -0.4, -0.25]}
          endRot={[0, 0, 0]}
          segment={[0.25, 0.6]}
          floatAmp={0.04}
          floatPhase={2.4}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.brushedMetal}>
            <sphereGeometry args={[0.068, 16, 16]} />
          </mesh>
        </RobotPart>

        {/* RIGHT ARM */}
        <RobotPart
          progressRef={progressRef}
          startPos={[0.96, 0.04, -0.18]}
          endPos={[0.39, 0.22, 0]}
          startRot={[-0.28, 0.42, -0.4]}
          endRot={[0, 0, -0.06]}
          segment={[0.16, 0.64]}
          floatAmp={0.05}
          floatPhase={2.8}
          reducedMotion={reducedMotion}
        >
          <mesh position={[0, -0.2, 0]} material={materials.ceramicCream} castShadow={!isMobile}>
            <capsuleGeometry args={[0.068, 0.24, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.35, 0]} material={materials.brushedMetal}>
            <cylinderGeometry args={[0.052, 0.044, 0.06, 14]} />
          </mesh>
        </RobotPart>

        {/* LEFT LEG & HIP JOINT */}
        <RobotPart
          progressRef={progressRef}
          startPos={[-0.44, -0.88, 0.18]}
          endPos={[-0.15, -0.37, 0]}
          startRot={[0.28, 0.28, -0.2]}
          endRot={[0, 0, 0]}
          segment={[0.14, 0.58]}
          floatAmp={0.05}
          floatPhase={3.3}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.brushedMetal}>
            <sphereGeometry args={[0.072, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.22, 0]} material={materials.ceramicCream} castShadow={!isMobile}>
            <capsuleGeometry args={[0.076, 0.24, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.41, 0.03]} material={materials.darkTrim}>
            <boxGeometry args={[0.14, 0.07, 0.21]} />
          </mesh>
          <mesh position={[0, -0.44, 0.03]} material={materials.brushedMetal}>
            <boxGeometry args={[0.15, 0.022, 0.22]} />
          </mesh>
        </RobotPart>

        {/* RIGHT LEG & HIP JOINT */}
        <RobotPart
          progressRef={progressRef}
          startPos={[0.46, -0.92, -0.16]}
          endPos={[0.15, -0.37, 0]}
          startRot={[-0.26, -0.32, 0.22]}
          endRot={[0, 0, 0]}
          segment={[0.14, 0.58]}
          floatAmp={0.05}
          floatPhase={4.1}
          reducedMotion={reducedMotion}
        >
          <mesh material={materials.brushedMetal}>
            <sphereGeometry args={[0.072, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.22, 0]} material={materials.ceramicCream} castShadow={!isMobile}>
            <capsuleGeometry args={[0.076, 0.24, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.41, 0.03]} material={materials.darkTrim}>
            <boxGeometry args={[0.14, 0.07, 0.21]} />
          </mesh>
          <mesh position={[0, -0.44, 0.03]} material={materials.brushedMetal}>
            <boxGeometry args={[0.15, 0.022, 0.22]} />
          </mesh>
        </RobotPart>

        {/* FLOATING TECHNOLOGY / NEURAL MICRO-NODES */}
        {!isLowPerf &&
          NEURAL_NODES.map((cfg, idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
            >
              {idx % 2 === 0 ? (
                <octahedronGeometry args={[0.044, 0]} />
              ) : (
                <torusGeometry args={[0.042, 0.011, 10, 18]} />
              )}
              <meshStandardMaterial
                color={cfg.color}
                emissive={cfg.color}
                emissiveIntensity={0.65}
                roughness={0.25}
                metalness={0.45}
              />
            </mesh>
          ))}
      </group>
    </>
  );
}
