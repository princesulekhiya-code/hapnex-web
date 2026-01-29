import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Rocket, ShieldCheck, Globe, Zap } from 'lucide-react';

const AboutSection: React.FC = () => {
    const visionMission = [
        {
            icon: <Lightbulb size={40} />,
            title: 'Our Vision',
            description:
                'To become a globally trusted technology partner that transforms ideas into impactful digital solutions, empowering businesses and governments through innovation, reliability, and excellence.',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: <Target size={40} />,
            title: 'Our Mission',
            description:
                'Design and deliver scalable, secure, and intelligent technology solutions that solve real-world challenges. We strive to empower our clients through cutting-edge development and a culture built on integrity.',
            gradient: 'from-purple-500 to-pink-500',
        },
    ];

    const ambitions = [
        {
            icon: <Rocket />,
            title: 'Digital Transformation',
            description: 'Leading digital transformation across all major industries.',
        },
        {
            icon: <ShieldCheck />,
            title: 'World-Class Quality',
            description: 'Delivering secure, scalable, and premium software products.',
        },
        {
            icon: <Zap />,
            title: 'Meaningful Impact',
            description: 'Creating real value for businesses and global communities.',
        },
        {
            icon: <Globe />,
            title: 'Global Expansion',
            description: 'Expanding footprint globally while staying rooted in values.',
        },
    ];

    return (
        <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Vision & Mission */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        About <span className="gradient-text">Hapnex</span>
                    </h2>
                    <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        We are a technology innovation company committed to building intelligent solutions
                        that empower businesses and transform industries.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {visionMission.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-10"
                        >
                            <motion.div
                                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                                style={{
                                    background: 'var(--gradient-primary)',
                                    color: 'white',
                                }}

                            >
                                {item.icon}
                            </motion.div>
                            <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Ambition */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h3 className="text-4xl font-bold mb-4">
                        Our <span className="gradient-text">Ambition</span>
                    </h3>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        Building a future-ready organization that creates meaningful impact across the globe
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ambitions.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}

                            className="glass-card p-6 text-center"
                        >
                            <motion.div
                                className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4"
                                style={{
                                    background: 'var(--gradient-primary)',
                                    color: 'white',
                                }}

                            >
                                {item.icon}
                            </motion.div>
                            <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                            <p style={{ color: 'var(--text-secondary)' }}>{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
