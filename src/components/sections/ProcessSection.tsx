import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, CheckCircle2, CloudUpload, ShieldCheck } from 'lucide-react';

const ProcessSection: React.FC = () => {
    const steps = [
        {
            icon: <Search size={24} />,
            title: '01. Discovery',
            description: 'We dive deep into your business requirements, goals, and challenges to define the scope and objectives.',
        },
        {
            icon: <PenTool size={24} />,
            title: '02. Strategy',
            description: 'Crafting a robust architecture and technology roadmap tailored to your specific enterprise needs.',
        },
        {
            icon: <Code2 size={24} />,
            title: '03. Delivery',
            description: 'Agile development and execution by our expert engineering teams using cutting-edge technologies.',
        },
        {
            icon: <CheckCircle2 size={24} />,
            title: '04. Validation',
            description: 'Rigorous testing and quality assurance to ensure the highest standards of performance and security.',
        },
    ];

    return (
        <section id="process" className="section" style={{ background: 'var(--bg-primary)' }}>
            <div className="container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="mb-6">
                            Our Modern <span className="gradient-text">Delivery Process</span>
                        </h2>
                        <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
                            We follow a streamlined, outcome-driven methodology that ensures your projects
                            are delivered on time, within budget, and at the highest quality standard.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 glass-card">
                                <ShieldCheck size={24} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                                <div>
                                    <div className="font-bold mb-1">Security-First Approach</div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        Security is baked into every stage of our development lifecycle.
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 glass-card">
                                <CloudUpload size={24} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                                <div>
                                    <div className="font-bold mb-1">Scalable Infrastructure</div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        We build solutions that grow with your business needs effortlessly.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="glass-card p-8"
                            >
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                                    style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--accent-primary)' }}
                                >
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-sm" style={{ color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
