'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

type Props = {
  title: string;
  description: string;
  ctaLabel: string;
  containerVariants: Variants;
  itemVariants: Variants;
};

export default function GradientFinalCta({
  title,
  description,
  ctaLabel,
  containerVariants,
  itemVariants,
}: Props) {
  return (
    <section style={{ padding: '100px 0 160px', position: 'relative', overflow: 'hidden' }}>
      <div className="container mx-auto px-6" style={{ display: 'flex', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            width: '100%',
            maxWidth: '1200px',
            borderRadius: '48px',
            background: 'linear-gradient(145deg, rgba(99, 103, 255, 0.95), rgba(132, 148, 255, 0.8))',
            border: '1px solid rgba(255,255,255,0.2)',
            padding: '56px 32px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(99, 103, 255, 0.35)',
          }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 800, lineHeight: 1.15, color: '#fff', marginBottom: '20px' }}>
            {title}
          </motion.h2>
          <motion.p variants={itemVariants} style={{ fontSize: '18px', lineHeight: 1.7, color: 'rgba(255,255,255,0.92)', maxWidth: '760px', margin: '0 auto 36px' }}>
            {description}
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link href="/contact" className="inline-flex items-center gap-3 rounded-[999px] bg-[#0a0a0a] px-10 py-4 text-white font-bold transition-all hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.35)]">
              {ctaLabel} <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
