import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQSection: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: 'Which industries does Hapnex Innovations specialize in?',
            answer: 'We specialize in Government (E-Governance), Fintech, Healthcare, Manufacturing, Retail, and Energy sectors. Our teams combine domain expertise with technical proficiency to deliver tailored solutions for each industry.',
        },
        {
            question: 'What is your typical project delivery timeline?',
            answer: 'While timelines vary based on project complexity, our average delivery time is around 30 days for Phase 1. We follow an agile methodology to ensure incremental value and regular updates.',
        },
        {
            question: 'Do you offer post-deployment support and maintenance?',
            answer: 'Yes, we provide 24/7 global support and continuous maintenance services. Our dedicated support team ensures your systems are updated, secure, and performing optimally at all times.',
        },
        {
            question: 'How do you ensure the security of enterprise data?',
            answer: 'Security is at the core of our development process. We implement end-to-end encryption, multi-factor authentication, regular security audits, and comply with global standards like GDPR and ISO 27001.',
        },
        {
            question: 'Can you integrate with our existing legacy systems?',
            answer: 'Absolutely. We have extensive experience in modernizing legacy systems and creating secure middleware/APIs to bridge old infrastructures with modern, cloud-native applications.',
        },
    ];

    return (
        <section id="faq" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div className="grid lg:grid-cols-3 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="mb-6">
                            Frequently Asked <span className="gradient-text">Questions</span>
                        </h2>
                        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                            Find answers to the most common questions about our services, processes, and expertise.
                            Still have questions? Feel free to contact us.
                        </p>
                    </motion.div>

                    <div className="lg:col-span-2 space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="glass-card overflow-hidden"
                                style={{ cursor: 'pointer', border: `1px solid ${activeIndex === index ? 'var(--accent-primary)' : 'var(--border-color)'}` }}
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                            >
                                <div className="p-6 flex items-center justify-between">
                                    <h3 className="text-lg font-bold" style={{ color: activeIndex === index ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                                        {faq.question}
                                    </h3>
                                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 pb-6 pt-2 text-base" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
