import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SimulationEngine = () => {
    return (
        <div>
            <Navbar onOpenLogin={() => { }} onOpenSignup={() => { }} />
            <section className="section" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '120px' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎣</div>
                        <h1>Simulation Engine</h1>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
                            The Simulation Engine showcases how organizations can create and run realistic phishing simulation campaigns to test employee readiness. Admins can choose templates, customize scenarios, set schedules, and track participation metrics.
                        </p>
                    </div>

                    <div className="grid-2 grid" style={{ gap: '40px', marginBottom: '60px' }}>
                        <div className="glass" style={{ padding: '40px', borderRadius: '10px' }}>
                            <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Workflow</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {['Choose Template', 'Customize Content', 'Target Employees', 'Schedule Campaign', 'Track Behavior'].map((step, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{ width: '30px', height: '30px', background: 'var(--primary)', color: 'var(--bg-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>{i + 1}</div>
                                        <span style={{ color: 'var(--text-main)' }}>{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass" style={{ padding: '40px', borderRadius: '10px' }}>
                            <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Metrics Captured</h3>
                            <ul style={{ color: 'var(--text-muted)', lineHeight: '2' }}>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Click-through rate</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Report rate</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Reaction time</li>
                                <li><span style={{ color: 'var(--primary)' }}>✓</span> Failure points</li>
                            </ul>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Template Types</h3>
                        <div className="grid-4 grid">
                            {['Credential Harvesters', 'Invoice Scams', 'Dropbox Clones', 'Tech-Support Scams'].map((type, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📧</div>
                                    <div style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{type}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--text-heading)' }}>Visual Components</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Simulation Timeline', 'Campaign Success Charts', 'Employee Performance Heatmaps'].map((visual, i) => (
                                <div key={i} style={{ background: 'rgba(100,255,218,0.05)', padding: '30px', borderRadius: '8px', border: '1px dashed var(--primary)', minWidth: '250px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📊</div>
                                    <div style={{ color: 'var(--text-heading)' }}>{visual}</div>
                                </div>
                            ))}
                        </div>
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

export default SimulationEngine;
