import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decorative elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--accent-glow)',
        filter: 'blur(100px)',
        borderRadius: '50%',
        zIndex: 0,
        opacity: 0.5
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hero-badge"
            style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '999px',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '2rem',
              color: 'var(--accent-color)'
            }}
          >
            Video Editor & Motion Designer
          </motion.span>
          
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 5rem)',
            marginBottom: '1.5rem',
            lineHeight: 1.1
          }}>
            Crafting <span className="text-gradient">Dynamic</span> Content That Captivates
          </h1>
          
          <p className="hero-subtitle" style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary)',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem auto'
          }}>
            Specializing in high-impact short-form videos and premium motion graphics designed to elevate your brand.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/portfolio" className="btn btn-primary">
              View My Work <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <Play size={20} style={{ marginRight: '0.5rem' }} fill="currentColor" /> Let's Talk
            </Link>
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .hero-section {
            min-height: auto !important;
            padding-top: 100px !important;
            padding-bottom: 3rem !important;
          }
          .hero-badge {
            margin-bottom: 1rem !important;
            font-size: 0.75rem !important;
            padding: 0.4rem 0.8rem !important;
          }
          .hero-section h1 {
            font-size: clamp(1.75rem, 7vw, 2.5rem) !important;
            margin-bottom: 1rem !important;
          }
          .hero-subtitle {
            font-size: 1rem !important;
            margin: 0 auto 1.5rem auto !important;
          }
          .hero-section .btn {
            padding: 0.65rem 1.25rem !important;
            font-size: 0.875rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
