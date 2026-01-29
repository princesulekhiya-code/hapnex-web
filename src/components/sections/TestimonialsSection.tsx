import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
    id: number;
    name: string;
    role: string;
    company: string;
    content: string;
    image: string;
}

const TestimonialsSection: React.FC = () => {
    const testimonials: Testimonial[] = [
        {
            id: 1,
            name: 'Rajesh Kumar',
            role: 'CTO',
            company: 'Global Fintech Solutions',
            content: 'Hapnex Innovations transformed our legacy systems into a modern, cloud-native architecture. Their expertise in AI and security is unmatched. Truly a strategic partner for our digital journey.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        },
        {
            id: 2,
            name: 'Sarah Chen',
            role: 'Head of Innovation',
            company: 'Apex Healthcare Group',
            content: 'The AI-powered patient management system developed by Hapnex has improved our operational efficiency by 40%. Their attention to detail and professional approach is exceptional.',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        },
        {
            id: 3,
            name: 'Dr. Vivek Sharma',
            role: 'Director',
            company: 'Smart City Initiative',
            content: 'Building a citizen portal for our smart city project was a complex task. Hapnex delivered a scalable, secure, and user-friendly platform that has been widely adopted by our community.',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        },
    ];

    return (
        <section id="testimonials" className="section" style={{ background: 'var(--bg-primary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        Voice of Our <span className="gradient-text">Success Partners</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        We don't just deliver projects; we build long-term relationships. See what our
                        enterprise partners have to say about working with Hapnex.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-10 relative flex flex-col"
                        >
                            <Quote
                                size={40}
                                style={{ color: 'var(--accent-primary)', opacity: 0.2, position: 'absolute', top: '24px', left: '24px' }}
                            />

                            <div className="flex gap-1 mb-6 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--accent-primary)" color="var(--accent-primary)" />
                                ))}
                            </div>

                            <p className="text-lg mb-8 italic flex-grow" style={{ color: 'var(--text-primary)', lineHeight: 1.8 }}>
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover border-2"
                                    style={{ borderColor: 'var(--accent-primary)' }}
                                />
                                <div>
                                    <div className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                                        {testimonial.name}
                                    </div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        {testimonial.role}, {testimonial.company}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
