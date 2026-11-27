import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Premium Futuristic 3D Concentric Energy Ring
 * Built with native Three.js 3D geometry, physical materials, realistic lighting,
 * and smooth floating parallax motion.
 * 
 * Features:
 * - Thick glossy deep-black beveled outer ring
 * - Vibrant neon-green / cyan concentric energy accents
 * - Dark charcoal beveled center surface with layered depth
 * - Realistic specular highlights, clearcoat reflections, and soft floating shadows
 * - Smooth slow rotation + cursor tilt parallax
 */

function createExtrudedRingGeometry(innerRadius, outerRadius, depth = 0.2, bevel = 0.04) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

  const holePath = new THREE.Path();
  holePath.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(holePath);

  return new THREE.ExtrudeGeometry(shape, {
    depth: depth,
    bevelEnabled: true,
    bevelSegments: 16,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 64,
  });
}

function ConcentricRingsAssembly() {
  const groupRef = useRef();
  const innerRingRef = useRef();
  const microRingRef = useRef();
  const pulseNodesRef = useRef();

  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const manualRotRef = useRef({ x: 0.28, y: -0.32 });
  const velocityRef = useRef({ x: 0, y: 0.002 });

  // 1. Outer Ring Geometry: Deep Black, Thick, Glossy 3D Material with Smooth Bevels
  const outerRingGeo = useMemo(() => {
    return createExtrudedRingGeometry(1.48, 1.95, 0.24, 0.06);
  }, []);

  // 2. Secondary Intermediate Stepped Ring (Dark Titanium Channel)
  const middleStepGeo = useMemo(() => {
    return createExtrudedRingGeometry(1.22, 1.44, 0.18, 0.035);
  }, []);

  // 3. Vibrant Neon Green / Cyan Accent Energy Ring (Smooth 3D Torus with intense luminosity)
  const neonEnergyTorusGeo = useMemo(() => {
    return new THREE.TorusGeometry(1.18, 0.052, 32, 100);
  }, []);

  // 4. Inner Micro Accent Ring (Precision Cyan Energy Arc)
  const microCyanTorusGeo = useMemo(() => {
    return new THREE.TorusGeometry(0.86, 0.026, 24, 80);
  }, []);

  // 5. Center Core Disc (Dark Charcoal Circular Surface with Layered Depth)
  const centerDiscGeo = useMemo(() => {
    return new THREE.CylinderGeometry(0.82, 0.82, 0.16, 64);
  }, []);

  // 6. Recessed Dark Iris Bevel inside Center Core
  const recessedIrisGeo = useMemo(() => {
    return new THREE.CylinderGeometry(0.56, 0.56, 0.08, 64);
  }, []);

  // 7. Center Luminescent Core Node
  const coreEnergyPebbleGeo = useMemo(() => {
    return new THREE.CylinderGeometry(0.24, 0.24, 0.06, 48);
  }, []);

  // Orbital Energy Nodes along the vibrant energy track
  const nodeCount = 4;
  const nodesAngles = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => (i * Math.PI * 2) / nodeCount);
  }, []);

  useEffect(() => {
    const handleUp = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Smooth subtle independent spin of kinetic rings
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += 0.005;
    }
    if (microRingRef.current) {
      microRingRef.current.rotation.z -= 0.007;
    }
    if (pulseNodesRef.current) {
      pulseNodesRef.current.rotation.z += 0.008;
    }

    if (!isDraggingRef.current) {
      // Gentle idle rotation & velocity damping
      manualRotRef.current.y += velocityRef.current.y;
      manualRotRef.current.x += velocityRef.current.x;
      velocityRef.current.x *= 0.94;
      velocityRef.current.y = velocityRef.current.y * 0.98 + 0.002 * 0.02;

      // Mouse Parallax perspective tilt
      const targetParallaxX = -state.pointer.y * 0.35 + 0.25;
      const targetParallaxY = state.pointer.x * 0.45 - 0.30;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        manualRotRef.current.x + targetParallaxX,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        manualRotRef.current.y + targetParallaxY,
        0.06
      );
    } else {
      groupRef.current.rotation.x = manualRotRef.current.x;
      groupRef.current.rotation.y = manualRotRef.current.y;
    }
  });

  const onPointerDown = (e) => {
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };

    manualRotRef.current.y += dx * 0.007;
    manualRotRef.current.x += dy * 0.007;
    velocityRef.current = { x: dy * 0.0025, y: dx * 0.0025 };
  };

  return (
    <group
      ref={groupRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      {/* Invisible grab sphere for effortless 360° inspection */}
      <mesh visible={false}>
        <sphereGeometry args={[2.8, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* ====================================================================
          1. OUTER RING: Deep Black, Thick, Glossy 3D Material with Smooth Bevels
          ==================================================================== */}
      <mesh geometry={outerRingGeo} position={[0, 0, -0.12]}>
        <meshPhysicalMaterial
          color="#0B0C10"
          roughness={0.14}
          metalness={0.35}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          reflectivity={0.95}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Exterior rim specular accent ring */}
      <mesh position={[0, 0, 0.13]}>
        <ringGeometry args={[1.93, 1.95, 64]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>

      {/* ====================================================================
          2. SECONDARY CONCENTRIC CHANNEL: Satin Dark Graphite
          ==================================================================== */}
      <mesh geometry={middleStepGeo} position={[0, 0, -0.09]}>
        <meshPhysicalMaterial
          color="#161922"
          roughness={0.32}
          metalness={0.7}
          clearcoat={0.6}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* ====================================================================
          3. INNER RING: Vibrant Neon Green & Cyan Accent Energy Torus
          ==================================================================== */}
      <group ref={innerRingRef} position={[0, 0, 0.04]}>
        {/* Glowing 3D Torus Ring */}
        <mesh geometry={neonEnergyTorusGeo}>
          <meshPhysicalMaterial
            color="#00F59B"
            emissive="#10B981"
            emissiveIntensity={1.8}
            roughness={0.12}
            metalness={0.2}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Ambient energy bloom halo */}
        <mesh>
          <torusGeometry args={[1.18, 0.08, 16, 64]} />
          <meshBasicMaterial
            color="#34D399"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* ====================================================================
          4. PRECISION MICRO CYAN KINETIC ACCENT RING
          ==================================================================== */}
      <group ref={microRingRef} position={[0, 0, 0.07]}>
        <mesh geometry={microCyanTorusGeo}>
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#0284C7"
            emissiveIntensity={1.4}
            roughness={0.18}
            metalness={0.5}
            clearcoat={0.8}
          />
        </mesh>
      </group>

      {/* Orbital Glowing Accent Nodes */}
      <group ref={pulseNodesRef} position={[0, 0, 0.05]}>
        {nodesAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.18, Math.sin(angle) * 1.18, 0]}
          >
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#00F59B"
              emissiveIntensity={2.8}
              roughness={0.1}
            />
          </mesh>
        ))}
      </group>

      {/* ====================================================================
          5. CENTER CORE: Dark Charcoal Circular Surface with Layered Depth
          ==================================================================== */}
      <group position={[0, 0, 0]}>
        {/* Base dark charcoal cylinder */}
        <mesh geometry={centerDiscGeo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
          <meshPhysicalMaterial
            color="#14171D"
            roughness={0.42}
            metalness={0.45}
            clearcoat={0.55}
            clearcoatRoughness={0.2}
          />
        </mesh>

        {/* Inset stepped beveled iris */}
        <mesh geometry={recessedIrisGeo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
          <meshPhysicalMaterial
            color="#0E1015"
            roughness={0.28}
            metalness={0.6}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Central Luminous Core Accent */}
        <mesh geometry={coreEnergyPebbleGeo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]}>
          <meshPhysicalMaterial
            color="#050608"
            emissive="#064E3B"
            emissiveIntensity={0.6}
            roughness={0.15}
            metalness={0.85}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Center glowing dot */}
        <mesh position={[0, 0, 0.12]}>
          <sphereGeometry args={[0.045, 20, 20]} />
          <meshStandardMaterial
            color="#00F59B"
            emissive="#10B981"
            emissiveIntensity={2.5}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function Futuristic3DRing({
  className = '',
  style = {},
  size = 'default', // 'hero' | 'default' | 'compact'
}) {
  const [isHovered, setIsHovered] = useState(false);

  const cameraFov = size === 'hero' ? 36 : size === 'compact' ? 44 : 38;
  const cameraZ = size === 'hero' ? 6.2 : size === 'compact' ? 6.8 : 6.0;

  return (
    <div
      className={`futuristic-3d-ring-stage ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: size === 'hero' ? '380px' : '300px',
        background: 'transparent',
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        ...style,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Futuristic 3D Concentric Energy Ring"
    >
      <Canvas
        camera={{ position: [0, 0, cameraZ], fov: cameraFov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        dpr={[1, 2]}
      >
        {/* Soft realistic lighting with directional highlights */}
        <ambientLight intensity={1.1} color="#FFFFFF" />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFFDF9" />
        <directionalLight position={[-5, 2, -3]} intensity={1.1} color="#38BDF8" />
        <directionalLight position={[0, -4, 4]} intensity={0.9} color="#10B981" />
        <pointLight position={[0, 0, 3]} intensity={1.2} color="#00F59B" distance={8} />

        {/* Subtle, smooth floating motion */}
        <Float
          speed={isHovered ? 1.6 : 1.1}
          rotationIntensity={0.08}
          floatIntensity={0.16}
          floatingRange={[-0.08, 0.08]}
        >
          <ConcentricRingsAssembly />
        </Float>
      </Canvas>
    </div>
  );
}
