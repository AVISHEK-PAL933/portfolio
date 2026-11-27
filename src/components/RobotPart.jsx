import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Reusable scroll-assembled 3D robot component.
 * Remains strictly at `startPos` / `startRot` when assemblyProgress === 0
 * (only subtle in-place floating/rotation) and interpolates smoothly to
 * `endPos` / `endRot` over `segment = [start, end]` as the user scrolls.
 */
export default function RobotPart({
  progressRef,
  startPos,
  endPos,
  startRot = [0, 0, 0],
  endRot = [0, 0, 0],
  segment = [0.1, 0.65],
  floatAmp = 0.06,
  floatPhase = 0,
  floatRotAmp = 0.05,
  pointerRef,
  lookTrack = false,
  reducedMotion = false,
  children,
}) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const p = reducedMotion ? 1 : progressRef.current;
    const t = state.clock.getElapsedTime();

    const segSpan = segment[1] - segment[0] || 1;
    const rawT = clamp01((p - segment[0]) / segSpan);
    const assembleT = easeInOutCubic(rawT);

    // Idle hover diminishes as component locks into its socket; never pulls toward endPos at p=0
    const looseFactor = 1 - assembleT;
    const hoverY = reducedMotion
      ? 0
      : Math.sin(t * 1.25 + floatPhase) * floatAmp * looseFactor;
    const hoverRotY = reducedMotion
      ? 0
      : Math.sin(t * 0.75 + floatPhase) * floatRotAmp * looseFactor;
    const hoverRotZ = reducedMotion
      ? 0
      : Math.cos(t * 0.85 + floatPhase) * floatRotAmp * 0.6 * looseFactor;

    const targetX = THREE.MathUtils.lerp(startPos[0], endPos[0], assembleT);
    const targetY = THREE.MathUtils.lerp(startPos[1], endPos[1], assembleT) + hoverY;
    const targetZ = THREE.MathUtils.lerp(startPos[2], endPos[2], assembleT);

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 8, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 8, delta);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, delta);

    let lookX = 0;
    let lookY = 0;
    if (lookTrack && p > 0.72 && !reducedMotion && pointerRef?.current) {
      const aliveT = clamp01((p - 0.72) / 0.28);
      lookY = pointerRef.current.x * 0.26 * aliveT + Math.sin(t * 0.9) * 0.04 * aliveT;
      lookX = -pointerRef.current.y * 0.16 * aliveT;
    }

    const targetRx = THREE.MathUtils.lerp(startRot[0], endRot[0], assembleT) + lookX;
    const targetRy = THREE.MathUtils.lerp(startRot[1], endRot[1], assembleT) + hoverRotY + lookY;
    const targetRz = THREE.MathUtils.lerp(startRot[2], endRot[2], assembleT) + hoverRotZ;

    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRx, 8, delta);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRy, 8, delta);
    groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, targetRz, 8, delta);
  });

  return <group ref={groupRef}>{children}</group>;
}
