import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const IncidentResponse = () => {
    return (
        <div>
            <Navbar onOpenLogin={() => { }} onOpenSignup={() => { }} />
            <section className="section" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '120px' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⚡</div>
                        <h1>Incident Response</h1>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
                            One-click reporting tool that lets employees instantly flag suspicious emails. Reported emails are automatically analyzed using ML, metadata extraction, and sandbox detonation to determine the threat level.
                        </p>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Response Workflow</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                { step: 'User Reports', desc: 'Employee clicks report button on suspicious email', icon: '👤' },
                                { step: 'Auto-Analysis', desc: 'ML engine analyzes email content and metadata', icon: '🤖' },
                                { step: 'Threat Score', desc: 'Risk level calculated based on multiple factors', icon: '📊' },
                                { step: 'Recommended Action', desc: 'System suggests quarantine, delete, or allow', icon: '💡' },
                                { step: 'Response Workflow', desc: 'Automated ticket creation and admin notification', icon: '✅' }
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', gap: '20px', background: 'var(--bg-dark)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>{item.icon}</div>
                                    <div>
                                        <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>{item.step}</h4>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '30px', color: 'var(--text-heading)', textAlign: 'center' }}>Automation Features</h3>
                        <div className="grid-2 grid">
                            {[
                                { feature: 'Incident Ticket Creation', icon: '🎫' },
                                { feature: 'Tag Management', icon: '🏷️' },
                                { feature: 'Admin Alerts', icon: '🔔' },
                                { feature: 'Response Summaries', icon: '📝' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '25px', borderRadius: '8px', border: '1px solid var(--border)', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{item.icon}</div>
                                    <div style={{ color: 'var(--text-heading)', fontWeight: 'bold' }}>{item.feature}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--text-heading)' }}>Investigation Tools</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {[
                                { tool: 'Email Investigation Panel', desc: 'Deep-dive analysis interface' },
                                { tool: 'Metadata Viewer', desc: 'Header and routing information' },
                                { tool: 'Threat Action Suggestions', desc: 'AI-powered recommendations' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'rgba(100,255,218,0.05)', padding: '30px', borderRadius: '8px', border: '1px dashed var(--primary)', minWidth: '280px' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '15px' }}>🔍</div>
                                    <h4 style={{ color: 'var(--text-heading)', marginBottom: '10px' }}>{item.tool}</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '30px', borderRadius: '10px', marginBottom: '40px', background: 'rgba(255, 99, 71, 0.05)', border: '1px solid #ff6347' }}>
                        <h4 style={{ color: '#ff6347', marginBottom: '15px' }}>⚡ Drastically Reduced Response Time</h4>
                        <p style={{ color: 'var(--text-muted)' }}>
                            This feature simplifies cybersecurity operations by automating the entire investigation workflow, reducing average response time from hours to minutes.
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

export default IncidentResponse;
