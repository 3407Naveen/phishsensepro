import React from 'react';
import { Link } from 'react-router-dom';

const features = [
    { id: 'ai-analyzer', title: "AI Phishing Analyzer", desc: "Scans suspicious emails in real-time using NLP to highlight risky patterns and block zero-day attacks.", icon: "🛡️" },
    { id: 'simulation-engine', title: "Simulation Engine", desc: "Generate and schedule realistic phishing campaigns with customizable templates to test employee readiness.", icon: "🎣" },
    { id: 'vulnerability-scoring', title: "Vulnerability Scoring", desc: "Rate users based on their behavior and click-rates to identify high-risk individuals for targeted training.", icon: "📊" },
    { id: 'threat-intelligence', title: "Threat Intelligence", desc: "Live dashboard showing trending phishing URLs, domains, and attack vectors from global data feeds.", icon: "🌍" },
    { id: 'interactive-training', title: "Interactive Training", desc: "Gamified lessons, quizzes, and certifications to engage employees and improve security culture.", icon: "🎓" },
    { id: 'incident-response', title: "Incident Response", desc: "One-click reporting tools and automated investigation workflows to slash response times.", icon: "⚡" }
];

const Features = () => {
    return (
        <section id="features" className="section" style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Enterprise-Grade <span className="text-gradient">Capabilities</span></h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Everything you need to build a human firewall and secure your organization from social engineering.
                    </p>
                </div>
                <div className="grid grid-3">
                    {features.map((feature) => (
                        <div key={feature.id} className="feature-card glass" style={{
                            padding: '30px',
                            borderRadius: '10px',
                            transition: 'transform 0.3s ease',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.borderColor = 'var(--primary)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                            }}
                        >
                            <div style={{
                                fontSize: '2.5rem',
                                marginBottom: '20px',
                                background: 'rgba(100, 255, 218, 0.1)',
                                width: '60px',
                                height: '60px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '10px'
                            }}>{feature.icon}</div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', flexGrow: 1 }}>{feature.desc}</p>
                            <Link to={`/features/${feature.id}`} className="btn" style={{
                                marginTop: '20px',
                                fontSize: '0.9rem',
                                padding: '8px 20px',
                                alignSelf: 'flex-start',
                                border: 'none',
                                background: 'transparent',
                                color: 'var(--primary)',
                                paddingLeft: 0,
                                textAlign: 'left'
                            }}>Learn more →</Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
