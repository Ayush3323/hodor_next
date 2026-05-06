'use client';

import { useState } from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import ParticleCanvas from '@/components/fx/ParticleCanvas';
import StarField from '@/components/fx/StarField';
import BackgroundGlow from '@/components/fx/BackgroundGlow';
import PulsingBadge from '@/components/ui/PulsingBadge';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { submitContactForm } from '@/app/contact/actions';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
  }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await submitContactForm(formData);
    if (result.ok) {
      toast.success(result.message);
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
    } else {
      toast.error(result.message);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background" style={{ background: '#0a0e27' }}>
      <style>{`
        @keyframes animatedTextGradient { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes pulse-ping { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(2.5); opacity: 0; } }
        .premium-gradient-text { background: linear-gradient(90deg, #ffffff, #6367FF, #8494FF, #6367FF, #ffffff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: transparent; animation: animatedTextGradient 8s linear infinite; display: block; width: fit-content; }
        .glass-card { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08); transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .input-premium { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; color: #ffffff; padding: 14px 18px; transition: all 0.3s ease; }
        .input-premium:focus { border-color: #6367FF; background: rgba(99, 103, 255, 0.05); outline: none; box-shadow: 0 0 20px rgba(99, 103, 255, 0.1); }
      `}</style>

      <Navigation />

      {/* Hero Section */}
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
            <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center' }}><PulsingBadge text="Let's Connect" /></motion.div>
            <motion.h1 variants={itemVariants} className="premium-gradient-text" style={{ fontSize: 'clamp(28px, 4.2vw, 64px)', fontWeight: 700, lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.02em', margin: '0 auto 24px' }}>
              Get in Touch
            </motion.h1>
            <motion.p variants={itemVariants} style={{ fontSize: '20px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, maxWidth: '640px', margin: '0 auto' }}>
              Have questions about our services? Let's start a conversation about transforming your industry with next-level innovation.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '80px 0 140px', position: 'relative', zIndex: 1, overflow: 'hidden' }}>
        <BackgroundGlow color="rgba(0, 212, 255, 0.1)" top="10%" left="-5%" size="600px" />
        <BackgroundGlow color="rgba(176, 38, 255, 0.08)" bottom="10%" right="-5%" size="600px" />

        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Information */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="lg:col-span-4 space-y-8"
            >
              <motion.h2 variants={itemVariants} style={{ fontSize: '28px', fontWeight: 700, color: '#ffffff', marginBottom: '40px' }}>Contact Information</motion.h2>

              <div className="space-y-6">
                {[
                  { icon: Mail, title: 'Email', value: 'info@hodorinfo.com', link: 'mailto:info@hodorinfo.com', color: '#00d4ff' },
                  { icon: Phone, title: 'Phone', value: '+1 (234) 567-890', link: 'tel:+1234567890', color: '#a855f7' },
                  { icon: MapPin, title: 'Address', value: 'Global Headquarters, Tech City, Digital District', color: '#ef4444' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="glass-card"
                      style={{ padding: '24px', borderRadius: '24px', display: 'flex', gap: '20px', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <div style={{ flexShrink: 0 }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: `${item.color}15`, border: `1px solid ${item.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={22} color={item.color} />
                        </div>
                      </div>
                      <div>
                        <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{item.title}</h3>
                        {item.link ? (
                          <a href={item.link} className="text-[#ffffff] hover:text-[#00d4ff] transition-colors font-semibold">{item.value}</a>
                        ) : (
                          <p className="text-[#ffffff] font-semibold">{item.value}</p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Quick Links */}
              <motion.div variants={itemVariants} style={{ marginTop: '60px', padding: '40px', borderRadius: '32px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '24px' }}>Quick Links</h3>
                <ul className="space-y-4">
                  {['Services', 'Industries', 'About', 'Blog'].map((link) => (
                    <li key={link}>
                      <a href={`/${link.toLowerCase()}`} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', gap: '10px' }} className="hover:text-cyan-accent group">
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00d4ff', opacity: 0.5 }} />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="lg:col-span-8"
            >
              <motion.div
                variants={itemVariants}
                className="glass-card"
                style={{ padding: '60px', borderRadius: '40px', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)' }} />
                <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '40px' }}>Send us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div variants={itemVariants}>
                      <label htmlFor="name" className="block text-sm font-semibold mb-3 text-white/70">Full Name *</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full input-premium" placeholder="John Doe" />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <label htmlFor="email" className="block text-sm font-semibold mb-3 text-white/70">Email Address *</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full input-premium" placeholder="john@example.com" />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div variants={itemVariants}>
                      <label htmlFor="company" className="block text-sm font-semibold mb-3 text-white/70">Company Name</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full input-premium" placeholder="Your Company" />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <label htmlFor="service" className="block text-sm font-semibold mb-3 text-white/70">Service of Interest *</label>
                      <select id="service" name="service" value={formData.service} onChange={handleChange} required className="w-full input-premium" style={{ appearance: 'none' }}>
                        <option value="">Select a service</option>
                        <option value="enterprise-software">Enterprise Software</option>
                        <option value="ai-ml">AI & Machine Learning</option>
                        <option value="drone-tech">Drone Technology</option>
                        <option value="cybersecurity">Cybersecurity</option>
                        <option value="data-science">Data Science</option>
                        <option value="digital-transformation">Digital Transformation</option>
                      </select>
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="message" className="block text-sm font-semibold mb-3 text-white/70">Message *</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="w-full input-premium resize-none" placeholder="Tell us about your project..."></textarea>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        width: '100%',
                        padding: '18px',
                        borderRadius: '16px',
                        background: 'linear-gradient(90deg, #6367FF, #8494FF)',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '16px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 10px 30px rgba(0, 212, 255, 0.2)'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 212, 255, 0.4)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 212, 255, 0.2)'; }}
                    >
                      {isSubmitting ? (
                        <>
                          <div style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                          Sending...
                        </>
                      ) : (
                        <>Send Message <Send size={20} /></>
                      )}
                    </button>
                  </motion.div>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </form>

                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '32px', textAlign: 'center' }}>
                  * Required fields. We usually respond within 24 hours.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section style={{ padding: '100px 0 160px', position: 'relative', overflow: 'hidden' }}>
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
              border: '1px solid rgba(255,255,255,0.2)', 
              backdropFilter: 'blur(12px)', 
              boxShadow: '0 40px 80px rgba(99, 103, 255, 0.3)', 
              position: 'relative', 
              overflow: 'hidden',
              padding: '80px 40px'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.3) 0%, transparent 60%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <Sparkles size={48} color="#ffffff" style={{ margin: '0 auto 32px', opacity: 0.8 }} />
                <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#ffffff', marginBottom: '24px', letterSpacing: '-0.02em' }}>Let's Start Your Transformation</h2>
                <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.95)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.6 }}>Whether you have questions or are ready to begin, our team is here to help you succeed in the digital age.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
