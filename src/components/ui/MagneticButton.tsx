'use client';

import { useState } from 'react';
import Link from 'next/link';

type Props = {
  href: string;
  label: string;
  primary?: boolean;
};

export default function MagneticButton({ href, label, primary = false }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={href}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: primary ? '16px 36px' : '14px 32px',
          background: primary ? 'linear-gradient(135deg, #6367FF 0%, #8494FF 100%)' : 'transparent',
          borderRadius: '100px',
          position: 'relative',
          zIndex: 10,
          cursor: 'pointer',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: primary ? '17px' : '16px',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isHovered ? 'translateY(-2px)' : 'none',
          boxShadow: primary ? (isHovered ? '0 12px 30px rgba(99, 103, 255, 0.4)' : '0 6px 20px rgba(99, 103, 255, 0.25)') : 'none',
        }}
      >
        {!primary && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '100px',
                border: '1.5px solid rgba(255,255,255,0.8)',
                opacity: isHovered ? 0 : 1,
                transition: 'opacity 0.3s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '100px',
                padding: '1.5px',
                background: 'linear-gradient(90deg, #6367FF, #8494FF)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: -2,
                borderRadius: '100px',
                background: 'linear-gradient(90deg, #6367FF, #8494FF)',
                opacity: isHovered ? 0.25 : 0,
                filter: 'blur(10px)',
                transition: 'opacity 0.3s ease',
                zIndex: -1,
              }}
            />
          </>
        )}

        <span style={{ position: 'relative' }}>
          <span style={{ color: '#ffffff', opacity: !primary && isHovered ? 0 : 1, transition: 'opacity 0.3s ease' }}>
            {label}
          </span>
          {!primary && (
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                whiteSpace: 'nowrap',
                background: 'linear-gradient(90deg, #6367FF, #8494FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }}
            >
              {label}
            </span>
          )}
        </span>
      </div>
    </Link>
  );
}
