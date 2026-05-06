'use client';

import { useRef } from 'react';
import { useInteractiveParticles } from '@/hooks/useInteractiveParticles';

export default function ParticleCanvas({ count = 50 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useInteractiveParticles(canvasRef, count);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
