import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { navLinks } from '../data/navigation';

const grouped = {
    Company: ['About', 'Careers', 'Blog', 'Contact'],
    Services: ['AI Automation', 'Web & App Engineering', 'Cloud Modernization', 'Cyber Security', 'Data Engineering', 'IoT & Edge'],
    Resources: ['Portfolio', 'Case Studies', 'Industries', 'Privacy Policy', 'Terms'],
};

const Footer: React.FC = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
            <div className="container section" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1rem' }}>
                            <img
                                src="/logo-new.png"
                                alt="Hapnex Innovations"
                                style={{
                                    height: 45,
                                    width: 'auto',
                                    objectFit: 'contain'
                                }}
                            />
                        </div>
                        <p style={{ maxWidth: 420, marginBottom: '1.25rem' }}>
                            Global engineering partner for AI-first enterprises. Calm, reliable, and obsessed with measurable outcomes.
                        </p>
                        <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                            <input
                                type="email"
                                placeholder="Work email"
                                aria-label="Work email"
                                style={{
                                    flex: 1,
                                    padding: '0.85rem 1rem',
                                    borderRadius: 12,
                                    border: '1px solid var(--border)',
                                    background: 'rgba(255,255,255,0.03)',
                                    color: 'var(--text-1)',
                                }}
                            />
                            <button className="btn btn-primary" style={{ padding: '0.85rem 1.4rem' }}>
                                Subscribe
                            </button>
                        </div>
                    </div>

                    {Object.entries(grouped).map(([group, items]) => {
                        const fallbackMap: Record<string, string> = {
                            'AI Automation': '/services/ai-automation',
                            'Web & App Engineering': '/services/digital-products',
                            'Cloud Modernization': '/services/cloud-modernization',
                            'Cyber Security': '/services/cyber-resilience',
                            'Data Engineering': '/services/data-engineering',
                            'IoT & Edge': '/services/iot-solutions',
                            'Case Studies': '/portfolio',
                            'Industries': '/industries',
                            'Privacy Policy': '/privacy',
                            Terms: '/terms',
                            Careers: '/careers',
                            Blog: '/blog',
                            Contact: '/contact',
                            About: '/about',
                            Portfolio: '/portfolio',
                        };

                        return (
                            <div key={group} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                <h4 style={{ fontWeight: 700 }}>{group}</h4>
                                {items.map((item) => {
                                    const match = navLinks.find((l) => l.label.toLowerCase() === item.toLowerCase());
                                    const to = match?.to ?? fallbackMap[item] ?? '#';
                                    return (
                                        <NavLink
                                            key={item}
                                            to={to}
                                            style={{ color: 'var(--text-2)', textDecoration: 'none' }}
                                            className="pill"
                                        >
                                            {item}
                                        </NavLink>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>

                <div className="divider" />

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <p style={{ color: 'var(--text-3)' }}>© 2026 Hapnex Innovations Pvt. Ltd. All rights reserved.</p>
                    <button
                        onClick={scrollToTop}
                        className="btn btn-ghost"
                        style={{ padding: '0.65rem 0.9rem', borderRadius: '999px' }}
                        aria-label="Back to top"
                    >
                        <ArrowUp size={18} />
                        Top
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
