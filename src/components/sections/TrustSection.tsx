import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Award, Clock, Shield, Globe } from 'lucide-react';

interface StatProps {
    icon: React.ReactNode;
    value: string;
    label: string;
    description: string;
    delay: number;
}

const StatCard: React.FC<StatProps> = ({ icon, value, label, description, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay }}
            className="glass-card p-8"
        >
            <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-5"
                style={{
                    background: 'var(--gradient-primary)',
                    color: 'white',
                }}
            >
                {icon}
            </div>
            <div className="text-4xl font-bold mb-2 gradient-text">{value}</div>
            <div
                className="text-base font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
            >
                {label}
            </div>
            <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                {description}
            </div>
        </motion.div>
    );
};

const TrustSection: React.FC = () => {
    const stats = [
        {
            icon: <TrendingUp size={28} />,
            value: '500+',
            label: 'Projects Delivered',
            description: 'Successfully completed across 15+ industries worldwide',
        },
        {
            icon: <Users size={28} />,
            value: '98%',
            label: 'Client Satisfaction',
            description: 'Consistently rated excellent by our enterprise clients',
        },
        {
            icon: <Award size={28} />,
            value: '15+',
            label: 'Industries Served',
            description: 'From healthcare to finance, government to retail',
        },
        {
            icon: <Clock size={28} />,
            value: '30 Days',
            label: 'Avg Delivery Time',
            description: 'Fast turnaround without compromising on quality',
        },
        {
            icon: <Shield size={28} />,
            value: '99.9%',
            label: 'Uptime SLA',
            description: 'Enterprise-grade reliability and performance',
        },
        {
            icon: <Globe size={28} />,
            value: '24/7',
            label: 'Global Support',
            description: 'Round-the-clock expert assistance worldwide',
        },
    ];

    return (
        <section id="trust" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        Trusted by <span className="gradient-text">Industry Leaders</span>
                    </h2>
                    <p
                        className="text-lg max-w-3xl mx-auto leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        Our track record speaks for itself. We deliver excellence consistently across
                        diverse industries, backed by proven results and long-term partnerships with
                        leading organizations.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} delay={index * 0.06} />
                    ))}
                </div>

                {/* Client Logos Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-20 text-center"
                >
                    <div
                        className="text-sm font-semibold mb-8 uppercase tracking-wider"
                        style={{ color: 'var(--text-tertiary)' }}
                    >
                        Powering Innovation For
                    </div>
                    <div className="glass-card p-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                            {[
                                'Government Agencies',
                                'Fortune 500 Companies',
                                'Healthcare Providers',
                                'Financial Institutions',
                            ].map((client, idx) => (
                                <div
                                    key={idx}
                                    className="text-center py-4"
                                    style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.9375rem',
                                        fontWeight: 600,
                                    }}
                                >
                                    {client}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TrustSection;
