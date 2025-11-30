import React, { useState } from 'react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000); // Reset after 5 seconds
    };

    return (
        <section id="contact" className="section" style={{ background: 'var(--bg-card)' }}>
            <div className="container grid-2" style={{ alignItems: 'center' }}>
                <div>
                    <h2 style={{ marginBottom: '20px' }}>Get in <span className="text-gradient">Touch</span></h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
                        Ready to elevate your security posture? Our team is here to help you get started.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{ width: '40px', height: '40px', background: 'rgba(100, 255, 218, 0.1)', color: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📍</div>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Headquarters</div>
                                <div style={{ color: 'var(--text-muted)' }}>123 Cyber Way, Silicon Valley, CA</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{ width: '40px', height: '40px', background: 'rgba(100, 255, 218, 0.1)', color: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📧</div>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Email Us</div>
                                <div style={{ color: 'var(--text-muted)' }}>contact@phishsensepro.com</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{ width: '40px', height: '40px', background: 'rgba(100, 255, 218, 0.1)', color: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞</div>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Call Us</div>
                                <div style={{ color: 'var(--text-muted)' }}>+1 (888) 555-0123</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass" style={{ padding: '40px', borderRadius: '10px' }}>
                    {submitted ? (
                        <div style={{ textAlign: 'center', padding: '40px 0' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>✅</div>
                            <h3 style={{ marginBottom: '10px' }}>Message Sent!</h3>
                            <p style={{ color: 'var(--text-muted)' }}>We'll get back to you within 24 hours.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem' }}>Full Name</label>
                                <input required type="text" placeholder="John Doe" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem' }}>Work Email</label>
                                <input required type="email" placeholder="john@company.com" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem' }}>Message</label>
                                <textarea required rows="4" placeholder="Tell us about your needs..." style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }}></textarea>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
