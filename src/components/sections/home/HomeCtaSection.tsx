'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

type Props = {
  containerVariants: Variants;
  itemVariants: Variants;
};

export default function HomeCtaSection({ containerVariants, itemVariants }: Props) {
  return (
    <section style={{ padding: '80px 0 140px', display: 'flex', justifyContent: 'center', overflow: 'hidden' }}>
      <div className="container mx-auto px-6" style={{ display: 'flex', justifyContent: 'center' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{
            width: '100%',
            maxWidth: '1400px',
            borderRadius: '60px',
            background: 'linear-gradient(145deg, rgba(99, 103, 255, 0.95) 0%, rgba(132, 148, 255, 0.85) 100%)',
            padding: '64px 40px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 40px 80px rgba(99, 103, 255, 0.3)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.3) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px', marginBottom: '32px', position: 'relative', zIndex: 1 }}>
            <Sparkles size={14} color="rgba(255,255,255,0.5)" fill="currentColor" />
            <Sparkles size={20} color="#ffffff" fill="currentColor" style={{ transform: 'translateY(-6px)' }} />
            <Sparkles size={14} color="rgba(255,255,255,0.5)" fill="currentColor" />
          </motion.div>

          <motion.h2 variants={itemVariants} style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px', position: 'relative', zIndex: 1 }}>
            Ready to Transform
            <br />
            Your Industry?
          </motion.h2>
          <motion.p variants={itemVariants} style={{ fontSize: '20px', color: 'rgba(255,255,255,0.95)', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.75, position: 'relative', zIndex: 1 }}>
            Let&apos;s discuss how HodorInfo can revolutionize your business with next-level technology solutions.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
            <Link href="/contact" className="shine-btn inline-flex min-w-[180px] items-center justify-center rounded-[99px] bg-[#0a0a0a] px-12 py-[18px] text-base font-bold text-white transition-all hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)]">
              Schedule a Consultation <ArrowRight size={20} className="ml-3" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
