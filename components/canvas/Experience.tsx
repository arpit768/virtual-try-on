'use client';

import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { Avatar } from './Avatar';
import Loader from '../Loader';

import { DressedAvatar } from './DressedAvatar';

export const Experience = ({ avatarUrl, clothingUrl, rotation }: { avatarUrl: string | null; clothingUrl: string | null; rotation: number }) => {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight castShadow position={[5, 5, 5]} intensity={1.5} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <OrbitControls makeDefault minDistance={2} maxDistance={5} />
      <mesh rotation={[-0.5 * Math.PI, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[10, 10, 1, 1]} />
        <shadowMaterial transparent opacity={0.2} />
      </mesh>
      <Suspense fallback={<Loader />}>
        {avatarUrl && clothingUrl ? (
          <DressedAvatar avatarUrl={avatarUrl} clothingUrl={clothingUrl} rotation={rotation} />
        ) : avatarUrl ? (
          <Avatar url={avatarUrl} rotation={rotation} />
        ) : null}
      </Suspense>
    </>
  );
};
