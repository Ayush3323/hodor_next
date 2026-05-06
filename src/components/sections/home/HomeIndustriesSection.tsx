'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type Industry = { name: string; icon: string };

type Props = {
  industries: Industry[];
  IndustryCard: React.ComponentType<{ name: string; icon: string; index: number }>;
};

export default function HomeIndustriesSection({ industries, IndustryCard }: Props) {
  return (
    <section style={{ padding: '100px 0' }}>
      <div className="container mx-auto px-6">
        <div style={{ textAlign: 'center', marginBottom: '64px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00d4ff', marginBottom: '16px' }}>
            Industries
          </div>
          <h2
            className="premium-gradient-text"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, fontFamily: "'Poppins', sans-serif", marginBottom: '14px' }}
          >
            Industries We Transform
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(224,224,224,0.6)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
            From logistics to healthcare, we bring digital innovation to every sector
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', perspective: '1500px' }}>
          {industries.map((ind, i) => (
            <IndustryCard key={i} name={ind.name} icon={ind.icon} index={i} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <Link href="/industries" className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#6367FF] transition-all hover:gap-3.5">
            View All Industries <ArrowRight size={22} />
          </Link>
        </div>
      </div>
    </section>
  );
}
