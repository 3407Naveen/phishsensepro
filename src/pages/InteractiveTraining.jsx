import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const InteractiveTraining = () => {
    return (
        <div>
            <Navbar onOpenLogin={() => { }} onOpenSignup={() => { }} />
            <section className="section" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '120px' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎓</div>
                        <h1>Interactive Training</h1>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
                            A gamified learning platform that helps employees build security awareness. It includes micro-lessons, quizzes, scenario-based training, and certification modules. Training is personalized based on user risk score and failed simulations.
                        </p>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '30px', color: 'var(--text-heading)', textAlign: 'center' }}>Training Categories</h3>
                        <div className="grid-2 grid">
                            {[
                                { category: 'Phishing 101', icon: '📧', desc: 'Fundamentals of identifying phishing attempts' },
                                { category: 'Email Hygiene', icon: '🧹', desc: 'Best practices for email security' },
                                { category: 'Social Engineering Defense', icon: '🛡️', desc: 'Recognizing manipulation tactics' },
                                { category: 'Real-World Case Studies', icon: '📚', desc: 'Learn from actual attack scenarios' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '25px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{item.icon}</div>
                                    <h4 style={{ color: 'var(--primary)', marginBottom: '10px' }}>{item.category}</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Gamification Features</h3>
                        <div className="grid-3 grid">
                            {[
                                { feature: 'Badges & Rewards', icon: '🏆' },
                                { feature: 'Progress Tracking', icon: '📊' },
                                { feature: 'Leaderboards', icon: '🥇' },
                                { feature: 'Certifications', icon: '📜' },
                                { feature: 'Points System', icon: '⭐' },
                                { feature: 'Achievements', icon: '🎯' }
                            ].map((item, i) => (
                                <div key={i} style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{item.icon}</div>
                                    <div style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{item.feature}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-heading)' }}>Personalized Learning Path</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {[
                                'Risk score assessment',
                                'Failed simulation analysis',
                                'Custom module recommendations',
                                'Adaptive difficulty levels',
                                'Performance-based progression'
                            ].map((step, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'var(--bg-dark)', padding: '15px', borderRadius: '6px' }}>
                                    <div style={{ width: '30px', height: '30px', background: 'var(--primary)', color: 'var(--bg-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>{i + 1}</div>
                                    <span style={{ color: 'var(--text-main)' }}>{step}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '60px' }}>
                        <h3 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--text-heading)' }}>UI Components</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Lesson Cards', 'Progress Rings', 'Interactive Learning Challenges'].map((visual, i) => (
                                <div key={i} style={{ background: 'rgba(100,255,218,0.05)', padding: '30px', borderRadius: '8px', border: '1px dashed var(--primary)', minWidth: '250px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎮</div>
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

export default InteractiveTraining;
