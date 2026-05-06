'use client';

import { useMemo } from 'react';

type Star = {
  top: string;
  left: string;
  size: string;
  opacity: number;
};

export default function StarField({ count = 30 }: { count?: number }) {
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: count }, () => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 2 + 1}px`,
        opacity: Math.random() * 1.2 + 0.1,
      })),
    [count],
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {stars.map((star, i) => (
        <div
          key={i}
          className="animate-pulse"
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            background: '#ffffff',
            borderRadius: '50%',
            opacity: star.opacity,
            boxShadow: '0 0 10px #ffffff',
          }}
        />
      ))}
    </div>
  );
}
