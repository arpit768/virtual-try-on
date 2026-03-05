'use client';

import { Canvas } from '@react-three/fiber';
import { Experience } from './Experience';

export const AvatarViewer = ({ avatarUrl, clothingUrl, rotation }: { avatarUrl: string | null; clothingUrl: string | null; rotation: number }) => {
  return (
    <div className="w-full h-full absolute top-0 left-0 -z-10">
      <Canvas shadows camera={{ position: [0, 0, 3], fov: 50 }}>
        <Experience avatarUrl={avatarUrl} clothingUrl={clothingUrl} rotation={rotation} />
      </Canvas>
    </div>
  );
};
