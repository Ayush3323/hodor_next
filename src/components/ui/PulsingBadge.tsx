'use client';

type Props = {
  text: string;
  textColor?: string;
  accentColor?: string;
  className?: string;
};

export default function PulsingBadge({
  text,
  textColor = '#6367FF',
  accentColor = '#6367FF',
  className,
}: Props) {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '6px 16px',
        borderRadius: '100px',
        background: 'rgba(99, 103, 255, 0.06)',
        border: '1px solid rgba(99, 103, 255, 0.15)',
        marginBottom: '24px',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: accentColor,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -3,
            borderRadius: '50%',
            background: accentColor,
            opacity: 0.4,
            animation: 'pulse-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
          }}
        />
      </div>
      <span
        style={{
          fontSize: '12px',
          fontWeight: 600,
          color: textColor,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        {text}
      </span>
    </div>
  );
}
