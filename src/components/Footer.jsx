import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: '#020c1b', padding: '60px 0 20px', borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div className="grid grid-4" style={{ marginBottom: '40px' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', fontFamily: 'Roboto Mono, monospace', marginBottom: '20px' }}>
                            PhishSense<span style={{ color: 'var(--text-heading)' }}>Pro</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Advanced AI-powered phishing defense and security awareness training platform.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Platform</h4>
                        <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '2' }}>
                            <li><a href="#" style={{ color: 'inherit' }}>Phishing Simulator</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>AI Analyzer</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Training Modules</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Threat Intel</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Company</h4>
                        <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '2' }}>
                            <li><a href="#" style={{ color: 'inherit' }}>About Us</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Careers</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Blog</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Connect</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            {['Twitter', 'LinkedIn', 'GitHub'].map(social => (
                                <a key={social} href="#" style={{
                                    width: '40px',
                                    height: '40px',
                                    background: 'var(--bg-card)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '50%',
                                    color: 'var(--text-main)'
                                }}>
                                    {social[0]}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '20px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    &copy; {new Date().getFullYear()} PhishSense Pro. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
