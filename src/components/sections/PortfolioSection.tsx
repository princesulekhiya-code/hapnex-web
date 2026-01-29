import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface PortfolioItem {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
    results: {
        metric: string;
        value: string;
    }[];
}

const PortfolioSection: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const categories = ['All', 'AI/ML', 'Web Apps', 'Mobile Apps', 'Cloud', 'Enterprise'];

    const portfolioItems: PortfolioItem[] = [
        {
            id: 1,
            title: 'E-Governance Platform',
            category: 'Web Apps',
            description: 'Complete digital transformation for municipal services with citizen portal, admin dashboard, and workflow automation.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
            tags: ['Angular', 'Spring Boot', 'PostgreSQL', 'Kafka'],
            results: [
                { metric: 'User Adoption', value: '85%' },
                { metric: 'Processing Time', value: '-60%' },
                { metric: 'Citizen Satisfaction', value: '4.7/5' },
            ],
        },
        {
            id: 2,
            title: 'AI-Powered Analytics Dashboard',
            category: 'AI/ML',
            description: 'Real-time business intelligence platform with predictive analytics and automated insights generation.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
            tags: ['Python', 'TensorFlow', 'React', 'AWS'],
            results: [
                { metric: 'Prediction Accuracy', value: '94%' },
                { metric: 'Cost Savings', value: '$2.5M' },
                { metric: 'Decision Speed', value: '10x' },
            ],
        },
        {
            id: 3,
            title: 'Healthcare Mobile App',
            category: 'Mobile Apps',
            description: 'Patient management system with telemedicine, appointment scheduling, and health records.',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
            tags: ['React Native', 'Node.js', 'MongoDB', 'WebRTC'],
            results: [
                { metric: 'Active Users', value: '50K+' },
                { metric: 'Consultations', value: '200K+' },
                { metric: 'App Rating', value: '4.8/5' },
            ],
        },
        {
            id: 4,
            title: 'Cloud Migration & Optimization',
            category: 'Cloud',
            description: 'Complete infrastructure migration to AWS with microservices architecture and DevOps automation.',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
            tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
            results: [
                { metric: 'Cost Reduction', value: '45%' },
                { metric: 'Uptime', value: '99.9%' },
                { metric: 'Deployment Speed', value: '8x' },
            ],
        },
        {
            id: 5,
            title: 'Enterprise Resource Planning',
            category: 'Enterprise',
            description: 'Integrated ERP solution for manufacturing with inventory, production, and supply chain management.',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
            tags: ['Java', 'Oracle', 'SAP Integration', 'BI'],
            results: [
                { metric: 'Efficiency Gain', value: '35%' },
                { metric: 'ROI', value: '250%' },
                { metric: 'User Training', value: '2 weeks' },
            ],
        },
        {
            id: 6,
            title: 'Smart IoT Platform',
            category: 'AI/ML',
            description: 'IoT platform for smart city infrastructure with real-time monitoring and predictive maintenance.',
            image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&h=600&fit=crop',
            tags: ['IoT', 'Python', 'MQTT', 'Time Series DB'],
            results: [
                { metric: 'Devices Connected', value: '10K+' },
                { metric: 'Downtime Reduction', value: '70%' },
                { metric: 'Energy Savings', value: '30%' },
            ],
        },
    ];

    const filteredItems = activeFilter === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeFilter);

    return (
        <section id="portfolio" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        Our <span className="gradient-text">Portfolio</span>
                    </h2>
                    <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        Real-world success stories showcasing our expertise in delivering transformative
                        technology solutions across diverse industries.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className="px-6 py-2 rounded-full font-medium transition-all"
                            style={{
                                background: activeFilter === category ? 'var(--gradient-primary)' : 'var(--card-bg)',
                                color: activeFilter === category ? 'white' : 'var(--text-secondary)',
                                border: `1px solid ${activeFilter === category ? 'transparent' : 'var(--border-color)'}`,
                            }}

                        >
                            {category}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Portfolio Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="glass-card overflow-hidden group"
                        >
                            {/* Image */}
                            <div className="relative h-48 overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `linear-gradient(to bottom, transparent, var(--bg-primary)), url(${item.image})`,
                                    }}
                                />
                                <div className="absolute top-4 right-4">
                                    <span
                                        className="px-3 py-1 rounded-full text-xs font-semibold"
                                        style={{
                                            background: 'var(--gradient-primary)',
                                            color: 'white',
                                        }}
                                    >
                                        {item.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    {item.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {item.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-1 rounded text-xs"
                                            style={{
                                                background: 'var(--card-bg)',
                                                color: 'var(--text-tertiary)',
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Results */}
                                <div className="space-y-2 mb-4">
                                    {item.results.map((result, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span style={{ color: 'var(--text-tertiary)' }}>{result.metric}</span>
                                            <span className="font-semibold gradient-text">{result.value}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <motion.a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-sm font-semibold"
                                    style={{ color: 'var(--accent-primary)' }}
                                >
                                    View Case Study <ExternalLink size={16} />
                                </motion.a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;
