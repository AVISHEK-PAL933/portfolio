import React, { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 3D AI Constellation Core with Dynamic Energy Ball & Outward Shockwave Ripple
 * Faithfully re-engineered from reference video (20261124-2051-45.3433304.mp4 / 20261124-1911-48.0367900.mp4):
 * - Orbiting skill pills throw glowing energy balls (multi-dot projectile stream) into the central circle
 * - On ball impact, the central circle absorbs the energy and emits an expanding circular shockwave
 * - Smooth seamless gradient sphere (view-space normal shader, zero seams, silky rim fresnel)
 * - AI-Q text mark removed per user directive
 * - 3D geodesic constellation cage with Purple-to-Cyan gradient edges & luminous vertex dots
 * - Dotted glowing orbital arc curving behind the sphere
 * - Crisp, clean, compact skill pills with active luminous border + checkmark badge
 * - Fully interactive: click/hover any skill pill to instantly launch a projectile and wave
 * - Periodic idle cycle: automatically throws energy balls every 3.2s
 */

const ICOSA_RADIUS = 1.38;
const CORE_RADIUS = 0.66;
const MAX_WAVE_RADIUS = 2.45;

const SKILL_NODES = [
  { id: 'vision', title: 'Computer Vision', pos: [-1.26, 0.16, 1.12] },
  { id: 'ml', title: 'Machine Learning', pos: [0.10, -1.35, 0.95] },
  { id: 'genai', title: 'Generative AI', pos: [1.22, -0.28, 1.15] },
  { id: 'deeplearning', title: 'Deep Learning', pos: [0.15, 1.32, 0.92] },
  { id: 'nlp', title: 'NLP', pos: [1.18, 1.02, -0.82] },
  { id: 'prompting', title: 'Prompt Engineering', pos: [-1.18, -0.98, -0.78] },
  { id: 'ethics', title: 'AI Ethics', pos: [1.22, -0.88, -0.72] },
];

// Seamless View-Space Gradient Shader with Dynamic Impact Flash (Zero seams, silky smooth rim)
const SmoothGradientShader = {
  uniforms: {
    uImpact: { value: 0.0 },
  },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uImpact;
    varying vec3 vNormal;

    void main() {
      // Seamless diagonal view-space gradient (Purple top-left to Cyan bottom-right)
      float t = clamp((vNormal.x - vNormal.y) * 0.42 + 0.5, 0.0, 1.0);
      vec3 colPurple = vec3(0.486, 0.227, 0.929); // #7C3AED Royal Purple
      vec3 colBlue   = vec3(0.145, 0.388, 0.922); // #2563EB Electric Blue
      vec3 colCyan   = vec3(0.024, 0.714, 0.831); // #06B6D4 Vivid Cyan

      vec3 color = mix(colPurple, colBlue, smoothstep(0.0, 0.5, t));
      color = mix(color, colCyan, smoothstep(0.5, 1.0, t));

      // Soft top-left specular sheen for round 3D curvature
      vec3 lightDir = normalize(vec3(0.35, 0.65, 1.0));
      float spec = pow(max(dot(vNormal, lightDir), 0.0), 20.0);
      color += vec3(1.0, 1.0, 1.0) * spec * 0.32;

      // Silky smooth outer rim fresnel for soft silhouette edges
      float fresnel = 1.0 - abs(vNormal.z);
      color += vec3(0.22, 0.74, 0.97) * pow(fresnel, 2.0) * 0.45;

      // Impact excitation glow when energy ball strikes the sphere
      if (uImpact > 0.001) {
        vec3 impactColor = vec3(0.45, 0.88, 1.0);
        color = mix(color, color + impactColor * 0.85, uImpact);
      }

      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

// Central Glowing Sphere with Smooth Seamless Gradient & Impact Pulse (AI-Q word removed)
function CentralCore({ impactRef }) {
  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uImpact: { value: 0.0 },
      },
      vertexShader: SmoothGradientShader.vertexShader,
      fragmentShader: SmoothGradientShader.fragmentShader,
    });
  }, []);

  const outerRimRef = useRef();

  useFrame((_, delta) => {
    if (impactRef.current > 0.001) {
      // Smooth exponential decay of impact excitation
      impactRef.current = THREE.MathUtils.damp(impactRef.current, 0, 7.5, delta);
      shaderMat.uniforms.uImpact.value = impactRef.current;

      if (outerRimRef.current) {
        const scaleVal = 1.0 + impactRef.current * 0.09;
        outerRimRef.current.scale.set(scaleVal, scaleVal, scaleVal);
      }
    }
  });

  return (
    <group>
      {/* Outer subtle glow rim for soft edges */}
      <mesh ref={outerRimRef}>
        <sphereGeometry args={[0.70, 32, 32]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main Gradient Sphere with perfectly smooth shader (No seams, No AI-Q text) */}
      <mesh material={shaderMat}>
        <sphereGeometry args={[CORE_RADIUS, 64, 64]} />
      </mesh>
    </group>
  );
}

// Multi-dot Flying Energy Ball (Thrust from active skill pill into central circle)
function EnergyProjectile({ projectileRef, onImpact }) {
  const groupRef = useRef();
  const leadBallRef = useRef();
  const leadHaloRef = useRef();
  const trailRef1 = useRef();
  const trailRef2 = useRef();
  const trailRef3 = useRef();
  const lineRef = useRef();

  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(6); // 2 points (x,y,z * 2)
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    const p = projectileRef.current;
    if (!p.active) {
      if (groupRef.current) groupRef.current.visible = false;
      return;
    }

    if (groupRef.current) groupRef.current.visible = true;

    // Advance projectile progress toward center [0,0,0]
    p.progress += delta * p.speed;

    // Contact with the central sphere surface
    if (p.progress >= 0.82 && !p.hasImpacted) {
      p.hasImpacted = true;
      onImpact();
    }

    // Trajectory interpolation
    const start = p.startPos;
    const progress = Math.min(p.progress, 1.0);

    // Lead ball position
    const leadT = Math.min(progress, 0.85); // Stops right at surface
    const leadX = start.x * (1.0 - leadT);
    const leadY = start.y * (1.0 - leadT);
    const leadZ = start.z * (1.0 - leadT);

    if (leadBallRef.current) {
      leadBallRef.current.position.set(leadX, leadY, leadZ);
    }
    if (leadHaloRef.current) {
      leadHaloRef.current.position.set(leadX, leadY, leadZ);
    }

    // Trailing dots (exact stream seen in reference video frame 8)
    const updateTrail = (meshRef, offset, maxT) => {
      if (!meshRef.current) return;
      const t = Math.max(0, Math.min(progress - offset, maxT));
      if (t <= 0 || progress >= 1.0) {
        meshRef.current.visible = false;
      } else {
        meshRef.current.visible = true;
        meshRef.current.position.set(start.x * (1.0 - t), start.y * (1.0 - t), start.z * (1.0 - t));
      }
    };

    updateTrail(trailRef1, 0.08, 0.84);
    updateTrail(trailRef2, 0.16, 0.82);
    updateTrail(trailRef3, 0.24, 0.80);

    // Dynamic tracer beam connecting origin to projectile
    if (lineRef.current) {
      const posAttr = lineGeo.attributes.position;
      posAttr.setXYZ(0, start.x, start.y, start.z);
      posAttr.setXYZ(1, leadX, leadY, leadZ);
      posAttr.needsUpdate = true;
    }

    // Deactivate when complete
    if (p.progress >= 1.05) {
      p.active = false;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Dynamic Faint Tracer Line */}
      <line geometry={lineGeo} ref={lineRef}>
        <lineBasicMaterial color="#38BDF8" transparent opacity={0.22} blending={THREE.AdditiveBlending} />
      </line>

      {/* Primary Energy Ball */}
      <mesh ref={leadBallRef}>
        <sphereGeometry args={[0.046, 16, 16]} />
        <meshBasicMaterial color="#E0F2FE" />
      </mesh>

      {/* Energy Ball Outer Cyan Glow Aura */}
      <mesh ref={leadHaloRef}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Trailing Dot 1 */}
      <mesh ref={trailRef1}>
        <sphereGeometry args={[0.034, 12, 12]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.80}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Trailing Dot 2 */}
      <mesh ref={trailRef2}>
        <sphereGeometry args={[0.026, 12, 12]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.60}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Trailing Dot 3 */}
      <mesh ref={trailRef3}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Expanding Circular Shockwave Ripples (Outward radiating wave from central circle)
function ShockwaveSystem({ wavesRef }) {
  const meshRefs = [useRef(), useRef(), useRef()];
  const glowRefs = [useRef(), useRef(), useRef()];

  const primaryGeo = useMemo(() => new THREE.RingGeometry(0.985, 1.015, 96), []);
  const glowGeo = useMemo(() => new THREE.RingGeometry(0.950, 1.050, 96), []);

  useFrame(({ camera }, delta) => {
    const waves = wavesRef.current;

    for (let i = 0; i < 3; i++) {
      const mesh = meshRefs[i].current;
      const glow = glowRefs[i].current;
      const wave = waves[i];

      if (!wave || !wave.active) {
        if (mesh) mesh.visible = false;
        if (glow) glow.visible = false;
        continue;
      }

      // Progress wave expansion
      wave.progress += delta * wave.speed;

      if (wave.progress >= 1.0) {
        wave.active = false;
        if (mesh) mesh.visible = false;
        if (glow) glow.visible = false;
        continue;
      }

      // Smooth radial expansion from sphere surface outwards
      const currentRadius = THREE.MathUtils.lerp(CORE_RADIUS, MAX_WAVE_RADIUS, wave.progress);
      const opacity = Math.pow(1.0 - wave.progress, 1.35) * 0.85;

      if (mesh) {
        mesh.visible = true;
        mesh.scale.set(currentRadius, currentRadius, 1);
        mesh.quaternion.copy(camera.quaternion); // Always billboard facing camera for pure circular wave
        mesh.material.opacity = opacity;
      }

      if (glow) {
        glow.visible = true;
        glow.scale.set(currentRadius, currentRadius, 1);
        glow.quaternion.copy(camera.quaternion);
        glow.material.opacity = opacity * 0.35;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {[0, 1, 2].map((idx) => (
        <group key={idx}>
          {/* Crisp Main Shockwave Ring */}
          <mesh ref={meshRefs[idx]} geometry={primaryGeo} visible={false}>
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Soft Luminous Outer Halo Ring */}
          <mesh ref={glowRefs[idx]} geometry={glowGeo} visible={false}>
            <meshBasicMaterial
              color="#06B6D4"
              transparent
              opacity={0.25}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Dotted Orbital Arc Curving Behind Sphere (visible in reference video)
function OrbitalParticleArc() {
  const dots = useMemo(() => {
    const pts = [];
    const count = 7;
    for (let i = 0; i < count; i++) {
      const angle = -0.4 + (i * 0.9) / (count - 1);
      const r = 0.94;
      pts.push({
        pos: [Math.cos(angle) * r, Math.sin(angle) * r * 0.7, -0.32 + i * 0.08],
        size: 0.026 + (i % 2 === 0 ? 0.01 : 0),
        opacity: 0.55 + (i / count) * 0.35,
      });
    }
    return pts;
  }, []);

  return (
    <group>
      {dots.map((d, i) => (
        <mesh key={i} position={d.pos}>
          <sphereGeometry args={[d.size, 12, 12]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={d.opacity} />
        </mesh>
      ))}
    </group>
  );
}

// 3D Geodesic Constellation Cage with Gradient Edge Colors & Luminous Vertices
function GeodesicConstellationCage() {
  const { lineGeo, vertices } = useMemo(() => {
    const icosa = new THREE.IcosahedronGeometry(ICOSA_RADIUS, 1);
    const wire = new THREE.WireframeGeometry(icosa);

    // Apply Purple-to-Cyan gradient across vertex positions
    const pos = wire.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const colorPurple = new THREE.Color('#8B5CF6');
    const colorBlue = new THREE.Color('#3B82F6');
    const colorCyan = new THREE.Color('#06B6D4');

    const tempColor = new THREE.Color();
    const uniquePts = [];
    const set = new Set();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      // Interpolate from Purple (left) to Blue (center) to Cyan (right)
      const t = THREE.MathUtils.clamp((x + ICOSA_RADIUS) / (ICOSA_RADIUS * 2), 0, 1);
      if (t < 0.5) {
        tempColor.lerpColors(colorPurple, colorBlue, t * 2);
      } else {
        tempColor.lerpColors(colorBlue, colorCyan, (t - 0.5) * 2);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;

      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!set.has(key)) {
        set.add(key);
        uniquePts.push([x, y, z]);
      }
    }

    wire.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { lineGeo: wire, vertices: uniquePts };
  }, []);

  return (
    <group>
      {/* Gradient Wireframe Lines */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.62} />
      </lineSegments>

      {/* Luminous Intersection Dots */}
      {vertices.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshBasicMaterial
            color={pt[0] > 0 ? '#38BDF8' : '#A78BFA'}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

// Orbiting 3D Skill Pills with Active Blue Outline + Green Checkmark Badge
function OrbitingSkillPills({ activeId, onSelect, sceneRotation }) {
  return (
    <group>
      {SKILL_NODES.map((node) => {
        const isActive = node.id === activeId;

        // Calculate approximate world Z to dim pills that rotate behind the sphere
        const cosY = Math.cos(sceneRotation?.y || 0);
        const sinY = Math.sin(sceneRotation?.y || 0);
        const currentZ = node.pos[0] * sinY + node.pos[2] * cosY;
        const isBack = currentZ < -0.15;

        return (
          <group key={node.id} position={node.pos}>
            <Html center distanceFactor={4.5} zIndexRange={[120, 10]}>
              <button
                type="button"
                className={`ref-skill-pill ${isActive ? 'is-active' : ''} ${isBack ? 'is-back' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(node.id);
                }}
                onMouseEnter={() => onSelect(node.id)}
                aria-label={`Select ${node.title}`}
                aria-pressed={isActive}
              >
                <span className="ref-skill-title">{node.title}</span>
                {isActive && (
                  <span className="ref-skill-check-badge" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

// Full 3D Scene with Rotation, Drag, Dynamic Projectile Throw & Radial Wave Emission
function ConstellationScene({ activeId, onSelect }) {
  const groupRef = useRef();
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0.0035 });
  const [currentRot, setCurrentRot] = useState({ x: 0.12, y: 0.25 });

  // Core impact excitation state
  const impactRef = useRef(0.0);

  // Active projectile state
  const projectileRef = useRef({
    active: false,
    startPos: new THREE.Vector3(),
    progress: 0.0,
    speed: 1.5, // Takes ~0.65s to reach core
    hasImpacted: false,
  });

  // Active shockwave ripples queue (supports up to 3 overlapping waves)
  const wavesRef = useRef([
    { id: 0, active: false, progress: 0.0, speed: 0.72 },
    { id: 1, active: false, progress: 0.0, speed: 0.72 },
    { id: 2, active: false, progress: 0.0, speed: 0.72 },
  ]);

  // Idle timer for periodic throwing
  const idleTimerRef = useRef(0.0);
  const activeIndexRef = useRef(0);

  // Function to throw an energy ball from a specific skill pill
  const throwBallFromSkill = useCallback((skillId) => {
    const node = SKILL_NODES.find((n) => n.id === skillId) || SKILL_NODES[0];
    projectileRef.current = {
      active: true,
      startPos: new THREE.Vector3(...node.pos),
      progress: 0.0,
      speed: 1.55,
      hasImpacted: false,
    };
  }, []);

  // Spawn circular wave upon impact
  const handleImpact = useCallback(() => {
    // 1. Central sphere impact flash
    impactRef.current = 1.0;

    // 2. Spawn next available shockwave ring
    const waves = wavesRef.current;
    const availableWave = waves.find((w) => !w.active) || waves[0];
    availableWave.active = true;
    availableWave.progress = 0.0;
    availableWave.speed = 0.75; // Expands outward smoothly over ~1.3s
  }, []);

  // Trigger initial throw on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      throwBallFromSkill(activeId);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // External trigger handler
  const handleSelectSkill = useCallback((id) => {
    idleTimerRef.current = 0.0; // Reset idle timer
    const idx = SKILL_NODES.findIndex((n) => n.id === id);
    if (idx !== -1) activeIndexRef.current = idx;
    onSelect(id);
    throwBallFromSkill(id);
  }, [onSelect, throwBallFromSkill]);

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

  useFrame((state, delta) => {
    // Periodic idle throwing cycle (every 3.2 seconds)
    idleTimerRef.current += delta;
    if (idleTimerRef.current > 3.2) {
      idleTimerRef.current = 0.0;
      activeIndexRef.current = (activeIndexRef.current + 1) % SKILL_NODES.length;
      const nextSkill = SKILL_NODES[activeIndexRef.current];
      onSelect(nextSkill.id);
      throwBallFromSkill(nextSkill.id);
    }

    if (!groupRef.current) return;

    if (!isDraggingRef.current) {
      // Smooth continuous idle rotation matching video speed
      groupRef.current.rotation.y += velocityRef.current.y;
      groupRef.current.rotation.x += velocityRef.current.x;
      velocityRef.current.x *= 0.95;
      velocityRef.current.y = velocityRef.current.y * 0.98 + 0.0032 * 0.02;

      // Gentle mouse parallax tilt
      const targetX = -state.pointer.y * 0.22 + 0.08;
      const targetY = state.pointer.x * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, groupRef.current.rotation.y + targetY * 0.008, 0.08);

      setCurrentRot({ x: groupRef.current.rotation.x, y: groupRef.current.rotation.y });
    }
  });

  const onPointerDown = (e) => {
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!isDraggingRef.current || !groupRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };

    groupRef.current.rotation.y += dx * 0.007;
    groupRef.current.rotation.x += dy * 0.007;
    velocityRef.current = { x: dy * 0.003, y: dx * 0.003 };
    setCurrentRot({ x: groupRef.current.rotation.x, y: groupRef.current.rotation.y });
  };

  return (
    <>
      {/* 3D Rotating Constellation & Projectile Stream */}
      <group
        ref={groupRef}
        rotation={[0.12, 0.25, 0]}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
      >
        {/* Invisible grab sphere */}
        <mesh visible={false}>
          <sphereGeometry args={[2.2, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        <CentralCore impactRef={impactRef} />
        <OrbitalParticleArc />
        <GeodesicConstellationCage />
        <EnergyProjectile projectileRef={projectileRef} onImpact={handleImpact} />
        <OrbitingSkillPills activeId={activeId} onSelect={handleSelectSkill} sceneRotation={currentRot} />
      </group>

      {/* Camera-Facing Expanding Radial Shockwaves */}
      <ShockwaveSystem wavesRef={wavesRef} />
    </>
  );
}

export default function InteractiveSkillOrb() {
  const [activeSkillId, setActiveSkillId] = useState('vision');

  return (
    <div className="ref-orb-stage-wrapper" aria-label="3D AI Constellation Core">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={1.2} color="#FFFFFF" />
        <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FFFDF9" />
        <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#38BDF8" />

        <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.12}>
          <ConstellationScene activeId={activeSkillId} onSelect={setActiveSkillId} />
        </Float>
      </Canvas>
    </div>
  );
}
