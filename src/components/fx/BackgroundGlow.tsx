'use client';

import { motion } from 'framer-motion';

type Props = {
  color?: string;
  size?: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
};

export default function BackgroundGlow({
  color = 'rgba(99, 103, 255, 0.1)',
  size = '400px',
  top,
  left,
  right,
  bottom,
}: Props) {
  return (
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        top,
        left,
        right,
        bottom,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(100px)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
