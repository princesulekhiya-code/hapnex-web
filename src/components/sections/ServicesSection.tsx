import React from 'react';
import { motion } from 'framer-motion';
import {
    Brain,
    Code,
    Cloud,
    Shield,
    Database,
    Cpu,
    ArrowRight,
} from 'lucide-react';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    features: string[];
    index: number;
    image: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
    icon,
    title,
    description,
    features,
    index,
    image,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-card h-full flex flex-col group"
            style={{
                overflow: 'hidden',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'rgba(18, 28, 47, 0.25)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            }}
            whileHover={{ y: -5 }}
        >
            {/* Animated Border Gradient */}
            <div style={{
                position: 'absolute',
                inset: 0,
                padding: '1px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(59,130,246,0.5), rgba(6,182,212,0.5), transparent, rgba(59,130,246,0.5))',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                zIndex: 10,
                pointerEvents: 'none',
                opacity: 0,
                transition: 'opacity 0.5s ease'
            }} className="group-hover-opacity-100" />

            {/* Hover Glow Effect */}
            <div style={{
                position: 'absolute',
                inset: '-8px',
                background: 'rgba(59, 130, 246, 0.05)',
                filter: 'blur(30px)',
                opacity: 0,
                transition: 'opacity 0.7s ease',
                pointerEvents: 'none'
            }} className="group-hover-opacity-100" />
            {/* Image Section */}
            <div style={{
                width: '100%',
                height: '200px',
                overflow: 'hidden',
                position: 'relative',
                background: '#000',
            }}>
                <motion.img
                    src={image}
                    alt={title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        opacity: 1,
                        filter: 'brightness(1.1)',
                    }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6 }}
                />

                {/* Clean Gradient Overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(9, 14, 26, 0.8) 0%, transparent 50%)',
                    pointerEvents: 'none',
                }}></div>

                {/* Subtle Icon Badge - Top Right */}
                <div
                    style={{
                        position: 'absolute',
                        top: '0.6rem',
                        right: '0.6rem',
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        background: 'rgba(59, 130, 246, 0.95)',
                        backdropFilter: 'blur(8px)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        zIndex: 2,
                    }}
                >
                    <div style={{ transform: 'scale(0.8)' }}>{icon}</div>
                </div>
            </div>

            {/* Content Section */}
            <div style={{ padding: '1.25rem 1.5rem 1.75rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    marginBottom: '0.75rem',
                    color: 'var(--text-1)',
                    letterSpacing: '-0.3px'
                }}>{title}</h3>

                <p style={{
                    color: 'var(--text-3)',
                    lineHeight: '1.5',
                    fontSize: '0.85rem',
                    marginBottom: '1rem',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}>
                    {description}
                </p>

                <div style={{ marginTop: 'auto' }}>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 1.25rem 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem'
                    }}>
                        {features.slice(0, 3).map((feature, idx) => (
                            <li
                                key={idx}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: 'var(--text-2)',
                                    fontSize: '0.8rem'
                                }}
                            >
                                <div style={{
                                    width: '3px',
                                    height: '3px',
                                    borderRadius: '50%',
                                    background: 'var(--accent-1)'
                                }} />
                                <span style={{ opacity: 0.8 }}>{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <motion.a
                        href="/contact"
                        className="inline-flex items-center gap-2 font-bold"
                        style={{
                            color: 'var(--accent-1)',
                            fontSize: '0.85rem',
                            textDecoration: 'none',
                            textTransform: 'uppercase',
                            letterSpacing: '0.8px',
                            marginTop: 'auto',
                            paddingTop: '1rem'
                        }}
                        whileHover={{ x: 5 }}
                    >
                        <span>EXPLORE SOLUTION</span>
                        <ArrowRight size={14} />
                    </motion.a>
                </div>
            </div>
        </motion.div>
    );
};

const ServicesSection: React.FC = () => {
    const services = [
        {
            icon: <Brain size={32} />,
            title: 'AI & Machine Learning',
            description:
                'Harness the power of artificial intelligence to automate processes, gain insights, and drive intelligent decision-making.',
            features: [
                'Custom AI model development',
                'Natural Language Processing',
                'Computer Vision solutions',
                'Predictive analytics',
            ],
            image: '/service_ai_ml.png',
        },
        {
            icon: <Code size={32} />,
            title: 'Web & App Development',
            description:
                'Build scalable, high-performance web and mobile applications that deliver exceptional user experiences.',
            features: [
                'Responsive web applications',
                'Native & cross-platform apps',
                'Progressive Web Apps (PWA)',
                'E-commerce solutions',
            ],
            image: '/service_web_dev.png',
        },
        {
            icon: <Cloud size={32} />,
            title: 'Cloud Solutions',
            description:
                'Migrate, optimize, and manage your infrastructure with enterprise-grade cloud solutions.',
            features: [
                'Cloud migration & deployment',
                'AWS, Azure, GCP expertise',
                'DevOps & CI/CD pipelines',
                'Serverless architecture',
            ],
            image: '/service_cloud.png',
        },
        {
            icon: <Shield size={32} />,
            title: 'Cyber Security',
            description:
                'Protect your digital assets with comprehensive security solutions and best practices.',
            features: [
                'Security audits & assessments',
                'Penetration testing',
                'Compliance management',
                'Incident response',
            ],
            image: '/service_security.png',
        },
        {
            icon: <Database size={32} />,
            title: 'Data Engineering',
            description:
                'Transform raw data into actionable insights with robust data pipelines and analytics.',
            features: [
                'Data warehouse design',
                'ETL pipeline development',
                'Big data processing',
                'Real-time analytics',
            ],
            image: '/service_data.png',
        },
        {
            icon: <Cpu size={32} />,
            title: 'IoT Solutions',
            description:
                'Connect and manage smart devices with scalable Internet of Things solutions.',
            features: [
                'IoT platform development',
                'Device management',
                'Edge computing',
                'Sensor integration',
            ],
            image: '/service_iot.png',
        },
    ];

    return (
        <section id="services" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="badge" style={{ marginBottom: '1rem' }}>Our Expertise</span>
                    <h2 className="mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800 }}>
                        Strategic <span className="gradient-text">Solutions</span>
                    </h2>
                    <p style={{
                        fontSize: '1.15rem',
                        maxWidth: '700px',
                        margin: '0 auto',
                        color: 'var(--text-2)',
                        lineHeight: 1.6
                    }}>
                        Hapnex delivers enterprise-grade intelligence through a diverse range of
                        specialized technology services designed for scale and impact.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '1.5rem',
                    maxWidth: '1400px',
                    margin: '0 auto'
                }}>
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
