import React, { useState, useEffect } from 'react';
import '../index.css';

const Navbar = ({ onOpenLogin, onOpenSignup }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '20px 0',
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(2, 12, 27, 0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      boxShadow: scrolled ? '0 10px 30px -10px rgba(2,12,27,0.7)' : 'none'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" onClick={(e) => scrollToSection(e, 'hero')} className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', fontFamily: 'Roboto Mono, monospace' }}>
          PhishSense<span style={{ color: 'var(--text-heading)' }}>Pro</span>
        </a>
        <ul className="nav-links" style={{ display: 'flex', gap: '30px' }}>
          <li><a href="#features" onClick={(e) => scrollToSection(e, 'features')} style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}><span style={{ color: 'var(--primary)', marginRight: '5px' }}>//</span>Features</a></li>
          <li><a href="#dashboard" onClick={(e) => scrollToSection(e, 'dashboard')} style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}><span style={{ color: 'var(--primary)', marginRight: '5px' }}>//</span>Solutions</a></li>
          <li><a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}><span style={{ color: 'var(--primary)', marginRight: '5px' }}>//</span>Pricing</a></li>
          <li><a href="#faq" onClick={(e) => scrollToSection(e, 'faq')} style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}><span style={{ color: 'var(--primary)', marginRight: '5px' }}>//</span>Resources</a></li>
          <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}><span style={{ color: 'var(--primary)', marginRight: '5px' }}>//</span>Contact</a></li>
        </ul>
        <div className="cta">
          <button className="btn" style={{ marginRight: '15px' }} onClick={onOpenLogin}>Log In</button>
          <button className="btn btn-primary" onClick={onOpenSignup}>Get Started</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
