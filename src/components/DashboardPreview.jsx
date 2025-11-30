import React from 'react';

const DashboardPreview = () => {
    return (
        <section id="dashboard" className="section" style={{ background: 'var(--bg-card)' }}>
            <div className="container">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '60px' }}>
                    <h2 className="text-center">Live Threat <span className="text-gradient">Intelligence</span></h2>
                    <p className="text-center" style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
                        Monitor your organization's security posture in real-time with our advanced analytics dashboard.
                    </p>
                </div>

                {/* Dashboard Mockup */}
                <div className="glass" style={{
                    borderRadius: '20px',
                    padding: '20px',
                    border: '1px solid var(--border)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                }}>
                    {/* Top Bar */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '15px' }}>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <span style={{ fontWeight: 'bold' }}>Dashboard</span>
                            <span style={{ color: 'var(--text-muted)' }}>Campaigns</span>
                            <span style={{ color: 'var(--text-muted)' }}>Users</span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <div style={{ width: '10px', height: '10px', background: '#00ff88', borderRadius: '50%' }}></div>
                            <span style={{ fontSize: '0.8rem', color: '#00ff88' }}>System Operational</span>
                        </div>
                    </div>

                    {/* Grid Content */}
                    <div className="grid grid-3" style={{ gap: '20px' }}>
                        {/* Stat Card 1 */}
                        <div style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '10px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Active Campaigns</h4>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>12</div>
                            <div style={{ fontSize: '0.8rem', color: '#00ff88', marginTop: '5px' }}>+2 this week</div>
                        </div>
                        {/* Stat Card 2 */}
                        <div style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '10px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Phish-Prone %</h4>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>4.2%</div>
                            <div style={{ fontSize: '0.8rem', color: '#00ff88', marginTop: '5px' }}>-1.5% from last month</div>
                        </div>
                        {/* Stat Card 3 */}
                        <div style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '10px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Reported Threats</h4>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,248</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Total YTD</div>
                        </div>

                        {/* Main Chart Area (Span 2) */}
                        <div style={{ gridColumn: 'span 2', background: 'var(--bg-dark)', padding: '20px', borderRadius: '10px', minHeight: '300px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Attack Vectors Over Time</h4>
                            {/* CSS Bar Chart Mock */}
                            <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '10px', paddingBottom: '20px', borderBottom: '1px solid var(--border)' }}>
                                {[40, 60, 45, 70, 50, 80, 65, 90, 75, 60, 85, 95].map((h, i) => (
                                    <div key={i} style={{
                                        flex: 1,
                                        height: `${h}%`,
                                        background: i % 2 === 0 ? 'var(--primary)' : 'var(--secondary)',
                                        opacity: 0.7,
                                        borderRadius: '4px 4px 0 0'
                                    }}></div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                <span>Jan</span><span>Dec</span>
                            </div>
                        </div>

                        {/* Recent Activity (Span 1) */}
                        <div style={{ background: 'var(--bg-dark)', padding: '20px', borderRadius: '10px' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Recent Incidents</h4>
                            <ul style={{ fontSize: '0.85rem' }}>
                                {[
                                    { user: 'J. Doe', action: 'Clicked Link', time: '2m ago', risk: 'High' },
                                    { user: 'A. Smith', action: 'Reported Email', time: '15m ago', risk: 'Low' },
                                    { user: 'M. Jones', action: 'Failed Simulation', time: '1h ago', risk: 'Medium' },
                                    { user: 'K. Lee', action: 'Entered Creds', time: '3h ago', risk: 'Critical' },
                                ].map((item, i) => (
                                    <li key={i} style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                            <span style={{ fontWeight: 'bold' }}>{item.user}</span>
                                            <span style={{ color: item.risk === 'Critical' ? '#ff6347' : item.risk === 'High' ? '#ffa500' : 'var(--primary)' }}>{item.risk}</span>
                                        </div>
                                        <div style={{ color: 'var(--text-muted)' }}>{item.action} • {item.time}</div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
