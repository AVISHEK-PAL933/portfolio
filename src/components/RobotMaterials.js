import { useEffect, useState } from 'react';
import * as THREE from 'three';

export function hasWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function createRobotMaterials() {
  return {
    ceramicCream: new THREE.MeshStandardMaterial({
      color: '#F7F3EA',
      roughness: 0.26,
      metalness: 0.08,
    }),
    warmAccentShell: new THREE.MeshStandardMaterial({
      color: '#EAE3D5',
      roughness: 0.35,
      metalness: 0.14,
    }),
    brushedMetal: new THREE.MeshStandardMaterial({
      color: '#C5C0B6',
      roughness: 0.24,
      metalness: 0.86,
    }),
    darkTrim: new THREE.MeshStandardMaterial({
      color: '#23211E',
      roughness: 0.38,
      metalness: 0.45,
    }),
    visorGlass: new THREE.MeshPhysicalMaterial({
      color: '#10131A',
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    }),
    cobaltGlow: new THREE.MeshStandardMaterial({
      color: '#2563EB',
      emissive: '#3B82F6',
      emissiveIntensity: 1.85,
      roughness: 0.15,
    }),
    cobaltCoreDynamic: new THREE.MeshStandardMaterial({
      color: '#1E3A8A',
      emissive: '#3B82F6',
      emissiveIntensity: 0.2,
      roughness: 0.14,
      metalness: 0.2,
    }),
    cobaltEyeDynamic: new THREE.MeshStandardMaterial({
      color: '#1E3A8A',
      emissive: '#60A5FA',
      emissiveIntensity: 0.12,
      roughness: 0.12,
    }),
  };
}
