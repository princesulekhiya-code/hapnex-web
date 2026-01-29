import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const NewsletterBanner: React.FC = () => {
    return (
        <section className="section" style={{ paddingBottom: '0' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass-card p-12 md:p-20 relative overflow-hidden text-center"
                    style={{
                        background: 'var(--gradient-primary)',
                        border: 'none',
                        color: 'white',
                    }}
                >
                    {/* Decorative Blobs */}
                    <div
                        className="absolute -top-24 -left-24 w-64 h-64 rounded-full opacity-20 blur-3xl"
                        style={{ background: 'white' }}
                    />
                    <div
                        className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full opacity-20 blur-3xl"
                        style={{ background: 'white' }}
                    />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-white mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                            Ready to Transform Your <span style={{ opacity: 0.9 }}>Digital Future?</span>
                        </h2>
                        <p className="text-white opacity-90 text-lg mb-10 leading-relaxed">
                            Join 500+ global enterprises that trust Hapnex Innovations for their critical technology
                            infrastructure and intelligent automation.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a
                                href="#contact"
                                className="btn"
                                style={{ background: 'white', color: 'var(--accent-primary)', padding: '1rem 2.5rem' }}
                            >
                                Schedule a Consultation <ArrowRight size={20} />
                            </a>
                        </div>

                        <div className="mt-12 flex items-center justify-center gap-6 opacity-70 text-sm font-semibold tracking-widest uppercase">
                            <span>Strategy</span>
                            <span className="w-1 h-1 rounded-full bg-white" />
                            <span>Design</span>
                            <span className="w-1 h-1 rounded-full bg-white" />
                            <span>Execution</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NewsletterBanner;
