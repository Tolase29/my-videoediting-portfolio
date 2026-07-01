import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { useState } from 'react';

const ProjectCard = ({ project, index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        whileHover={{ y: -10 }}
        className="glass project-card-wrapper"
        onClick={() => setIsModalOpen(true)}
        style={{
          borderRadius: '16px',
          overflow: 'hidden',
          cursor: 'pointer',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Thumbnail */}
        <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: '#111' }}>
          <img
            src={project.thumbnail}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            className="card-media"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          {/* Play Overlay */}
          <div className="play-overlay" style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity 0.3s ease'
          }}>
            <div style={{
              background: 'var(--accent-color)',
              padding: '1.1rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(99,102,241,0.6)'
            }}>
              <Play fill="white" size={26} color="white" />
            </div>
          </div>
        </div>

        {/* Card Info */}
        <div style={{ padding: '1.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--accent-color)',
            fontWeight: '600',
            marginBottom: '0.5rem',
            display: 'block'
          }}>
            {project.category}
          </span>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.title}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{project.description}</p>
        </div>

        <style>{`
          .project-card-wrapper:hover .card-media { transform: scale(1.05); }
          .project-card-wrapper:hover .play-overlay { opacity: 1 !important; }
        `}</style>
      </motion.div>

      {/* Fullscreen Video Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0,0,0,0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsModalOpen(false)}
            style={{
              position: 'absolute', top: '1.5rem', right: '1.5rem',
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              color: 'white', cursor: 'pointer', zIndex: 10000,
              padding: '0.5rem', borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center'
            }}
          >
            <X size={28} />
          </button>

          {/* Video Embed */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '90%',
              maxWidth: '1100px',
              aspectRatio: '16/9',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 25px 80px rgba(0,0,0,0.8)'
            }}
          >
            <iframe
              src={project.videoUrl}
              title={project.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
