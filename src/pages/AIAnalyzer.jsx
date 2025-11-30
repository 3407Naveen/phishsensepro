import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AIAnalyzer = () => {
    return (
        <div>
            <Navbar onOpenLogin={() => { }} onOpenSignup={() => { }} />
            <section className="section" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '120px' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛡️</div>
                        <h1>AI Phishing Analyzer</h1>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
                            PhishSense Pro's AI Phishing Analyzer is a real-time email threat-detection engine powered by NLP and machine-learning models. It scans incoming emails, analyzes text patterns, inspects URLs, detects spoofed senders, and flags zero-day phishing attacks.
                        </p>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>How It Works</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {[
                                { step: 'Email Ingestion', desc: 'Captures incoming emails in real-time' },
                                { step: 'NLP Classification', desc: 'Analyzes text patterns and linguistic manipulation' },
                                { step: 'Threat Pattern Matching', desc: 'Compares against known phishing signatures' },
                                { step: 'Anomaly Scoring', desc: 'Assigns risk levels based on multiple factors' },
                                { step: 'Alert Generation', desc: 'Notifies admins of high-risk threats' }
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'var(--bg-dark)', padding: '15px', borderRadius: '6px' }}>
                                    <div style={{ width: '30px', height: '30px', background: 'var(--primary)', color: 'var(--bg-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>{i + 1}</div>
                                    <div>
                                        <div style={{ color: 'var(--text-heading)', fontWeight: 'bold', marginBottom: '5px' }}>{item.step}</div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid-2 grid" style={{ gap: '30px', marginBottom: '40px' }}>
                        <div className="glass" style={{ padding: '30px', borderRadius: '10px' }}>
                            <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Key Benefits</h3>
                            <ul style={{ color: 'var(--text-muted)', lineHeight: '2' }}>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Improved detection accuracy</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Automated triage</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Faster investigation</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Reduced manual review</li>
                            </ul>
                        </div>

                        <div className="glass" style={{ padding: '30px', borderRadius: '10px' }}>
                            <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Use Cases</h3>
                            <ul style={{ color: 'var(--text-muted)', lineHeight: '2' }}>
                                <li><span style={{ color: 'var(--primary)' }}>•</span> Enterprise inbox protection</li>
                                <li><span style={{ color: 'var(--primary)' }}>•</span> Monitoring compromised accounts</li>
                                <li><span style={{ color: 'var(--primary)' }}>•</span> Catching bypass attempts</li>
                                <li><span style={{ color: 'var(--primary)' }}>•</span> Zero-day threat detection</li>
                            </ul>
                        </div>
                    </div>

                    <div style={{ marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--text-heading)' }}>Visual Components</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Live Threat Meter', 'Risk Analysis Timeline', 'Email Breakdown Viewer'].map((visual, i) => (
                                <div key={i} style={{ background: 'rgba(100,255,218,0.05)', padding: '30px', borderRadius: '8px', border: '1px dashed var(--primary)', minWidth: '250px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📊</div>
                                    <div style={{ color: 'var(--text-heading)' }}>{visual}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '30px', borderRadius: '10px', marginBottom: '40px', background: 'rgba(100, 255, 218, 0.05)' }}>
                        <h4 style={{ color: 'var(--primary)', marginBottom: '15px' }}>🔍 Advanced Detection</h4>
                        <p style={{ color: 'var(--text-muted)' }}>
                            The analyzer scores risk levels by identifying linguistic manipulation tricks and performs link-sandboxing to inspect malicious redirects before they reach end users.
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

export default AIAnalyzer;
