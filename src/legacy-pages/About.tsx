'use client';

import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import BackgroundGlow from '@/components/fx/BackgroundGlow';
import MagneticButton from '@/components/ui/MagneticButton';
import AnimatedPageHero from '@/components/sections/shared/AnimatedPageHero';
import { ArrowRight, Lightbulb, Target, Shield, Users, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any
    }
  }
};

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We push boundaries and embrace emerging technologies to solve tomorrow\'s challenges today.',
      color: '#6367FF',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We deliver premium solutions that exceed expectations and drive measurable impact.',
      color: '#a855f7',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We build trust through transparency, ethical practices, and accountability.',
      color: '#ef4444',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with clients to understand and solve their unique challenges.',
      color: '#22c55e',
    },
  ];

  return (
    <div className="min-h-screen bg-background" style={{ background: '#0a0e27' }}>
      <style>{`
        @keyframes animatedTextGradient { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes pulse-ping { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(2.5); opacity: 0; } }
        .premium-gradient-text { background: linear-gradient(90deg, #ffffff, #6367FF, #8494FF, #6367FF, #ffffff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: transparent; animation: animatedTextGradient 8s linear infinite; display: block; width: fit-content; }
        .glass-card { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08); transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>

      <Navigation />

      <AnimatedPageHero
        badge="Our Legacy"
        title="About HodorInfo"
        description="Transforming industries through next-level technology and digital innovation. We engineer solutions that redefine the global industrial landscape."
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />

      <section style={{ position: 'relative', zIndex: 1, padding: '100px 0', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '80px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '140px' }}>
            <div style={{ flex: '1 1 500px', position: 'relative' }}>
              
              {/* Text content from left */}
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: '#ffffff', marginBottom: '24px' }}>Our Mission</h2>
                <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '24px' }}>
                  To empower industries globally by delivering transformative digital solutions that leverage advanced technologies, enabling businesses to operate smarter, faster, and more securely in an increasingly digital world.
                </p>
                <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '40px' }}>
                  We don't just build software—we fundamentally reimagine how industries operate by integrating cutting-edge technologies including AI, drones, cybersecurity, data science, and specialized enterprise solutions.
                </p>
              </motion.div>

              {/* Button from right */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <MagneticButton label="Explore Our Services" href="/services" />
              </motion.div>
            </div>

            {/* Image from right */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ flex: '1 1 400px', position: 'relative' }}
            >
                <motion.div
                  style={{ borderRadius: '32px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,0.02)' }}
                  whileHover={{ rotateY: -15, rotateX: 10, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <DotLottieReact
                    src="https://lottie.host/146b25fc-403b-4799-8fc1-50d18f7be59c/hbQqfh2JNb.lottie"
                    loop
                    autoplay
                    style={{ width: '100%', height: 'auto' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,14,39,0.3), transparent)', pointerEvents: 'none' }}></div>
                </motion.div>
            </motion.div>
          </div>

          {/* Core Competencies */}
          <div style={{
            padding: '100px 60px',
            borderRadius: '60px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 100px rgba(0,212,255,0.03)'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)' }} />
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, color: '#ffffff', marginBottom: '80px', textAlign: 'center', letterSpacing: '-0.02em' }}>Our Core Competencies</h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              justifyContent: 'center',
              alignItems: 'stretch',
              position: 'relative',
              zIndex: 1,
              maxWidth: '1200px',
              margin: '0 auto'
            }}>
              {[
                { title: 'Enterprise Software', description: 'Next-generation platforms that automate and optimize complex business processes.' },
                { title: 'AI & Machine Learning', description: 'Intelligent agents and ML models for automated decision-making and analytics.' },
                { title: 'Drone Technology', description: 'Design, deploy, and manage drone systems for industrial applications.' },
                { title: 'Cybersecurity', description: 'Specialized protection for drones, satellites, and aerospace systems.' },
                { title: 'Data Science', description: 'Advanced analytics and data engineering for actionable insights.' },
                { title: 'Digital Transformation', description: 'Comprehensive modernization and technology integration consulting.' },
              ].map((competency, idx) => (
                <div key={idx} style={{ perspective: '2000px', display: 'flex', justifyContent: 'center' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 80, rotateY: 25, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                    viewport={{ once: true }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 },
                      default: { delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }
                    }}
                    whileHover={{ rotateX: 35, y: -25, scale: 1.05 }}
                    className="glass-card"
                    style={{
                      padding: '56px 40px',
                      borderRadius: '35px',
                      transformStyle: 'preserve-3d',
                      cursor: 'pointer',
                      textAlign: 'center',
                      width: '100%',
                      maxWidth: '380px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.5)'
                    }}
                  >
                    <motion.div style={{ transformStyle: 'preserve-3d' }} whileHover={{ translateZ: 100, rotateX: -35 }}>
                      <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%) translateZ(-1px)', width: '60px', height: '60px', background: 'rgba(0,212,255,0.2)', filter: 'blur(30px)', opacity: 0, transition: 'opacity 0.4s' }} className="node-glow" />
                      <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '20px', letterSpacing: '-0.01em' }}>{competency.title}</h3>
                      <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}>{competency.description}</p>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </div>
            <style>{`
              .glass-card:hover .node-glow { opacity: 1; }
            `}</style>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: '120px 0', position: 'relative', zIndex: 1, background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Our Values</h2>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '640px', margin: '0 auto' }}>
              These principles guide everything we do and how we work with our clients globally.
            </p>
          </div>

          <div style={{
            overflow: 'hidden',
            position: 'relative',
            width: '100%',
            maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
          }}>

            <motion.div
              style={{ display: 'flex', gap: '40px', width: 'max-content' }}
              animate={{ x: [0, -1960] }} // Exactly (450px card width + 40px gap) * 4 cards = 1960px 
              transition={{
                duration: 32,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...values, ...values].map((value, idx) => {
                const Icon = value.icon;
                return (
                  <div
                    key={idx}
                    className="glass-card"
                    style={{
                      padding: '40px',
                      borderRadius: '32px',
                      display: 'flex',
                      gap: '28px',
                      width: '450px',
                      flexShrink: 0,
                    }}
                  >
                    <div style={{ flexShrink: 0 }}>
                      <div style={{ width: '60px', height: '60px', borderRadius: '20px', background: `${value.color}15`, border: `1px solid ${value.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={28} color={value.color} />
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '22px', fontWeight: 600, color: '#ffffff', marginBottom: '12px' }}>{value.title}</h3>
                      <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Section (The 3D Grid from Industries) */}
      <section style={{ padding: '120px 0', position: 'relative', zIndex: 1, overflow: 'hidden' }}>
        <BackgroundGlow color="rgba(0, 212, 255, 0.15)" top="20%" left="10%" size="400px" />
        <BackgroundGlow color="rgba(176, 38, 255, 0.1)" bottom="10%" right="5%" size="500px" />
        <div className="container">
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, color: '#ffffff', marginBottom: '80px', textAlign: 'center' }}>Why Choose HodorInfo?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            justifyContent: 'center',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {[
              {
                title: 'Industry Expertise',
                description: 'Deep understanding of vertical-specific challenges across logistics, agriculture, healthcare, manufacturing, retail, energy, finance, and government sectors.',
              },
              {
                title: 'Technology Integration',
                description: 'Seamless combination of AI, drones, cybersecurity, and data science to create comprehensive, next-level solutions.',
              },
              {
                title: 'Transformative Impact',
                description: 'Not incremental improvements—we fundamentally transform how industries operate, delivering measurable business value.',
              },
              {
                title: 'End-to-End Solutions',
                description: 'From strategy and consulting to implementation, deployment, and ongoing optimization and support.',
              },
              {
                title: 'Security First',
                description: 'Built-in cybersecurity and data protection across all solutions, ensuring compliance and peace of mind.',
              },
              {
                title: 'Scalability',
                description: 'Solutions designed to grow with your business, from startups and SMEs to large enterprises.',
              },
            ].map((item, idx) => (
              <div key={idx} style={{ perspective: '1600px', display: 'flex', justifyContent: 'center' }}>
                <motion.div
                  initial={{ opacity: 0, y: 80, rotateY: 25, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 },
                    default: { delay: idx * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileHover={{ rotateX: 35, y: -20, scale: 1.02 }}
                  className="glass-card"
                  style={{ padding: '48px 40px', borderRadius: '32px', transformStyle: 'preserve-3d', cursor: 'pointer', textAlign: 'center', width: '100%', maxWidth: '380px' }}
                >
                  <motion.div style={{ transformStyle: 'preserve-3d' }} whileHover={{ translateZ: 80, rotateX: -35 }}>
                    <div style={{ fontSize: '40px', marginBottom: '24px', opacity: 0.8 }}><Sparkles size={32} color="#6367FF" /></div>
                    <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '18px' }}>{item.title}</h3>
                    <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>{item.description}</p>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '120px 0 140px', display: 'flex', justifyContent: 'center', overflow: 'hidden' }}>
        <div className="container mx-auto px-6" style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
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
              boxShadow: '0 40px 80px rgba(99, 103, 255, 0.3)' 
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.3) 0%, transparent 60%)', pointerEvents: 'none' }} />
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '24px', position: 'relative', zIndex: 1, letterSpacing: '-0.02em' }}>
              Ready to Partner with HodorInfo?
            </h2>
            <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.95)', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.75, position: 'relative', zIndex: 1 }}>
              Let's discuss how we can help transform your industry and drive your business forward.
            </p>
            <Link
              href="/contact"
              style={{
                padding: '18px 48px',
                borderRadius: '99px',
                background: '#0a0a0a',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '16px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 1,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = 'translateY(0)')}
            >
              Get in Touch <ArrowRight size={20} style={{ marginLeft: '12px' }} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
