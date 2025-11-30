import React, { useState } from 'react';

const faqs = [
    {
        q: "How does the AI Phishing Analyzer work?",
        a: "Our AI analyzes email headers, body content, and links using natural language processing and computer vision to detect subtle signs of phishing that traditional filters miss."
    },
    {
        q: "Can we customize the phishing simulations?",
        a: "Yes! You can use our library of 500+ templates or create your own custom scenarios tailored to your specific industry and company culture."
    },
    {
        q: "Is PhishSense Pro compliant with GDPR and SOC 2?",
        a: "Absolutely. We are fully GDPR, CCPA, and SOC 2 Type II compliant. Your data is encrypted at rest and in transit."
    },
    {
        q: "Do you integrate with Microsoft 365 and Google Workspace?",
        a: "Yes, we offer one-click API integrations with both Microsoft 365 and Google Workspace for seamless deployment and user syncing."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="section" style={{ background: 'var(--bg-dark)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 className="text-center" style={{ marginBottom: '60px' }}>Frequently Asked <span className="text-gradient">Questions</span></h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {faqs.map((faq, index) => (
                        <div key={index} className="glass" style={{ borderRadius: '8px', overflow: 'hidden' }}>
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                style={{
                                    width: '100%',
                                    textAlign: 'left',
                                    padding: '20px',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-heading)',
                                    fontSize: '1.1rem',
                                    fontWeight: '600',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                {faq.q}
                                <span style={{ color: 'var(--primary)', transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}>▼</span>
                            </button>
                            {openIndex === index && (
                                <div style={{ padding: '0 20px 20px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
