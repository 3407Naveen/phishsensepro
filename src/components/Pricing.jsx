import React from 'react';

const Pricing = ({ onOpenSignup }) => {
    return (
        <section id="pricing" className="section" style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '60px' }}>
                    <h2>Flexible <span className="text-gradient">Pricing</span></h2>
                    <p style={{ color: 'var(--text-muted)' }}>Choose the defense level that fits your organization.</p>
                </div>

                <div className="grid grid-3">
                    {/* Starter Plan */}
                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Starter</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px' }}>$299<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>For small teams building awareness.</p>
                        <ul style={{ textAlign: 'left', marginBottom: '30px', color: 'var(--text-main)', lineHeight: '2' }}>
                            <li>✓ 100 Users</li>
                            <li>✓ Basic Phishing Sims</li>
                            <li>✓ Monthly Reports</li>
                            <li>✓ Email Support</li>
                        </ul>
                        <button className="btn" style={{ width: '100%' }} onClick={onOpenSignup}>Get Started</button>
                    </div>

                    {/* Business Plan */}
                    <div className="glass" style={{
                        padding: '40px',
                        borderRadius: '10px',
                        textAlign: 'center',
                        border: '1px solid var(--primary)',
                        boxShadow: '0 0 30px rgba(100, 255, 218, 0.1)',
                        position: 'relative',
                        transform: 'scale(1.05)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '-15px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'var(--primary)',
                            color: 'var(--bg-dark)',
                            padding: '5px 15px',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}>MOST POPULAR</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Business</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px' }}>$599<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Full protection for growing companies.</p>
                        <ul style={{ textAlign: 'left', marginBottom: '30px', color: 'var(--text-main)', lineHeight: '2' }}>
                            <li>✓ 1,000 Users</li>
                            <li>✓ AI Threat Analysis</li>
                            <li>✓ Advanced Simulations</li>
                            <li>✓ API Access</li>
                            <li>✓ Priority Support</li>
                        </ul>
                        <button className="btn btn-primary" style={{ width: '100%' }} onClick={onOpenSignup}>Start Free Trial</button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="glass" style={{ padding: '40px', borderRadius: '10px', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Enterprise</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Custom</div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Maximum security for large orgs.</p>
                        <ul style={{ textAlign: 'left', marginBottom: '30px', color: 'var(--text-main)', lineHeight: '2' }}>
                            <li>✓ Unlimited Users</li>
                            <li>✓ Dedicated Threat Hunter</li>
                            <li>✓ Custom Integrations</li>
                            <li>✓ SSO & MFA Enforcement</li>
                            <li>✓ 24/7 SLA Support</li>
                        </ul>
                        <button className="btn" style={{ width: '100%' }} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Contact Sales</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
