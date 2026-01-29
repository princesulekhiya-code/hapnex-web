import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Heart, Building2, Landmark, ShoppingCart, Cpu } from 'lucide-react';

const IndustriesSection: React.FC = () => {
    const industries = [
        {
            icon: <Landmark size={32} />,
            name: 'Government & E-Governance',
            description: 'Building secure citizen portals and automated administrative workflows for modern governance.',
        },
        {
            icon: <Building2 size={32} />,
            name: 'Financial Services',
            description: 'Next-gen fintech solutions with advanced security, real-time analytics, and seamless integrations.',
        },
        {
            icon: <Heart size={32} />,
            name: 'Healthcare & Pharma',
            description: 'Intelligent patient management systems and clinical data platforms focused on accuracy and privacy.',
        },
        {
            icon: <Cpu size={32} />,
            name: 'Manufacturing & Industrial',
            description: 'Supply chain automation and IoT-powered monitoring for optimized production cycles.',
        },
        {
            icon: <ShoppingCart size={32} />,
            name: 'Retail & E-Commerce',
            description: 'Scalable omnichannel platforms with personalized AI recommendations and integrated logistics.',
        },
        {
            icon: <Briefcase size={32} />,
            name: 'Resource & Energy',
            description: 'Smart infrastructure management and data-driven optimization for utility and energy sectors.',
        },
    ];

    return (
        <section id="industries" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        Industries We <span className="gradient-text">Empower</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        Our solutions are domain-focused. We combine technical excellence with
                        deep industry knowledge to solve sector-specific challenges.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {industries.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="glass-card p-10 flex flex-col items-center text-center group"
                        >
                            <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                                style={{ background: 'var(--gradient-primary)', color: 'white' }}
                            >
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                                {item.name}
                            </h3>
                            <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesSection;
