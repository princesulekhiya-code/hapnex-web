import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, Sparkles, ArrowRight, Play } from 'lucide-react';

const HeroSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const rotatingTexts = [
        'AI & Machine Learning',
        'Enterprise Software',
        'Cloud Infrastructure',
        'Digital Transformation',
        'Cybersecurity Solutions',
    ];

    const [currentTextIndex, setCurrentTextIndex] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="home"
            ref={ref}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ paddingTop: '6rem', paddingBottom: '4rem' }}
        >
            <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="mb-6"
                        >
                            <div className="badge">
                                <Sparkles size={16} />
                                <span>Trusted by Fortune 500 Companies</span>
                            </div>
                        </motion.div>

                        {/* Main Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="mb-6"
                            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                        >
                            Where Ideas Become{' '}
                            <span className="gradient-text">Intelligent Solutions</span>
                        </motion.h1>

                        {/* Rotating Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="mb-6 h-10 flex items-center"
                        >
                            <div className="text-lg md:text-xl font-semibold">
                                <span style={{ color: 'var(--text-secondary)' }}>Specializing in </span>
                                <motion.span
                                    key={currentTextIndex}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="gradient-text inline-block"
                                >
                                    {rotatingTexts[currentTextIndex]}
                                </motion.span>
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="text-base md:text-lg mb-8 leading-relaxed"
                            style={{ color: 'var(--text-secondary)', maxWidth: '540px' }}
                        >
                            We empower businesses and governments through innovation, reliability, and
                            excellence. Transforming complex challenges into scalable digital solutions
                            that drive measurable results.
                        </motion.p>

                        {/* Stats Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="grid grid-cols-3 gap-6 mb-8"
                        >
                            <div>
                                <div className="text-3xl font-bold gradient-text mb-1">500+</div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Projects
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold gradient-text mb-1">98%</div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Satisfaction
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold gradient-text mb-1">15+</div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Industries
                                </div>
                            </div>
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <a href="#contact" className="btn btn-primary text-base px-8 py-3">
                                Get Started
                                <ArrowRight size={18} />
                            </a>
                            <a href="#portfolio" className="btn btn-secondary text-base px-8 py-3">
                                <Play size={18} />
                                View Our Work
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="hidden lg:block"
                    >
                        <div className="relative">
                            {/* Main Card */}
                            <div
                                className="glass-card p-8"
                                style={{
                                    background: 'var(--gradient-primary)',
                                    borderRadius: '1.5rem',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                            >
                                <div style={{ position: 'relative', zIndex: 2 }}>
                                    <div className="text-white mb-6">
                                        <div className="text-sm font-semibold mb-2 opacity-90">
                                            ENTERPRISE SOLUTIONS
                                        </div>
                                        <div className="text-3xl font-bold mb-4">
                                            Building Tomorrow's Technology Today
                                        </div>
                                        <div className="text-base opacity-90 leading-relaxed">
                                            Cutting-edge solutions powered by AI, cloud computing, and advanced
                                            analytics to transform your business operations.
                                        </div>
                                    </div>

                                    {/* Feature Pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {['AI-Powered', 'Scalable', 'Secure', 'Cloud-Native'].map((tag) => (
                                            <div
                                                key={tag}
                                                className="px-4 py-2 rounded-full text-sm font-semibold"
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.2)',
                                                    color: 'white',
                                                    backdropFilter: 'blur(8px)',
                                                }}
                                            >
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Decorative Elements */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '-50%',
                                        right: '-20%',
                                        width: '400px',
                                        height: '400px',
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '50%',
                                        filter: 'blur(60px)',
                                    }}
                                />
                            </div>

                            {/* Floating Stats Cards */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.7 }}
                                className="glass-card p-4 absolute -left-6 top-1/4"
                                style={{ width: '180px' }}
                            >
                                <div className="text-2xl font-bold gradient-text mb-1">99.9%</div>
                                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                    Uptime Guarantee
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.8 }}
                                className="glass-card p-4 absolute -right-6 bottom-1/4"
                                style={{ width: '180px' }}
                            >
                                <div className="text-2xl font-bold gradient-text mb-1">24/7</div>
                                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                    Expert Support
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.9 }}
                    className="text-center mt-16"
                >
                    <a href="#trust" style={{ color: 'var(--text-tertiary)', display: 'inline-block' }}>
                        <ChevronDown size={28} />
                    </a>
                </motion.div>
            </div>

            {/* Subtle Background Gradient */}
            <div
                className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]"
                style={{
                    background: 'radial-gradient(circle at top right, var(--accent-primary), transparent 70%)',
                }}
            />
        </section>
    );
};

export default HeroSection;
