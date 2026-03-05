'use client';

import { useState } from 'react';
import { AvatarViewer } from '@/components/canvas/AvatarViewer';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Uploader from '@/components/Uploader';
import RotationControls from '@/components/RotationControls';
import ClothingCarousel from '@/components/ClothingCarousel';

export default function Home() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [clothingUrl, setClothingUrl] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  const handleRotate = (direction: 'left' | 'right') => {
    const rotationAmount = Math.PI / 4; // 45 degrees
    setRotation(prev => prev + (direction === 'left' ? rotationAmount : -rotationAmount));
  };

  return (
    <main className="relative w-screen h-screen">
      <Header />
      {!avatarUrl && <Uploader setAvatarUrl={setAvatarUrl} />}
      {avatarUrl && <ClothingCarousel onSelectClothing={setClothingUrl} selectedClothing={clothingUrl} />}
      {avatarUrl && <RotationControls onRotate={handleRotate} />}
      <AvatarViewer avatarUrl={avatarUrl} clothingUrl={clothingUrl} rotation={rotation} />
      <Footer />
    </main>
  );
}
