import { PlaySquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      marginTop: 'auto',
      backgroundColor: 'var(--bg-color)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1rem' }}>
              <PlaySquare color="var(--accent-color)" />
              <span>Micheal<span className="text-gradient"> | Video editor</span></span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
              Elevating brands through high-impact short-form content and premium motion graphics.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link></li>
              <li><Link to="/portfolio" style={{ color: 'var(--text-secondary)' }}>Portfolio</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--text-secondary)' }}>Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Socials</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Twitter</a>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Instagram</a>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          © {new Date().getFullYear()} Micheal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
