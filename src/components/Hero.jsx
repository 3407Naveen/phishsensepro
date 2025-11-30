import React from 'react';

const Hero = ({ onOpenSignup }) => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="section" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px',
            background: 'radial-gradient(circle at 50% 50%, #112240 0%, #020c1b 100%)'
        }}>
            <div className="container grid-2" style={{ alignItems: 'center' }}>
                <div className="hero-content animate-fade-in">
                    <div style={{
                        display: 'inline-block',
                        padding: '5px 10px',
                        background: 'rgba(100, 255, 218, 0.1)',
                        color: 'var(--primary)',
                        borderRadius: '4px',
                        marginBottom: '20px',
                        fontFamily: 'Roboto Mono, monospace',
                        fontSize: '0.9rem'
                    }}>
                        AI-Powered Threat Simulation
                    </div>
                    <h1>
                        Secure Your Organization Against <span className="text-gradient">Advanced Phishing</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '30px', maxWidth: '500px' }}>
                        PhishSense Pro uses next-gen AI to simulate realistic attacks, train employees, and detect threats before they breach your perimeter.
                    </p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <button className="btn btn-primary" onClick={() => scrollToSection('pricing')}>Start Free Trial</button>
                        <button className="btn" onClick={() => scrollToSection('dashboard')}>View Live Demo</button>
                    </div>

                    <div style={{ marginTop: '40px', display: 'flex', gap: '40px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <div>
                            <span style={{ display: 'block', fontSize: '1.5rem', color: 'var(--text-heading)', fontWeight: 'bold' }}>99.9%</span>
                            Detection Rate
                        </div>
                        <div>
                            <span style={{ display: 'block', fontSize: '1.5rem', color: 'var(--text-heading)', fontWeight: 'bold' }}>500+</span>
                            Enterprise Clients
                        </div>
                        <div>
                            <span style={{ display: 'block', fontSize: '1.5rem', color: 'var(--text-heading)', fontWeight: 'bold' }}>24/7</span>
                            AI Monitoring
                        </div>
                    </div>
                </div>

                <div className="hero-visual" style={{ position: 'relative' }}>
                    {/* Abstract visual representation of security/shield */}
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: 'linear-gradient(45deg, rgba(100, 255, 218, 0.05), rgba(0, 123, 255, 0.05))',
                        borderRadius: '20px',
                        border: '1px solid var(--border)',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                    }}>
                        {/* Mock UI Elements floating */}
                        <div style={{
                            position: 'absolute',
                            top: '20%',
                            left: '10%',
                            right: '10%',
                            background: 'var(--bg-card)',
                            padding: '20px',
                            borderRadius: '10px',
                            border: '1px solid var(--border)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            zIndex: 2
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(255, 99, 71, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff6347' }}>⚠️</div>
                                <div style={{ fontFamily: 'Roboto Mono', fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: #PH-9928</div>
                            </div>
                            <h4 style={{ marginBottom: '5px' }}>Suspicious Activity Detected</h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>AI Analysis: High Probability of Credential Harvesting.</p>
                            <div style={{ marginTop: '15px', height: '4px', background: '#233554', borderRadius: '2px' }}>
                                <div style={{ width: '85%', height: '100%', background: '#ff6347', borderRadius: '2px' }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontSize: '0.8rem' }}>
                                <span>Risk Score</span>
                                <span style={{ color: '#ff6347' }}>85/100</span>
                            </div>
                        </div>

                        {/* Background decorative elements */}
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(100px)', opacity: '0.1' }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
