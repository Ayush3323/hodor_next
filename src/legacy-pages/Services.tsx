'use client';

import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { useHashScroll } from '@/hooks/useHashScroll';
import MagneticButton from '@/components/ui/MagneticButton';
import AnimatedPageHero from '@/components/sections/shared/AnimatedPageHero';
import GradientFinalCta from '@/components/sections/shared/GradientFinalCta';
import { Zap, Brain, Plane, Shield, BarChart3, Cog, ChevronRight } from 'lucide-react';
import { motion, useInView, Variants } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const imageVariants: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.2
    }
  }
};

export default function Services() {
  useHashScroll();
  const services = [
    {
      id: 1,
      title: 'Specialized Enterprise Software',
      description: 'Next-generation platforms designed to automate and optimize complex business processes.',
      image: 'https://lottie.host/e918b974-eb1b-40a6-abc6-49edba5c7532/yG6NWR4DHx.lottie',
      icon: Cog,
      color: '#00d4ff',
      features: [
        'Transport Management Systems (TMS)',
        'AgriTech Platforms',
        'Healthcare Technology Solutions',
        'Industry-Specific Custom Solutions',
      ],
      benefits: [
        'Complete supply chain automation',
        'Real-time tracking and optimization',
        'Seamless integration with existing systems',
        'Scalable architecture for enterprise growth',
      ],
    },
    {
      id: 2,
      title: 'Artificial Intelligence & Machine Learning',
      description: 'Deploy intelligent agents and ML models to automate decision-making and predictive analytics.',
      image: "https://lottie.host/8cb6068f-946a-45e3-a16b-3d832f81b9b9/MBfQKuoBnT.lottie",
      icon: Brain,
      color: '#a78bfa',
      features: [
        'Predictive Analytics',
        'AI Agents & Automation',
        'Natural Language Processing',
        'Computer Vision Solutions',
      ],
      benefits: [
        'Automated decision-making',
        'Accurate forecasting',
        'Reduced operational costs',
        'Intelligent process optimization',
      ],
    },
    {
      id: 3,
      title: 'Drone Technology & Aerial Solutions',
      description: 'Design, deploy, and manage drone systems for industrial applications and data collection.',
      image: 'https://lottie.host/b309f16f-f3c0-4625-86f4-9f17c6807c6f/gW5tAaRQtP.lottie',
      icon: Plane,
      color: '#34d399',
      features: [
        'Agricultural Monitoring',
        'Infrastructure Inspection',
        'Delivery & Logistics Drones',
        'Environmental Monitoring',
      ],
      benefits: [
        'Real-time aerial data collection',
        'Reduced inspection costs',
        'Improved safety and efficiency',
        'Advanced mapping and surveying',
      ],
    },
    {
      id: 4,
      title: 'Cybersecurity & Aerospace Protection',
      description: 'Specialized security solutions for drones, satellites, and critical aerospace systems.',
      image: 'https://lottie.host/3820a739-c242-47ce-bd38-3e1dcd737561/nx5Em0nFc0.lottie',
      icon: Shield,
      color: '#fb923c',
      features: [
        'Drone Communication Security',
        'Anti-Drone Systems',
        'Satellite Network Protection',
        'Threat Detection & Response',
      ],
      benefits: [
        'Advanced threat protection',
        'Encrypted communications',
        'Real-time threat monitoring',
        'Compliance with aerospace standards',
      ],
    },
    {
      id: 5,
      title: 'Data Science & Advanced Analytics',
      description: 'Extract insights and drive decisions with advanced analytics and data engineering.',
      image: 'https://lottie.host/4a7a2d4b-726d-473a-8120-4b51b2a50426/bxmopyyWKd.lottie',
      icon: BarChart3,
      color: '#f472b6',
      features: [
        'Predictive Modeling',
        'Data Pipeline Engineering',
        'Business Intelligence',
        'Real-Time Analytics',
      ],
      benefits: [
        'Data-driven decision making',
        'Actionable insights',
        'Improved business intelligence',
        'Scalable data infrastructure',
      ],
    },
    {
      id: 6,
      title: 'Digital Transformation Consulting',
      description: 'Guide organizations through comprehensive modernization and technology integration.',
      image: 'https://lottie.host/1d3d7321-d9a1-4282-8d61-8972367aca59/V4flF87TyQ.lottie',
      icon: Zap,
      color: '#facc15',
      features: [
        'Digital Strategy Development',
        'Legacy System Modernization',
        'Cloud Migration',
        'Change Management',
      ],
      benefits: [
        'Clear transformation roadmap',
        'Reduced technical debt',
        'Improved operational efficiency',
        'Future-proof infrastructure',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background" style={{ background: '#0a0e27' }}>
      <style>{`
        @keyframes animatedTextGradient { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes pulse-ping { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(2.5); opacity: 0; } }
        .premium-gradient-text { background: linear-gradient(90deg, #ffffff, #6367FF, #8494FF, #6367FF, #ffffff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: transparent; animation: animatedTextGradient 8s linear infinite; display: block; width: fit-content; }
        .shine-btn::after { content: ''; position: absolute; top: -100%; left: -100%; width: 50%; height: 300%; background: rgba(255, 255, 255, 0.25); transform: rotate(35deg); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none; }
        .shine-btn:hover::after { left: 150%; }
      `}</style>

      <Navigation />

      <AnimatedPageHero
        badge="Enterprise Solutions"
        title="Our Services"
        description="Six interconnected technology pillars enabling industry transformation across all sectors. We engineer the future with precision and innovation."
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

{/* Services Grid */}
      <section style={{ padding: '80px 0', position: 'relative', zIndex: 1, overflow: 'hidden' }}>
        <div className="container">
          {services.map((service, index) => {
            const Icon = service.icon;
            // Define a customized ref for scroll tracing
            return (
              <motion.div
                key={service.id}
                id={`service-${service.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.25 }}
                variants={containerVariants}
                style={{
                  display: 'flex',
                  flexDirection: index % 2 === 1 ? 'row-reverse' : 'row',
                  gap: '60px',
                  alignItems: 'center',
                  marginBottom: '140px',
                  flexWrap: 'wrap'
                }}
              >

                {/* Content Side */}
                <motion.div variants={containerVariants} style={{ flex: '1 1 500px' }}>
                  <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${service.color}15`, border: `1px solid ${service.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={24} color={service.color} />
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: service.color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Service 0{service.id}</span>
                  </motion.div>

                  <motion.h2 variants={itemVariants} style={{ fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 700, color: '#ffffff', marginBottom: '20px', letterSpacing: '-0.01em' }}>
                    {service.title}
                  </motion.h2>
                  <motion.p variants={itemVariants} style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '40px' }}>
                    {service.description}
                  </motion.p>

                  <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>
                    <motion.div variants={itemVariants}>
                      <h4 style={{ fontSize: '16px', fontWeight: 700, color: service.color, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Features</h4>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {service.features.map((feature, idx) => (
                          <motion.li variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px', color: 'rgba(255,255,255,0.85)', fontSize: '15px' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: service.color, marginTop: '8px', flexShrink: 0 }} />
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Strategic Benefits</h4>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {service.benefits.map((benefit, idx) => (
                          <motion.li variants={itemVariants} key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px', color: 'rgba(255,255,255,0.85)', fontSize: '15px' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)', marginTop: '8px', flexShrink: 0 }} />
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <MagneticButton label="Consult Experts" href="/contact" />
                  </motion.div>
                </motion.div>

                {/* Image Side - Premium Glassmorphism Frame with Slide-in animation */}
                <motion.div
                  variants={imageVariants}
                  style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
                >
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '540px',
                    borderRadius: '35px',
                    padding: '2px',
                    background: `linear-gradient(135deg, ${service.color}40, transparent 60%, rgba(255,255,255,0.05))`,
                    boxShadow: `0 40px 80px -20px rgba(0,0,0,0.5), 0 0 30px ${service.color}15`
                  }}>
                    <div style={{
                      position: 'relative',
                      borderRadius: '33px',
                      overflow: 'hidden',
                      aspectRatio: '16/10',
                      background: '#0a0e27',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {service.image.endsWith('.lottie') ? (
                        <DotLottieReact
                          src={service.image}
                          loop
                          autoplay
                          style={{ width: '101%', height: '101%' }} // Slight overshoot to prevent thin gaps
                        />
                      ) : (
                        <>
                          <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9, mixBlendMode: 'lighten' }} />
                          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(10,14,39,0.4), transparent)` }} />
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <GradientFinalCta
        title="Ready to Transform\nYour Industry?"
        description="Let's discuss how HodorInfo can revolutionize your business with next-level technology solutions."
        ctaLabel="Schedule a Consultation"
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

      <Footer />
    </div>
  );
}
