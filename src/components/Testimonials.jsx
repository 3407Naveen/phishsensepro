import React from 'react';

const testimonials = [
    {
        quote: "PhishSense Pro reduced our click rate from 15% to under 2% in just three months. The AI analysis is a game changer.",
        author: "Sarah Jenkins",
        role: "CISO, TechFlow Inc."
    },
    {
        quote: "The most realistic simulation engine we've tested. Our employees actually enjoy the training modules now.",
        author: "Michael Chen",
        role: "IT Director, GlobalFin"
    },
    {
        quote: "Implementation was seamless. The dashboard gives us instant visibility into our human risk factors.",
        author: "David Ross",
        role: "Security Lead, HealthPlus"
    }
];

const Testimonials = () => {
    return (
        <section className="section" style={{ background: 'var(--bg-card)' }}>
            <div className="container">
                <h2 className="text-center" style={{ marginBottom: '60px' }}>Trusted by <span className="text-gradient">Security Leaders</span></h2>

                <div className="grid grid-3">
                    {testimonials.map((t, i) => (
                        <div key={i} className="glass" style={{ padding: '30px', borderRadius: '10px' }}>
                            <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '20px', lineHeight: '1' }}>"</div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: 'var(--text-heading)' }}>{t.quote}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ width: '40px', height: '40px', background: 'var(--border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                    {t.author[0]}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{t.author}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
