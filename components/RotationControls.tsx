'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';

interface RotationControlsProps {
  onRotate: (direction: 'left' | 'right') => void;
}

export default function RotationControls({ onRotate }: RotationControlsProps) {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-sm px-4 z-20 flex justify-center items-center space-x-4">
      <button 
        onClick={() => onRotate('left')}
        className="w-12 h-12 bg-zinc-800/50 backdrop-blur-md border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
        aria-label="Rotate Left"
      >
        <ArrowLeft size={20} />
      </button>
      <button 
        onClick={() => onRotate('right')}
        className="w-12 h-12 bg-zinc-800/50 backdrop-blur-md border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
        aria-label="Rotate Right"
      >
        <ArrowRight size={20} />
      </button>
    </div>
  );
}
