import React from 'react';

const logos = [
    { name: 'NVIDIA', url: 'https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg' },
    { name: 'Microsoft', url: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'Google', url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Amazon', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Intel', url: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Intel-logo.svg' },
    { name: 'Meta', url: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
    { name: 'Tesla', url: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg' },
    { name: 'Oracle', url: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
];

const TrustMarquee: React.FC = () => {
    return (
        <section style={{
            padding: '4rem 0',
            background: 'rgba(9, 14, 26, 0.4)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem' }}>Global Partnerships</span>
                <h3 style={{ opacity: 0.6, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Powering next-gen systems for industry leaders
                </h3>
            </div>

            <div style={{ position: 'relative', display: 'flex', overflow: 'hidden' }}>
                {/* Fade Overlays */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    background: 'linear-gradient(90deg, var(--bg-1) 0%, transparent 15%, transparent 85%, var(--bg-1) 100%)',
                    pointerEvents: 'none'
                }} />

                <div className="animate-marquee">
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={index} style={{
                            padding: '0 3rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minWidth: '200px'
                        }}>
                            <img
                                src={logo.url}
                                alt={logo.name}
                                style={{
                                    height: '35px',
                                    width: 'auto',
                                    filter: 'grayscale(1) brightness(2) opacity(0.5)',
                                    transition: 'all 0.4s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.filter = 'grayscale(0) brightness(1) opacity(1)';
                                    e.currentTarget.style.transform = 'scale(1.1)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.filter = 'grayscale(1) brightness(2) opacity(0.5)';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustMarquee;
