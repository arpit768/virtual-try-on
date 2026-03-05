'use client';

import { useGLTF } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';

// Helper function to perform the skinning transfer
const transferSkinning = (garment: THREE.Object3D, avatar: THREE.Object3D) => {
  const avatarSkinnedMesh = avatar.getObjectByProperty('type', 'SkinnedMesh') as THREE.SkinnedMesh;
  if (!avatarSkinnedMesh) {
    console.error('Avatar skeleton not found.');
    return;
  }

  garment.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.SkinnedMesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // The core of the skinning transfer
      mesh.bind(avatarSkinnedMesh.skeleton, new THREE.Matrix4());
    }
  });
};

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

export function DressedAvatar({ avatarUrl, clothingUrl, rotation }: { avatarUrl: string; clothingUrl: string; rotation: number }) {
  const { scene: avatarScene } = useGLTF(avatarUrl);
  const { scene: clothingScene } = useGLTF(clothingUrl);

  useEffect(() => {
    if (avatarScene && clothingScene) {
      transferSkinning(clothingScene, avatarScene);
    }
  }, [avatarScene, clothingScene]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotation, delta * 5);
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <primitive object={avatarScene} />
      <primitive object={clothingScene} />
    </group>
  );
}
