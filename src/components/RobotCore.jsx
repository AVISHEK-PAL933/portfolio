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
 * Dedicated AI Core module.
 * - Progress 0%: Floats separately in front of the chest with a dim electric-blue glow.
 * - Progress 15-65%: Moves smoothly into the chest socket.
 * - Progress 65-85%: Activates with clean cobalt/cyan radiance and subtle pulse ring.
 */
export default function RobotCore({
  progressRef,
  coreMaterial,
  bezelMaterial,
  reducedMotion = false,
}) {
  const groupRef = useRef();
  const ringRef = useRef();
  const lightRef = useRef();
  const pulseRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = reducedMotion ? 1 : progressRef.current;

    const moveT = easeInOutCubic(clamp01((p - 0.15) / 0.5));
    const activateT = easeInOutCubic(clamp01((p - 0.65) / 0.2));

    if (groupRef.current) {
      const hoverY = reducedMotion ? 0 : Math.sin(t * 1.7) * 0.04 * (1 - moveT);
      const targetX = 0;
      const targetY = THREE.MathUtils.lerp(0.22, 0.17, moveT) + hoverY;
      const targetZ = THREE.MathUtils.lerp(0.92, 0.33, moveT);

      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 8, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 8, delta);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, delta);

      const scaleBase = THREE.MathUtils.lerp(1.22, 1.0, moveT);
      const pulseBeat = reducedMotion ? 0 : activateT * Math.sin(t * 2.5) * 0.04;
      groupRef.current.scale.setScalar(scaleBase + pulseBeat);
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z += delta * (0.35 + activateT * 1.15);
    }

    if (coreMaterial) {
      // Dim blue glow at 0% -> clean refined activation at 65-80%
      coreMaterial.emissiveIntensity = 0.28 + activateT * 1.85;
    }

    if (lightRef.current) {
      lightRef.current.intensity = 0.15 + activateT * 1.3;
    }

    // Subtle sophisticated energy pulse during 66% -> 88%
    if (pulseRef.current) {
      const pulseWindow = clamp01((p - 0.66) / 0.22);
      const visible = !reducedMotion && pulseWindow > 0.01 && pulseWindow < 0.99;
      pulseRef.current.visible = visible;
      if (visible) {
        pulseRef.current.scale.setScalar(0.35 + pulseWindow * 1.55);
        if (pulseRef.current.material) {
          pulseRef.current.material.opacity = Math.sin(pulseWindow * Math.PI) * 0.45;
        }
      }
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh material={coreMaterial}>
          <octahedronGeometry args={[0.068, 1]} />
        </mesh>
        <mesh ref={ringRef} material={bezelMaterial}>
          <torusGeometry args={[0.09, 0.013, 12, 28]} />
        </mesh>
        <pointLight ref={lightRef} color="#38BDF8" intensity={0.15} distance={2.8} />
      </group>

      <mesh ref={pulseRef} position={[0, 0.17, 0.32]} rotation={[Math.PI / 2, 0, 0]} visible={false}>
        <torusGeometry args={[0.85, 0.011, 10, 48]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.4} />
      </mesh>
    </>
  );
}
