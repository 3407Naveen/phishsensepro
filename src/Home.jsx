import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

function Home() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isSignupOpen, setIsSignupOpen] = useState(false);

    return (
        <div className="app">
            <Navbar
                onOpenLogin={() => setIsLoginOpen(true)}
                onOpenSignup={() => setIsSignupOpen(true)}
            />
            <Hero onOpenSignup={() => setIsSignupOpen(true)} />
            <Features />
            <DashboardPreview />
            <Pricing onOpenSignup={() => setIsSignupOpen(true)} />
            <Testimonials />
            <section id="faq">
                <FAQ />
            </section>
            <Contact />
            <Footer />

            {/* Login Modal */}
            <Modal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                title="Welcome Back"
            >
                <form onSubmit={(e) => { e.preventDefault(); alert('Login simulated!'); setIsLoginOpen(false); }}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Email</label>
                        <input type="email" placeholder="name@company.com" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} required />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Password</label>
                        <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} required />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Log In</button>
                    <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9rem' }}>
                        <a href="#" style={{ color: 'var(--text-muted)' }}>Forgot password?</a>
                    </div>
                </form>
            </Modal>

            {/* Signup Modal */}
            <Modal
                isOpen={isSignupOpen}
                onClose={() => setIsSignupOpen(false)}
                title="Start Your Free Trial"
            >
                <form onSubmit={(e) => { e.preventDefault(); alert('Signup simulated!'); setIsSignupOpen(false); }}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Work Email</label>
                        <input type="email" placeholder="name@company.com" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} required />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Company Name</label>
                        <input type="text" placeholder="Acme Corp" style={{ width: '100%', padding: '12px', background: 'var(--bg-dark)', border: '1px solid var(--border)', borderRadius: '4px', color: 'white' }} required />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Get Started</button>
                    <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        No credit card required. 14-day free trial.
                    </p>
                </form>
            </Modal>
        </div>
    );
}

export default Home;
