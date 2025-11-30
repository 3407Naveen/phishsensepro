import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ThreatIntelligence = () => {
    return (
        <div>
            <Navbar onOpenLogin={() => { }} onOpenSignup={() => { }} />
            <section className="section" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '120px' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🌍</div>
                        <h1>Threat Intelligence</h1>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
                            The Threat Intelligence dashboard aggregates global phishing activity, malicious URLs, domain reputation tracking, IP behaviors, and real-time attack trends. Data is pulled from threat-intel feeds, ML-powered URL reputation engines, and global phishing databases.
                        </p>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Data Sources</h3>
                        <div className="grid-3 grid">
                            {[
                                { source: 'Threat-Intel Feeds', icon: '🔍' },
                                { source: 'ML URL Reputation', icon: '🤖' },
                                { source: 'Global Phishing DBs', icon: '🗄️' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '25px', borderRadius: '8px', textAlign: 'center', border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{item.icon}</div>
                                    <div style={{ color: 'var(--text-heading)', fontWeight: 'bold' }}>{item.source}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Observed Attack Vectors</h3>
                        <div className="grid-2 grid">
                            {[
                                'SaaS Login Impersonation',
                                'Fake Payment Links',
                                'Business Email Compromise',
                                'Credential Harvesting',
                                'Malware Distribution',
                                'Social Engineering Attacks'
                            ].map((vector, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '15px 20px', borderRadius: '6px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>⚡</span>
                                    <span style={{ color: 'var(--text-main)' }}>{vector}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--text-heading)' }}>Intelligence Tools</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {[
                                { tool: 'Live URL Checker', desc: 'Real-time URL reputation analysis' },
                                { tool: 'Domain Risk Lookup', desc: 'Check domain safety scores' },
                                { tool: 'Global Phishing Map', desc: 'Geo-based threat visualization' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'rgba(100,255,218,0.05)', padding: '30px', borderRadius: '8px', border: '1px dashed var(--primary)', minWidth: '280px' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '15px' }}>🛡️</div>
                                    <h4 style={{ color: 'var(--text-heading)', marginBottom: '10px' }}>{item.tool}</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '30px', borderRadius: '10px', marginBottom: '40px', background: 'rgba(0, 123, 255, 0.05)', border: '1px solid var(--secondary)' }}>
                        <h4 style={{ color: 'var(--secondary)', marginBottom: '15px' }}>🔒 Proactive Protection</h4>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Our threat intelligence protects companies from new and emerging threats before they strike by identifying and blocking malicious domains in real-time.
                        </p>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <Link to="/" className="btn btn-primary">Back to Home</Link>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default ThreatIntelligence;
