'use client';

import { clothingData, ClothingItem } from '@/lib/clothing-data';
import Image from 'next/image';

interface ClothingCarouselProps {
  onSelectClothing: (url: string) => void;
  selectedClothing: string | null;
}

export default function ClothingCarousel({ onSelectClothing, selectedClothing }: ClothingCarouselProps) {
  return (
    <div className="absolute bottom-40 left-0 w-full z-20">
      <div className="flex space-x-4 p-4 overflow-x-auto">
        {clothingData.map((item) => (
          <button 
            key={item.id}
            onClick={() => onSelectClothing(item.model)}
            className={`relative flex-shrink-0 w-24 h-24 rounded-xl border-2 transition-all overflow-hidden ${selectedClothing === item.model ? 'border-indigo-500' : 'border-zinc-700 hover:border-zinc-500'}`}
          >
            <Image 
              src={item.thumbnail}
              alt={item.name}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-1 bg-black/50 backdrop-blur-sm">
              <p className="text-white text-xs text-center truncate">{item.name}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
