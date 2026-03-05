'use client';

import { useGLTF } from '@react-three/drei';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export function Avatar({ url, rotation }: { url: string; rotation: number }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  scene.traverse((child) => {
    if (child.isObject3D) {
      child.castShadow = true;
    }
  });

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotation, delta * 5);
    }
  });

  return <primitive ref={groupRef} object={scene} scale={1} position={[0, -1, 0]} />;
}


