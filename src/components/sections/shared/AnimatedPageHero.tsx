'use client';

import { motion, type Variants } from 'framer-motion';
import ParticleCanvas from '@/components/fx/ParticleCanvas';
import StarField from '@/components/fx/StarField';
import PulsingBadge from '@/components/ui/PulsingBadge';

type Props = {
  badge: string;
  title: string;
  description: string;
  containerVariants: Variants;
  itemVariants: Variants;
};

export default function AnimatedPageHero({
  badge,
  title,
  description,
  containerVariants,
  itemVariants,
}: Props) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '160px', paddingBottom: '80px', display: 'flex', alignItems: 'center' }}>
      <StarField />
      <ParticleCanvas />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center' }}>
            <PulsingBadge text={badge} />
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="premium-gradient-text"
            style={{
              fontSize: 'clamp(28px, 4.2vw, 64px)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              margin: '0 auto 24px',
            }}
          >
            {title}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            style={{ fontSize: '20px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, maxWidth: '640px', margin: '0 auto' }}
          >
            {description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
