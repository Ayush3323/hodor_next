'use client';

import StaticFrameContentLoop from '@/components/ui/StaticFrameContentLoop';

type Props = {
  services: unknown[];
};

export default function HomeCompetenciesSection({ services }: Props) {
  return (
    <section style={{ padding: '100px 0 0', background: 'transparent', position: 'relative', zIndex: 1 }}>
      <div className="container mx-auto px-6">
        <div style={{ textAlign: 'center', marginBottom: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2
            className="premium-gradient-text"
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 700,
              fontFamily: "'Poppins', sans-serif",
              marginBottom: '16px',
              letterSpacing: '-0.02em',
            }}
          >
            Our Core Competencies
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(224,224,224,0.7)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            Six interconnected technology pillars enabling industry transformation
          </p>
        </div>

        <StaticFrameContentLoop data={services as any} />
      </div>
    </section>
  );
}
