import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github } from 'lucide-react';

const ContactSection: React.FC = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        company: '',
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = React.useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Demo submission
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', company: '', message: '' });
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const contactInfo = [
        {
            icon: <Mail size={24} />,
            title: 'Email',
            value: 'contact@hapnex.com',
            link: 'mailto:contact@hapnex.com',
        },
        {
            icon: <Phone size={24} />,
            title: 'Phone',
            value: '+91 XXX XXX XXXX',
            link: 'tel:+91XXXXXXXXXX',
        },
        {
            icon: <MapPin size={24} />,
            title: 'Location',
            value: 'India',
            link: '#',
        },
    ];

    const socialLinks = [
        { icon: <Linkedin size={20} />, link: '#', label: 'LinkedIn' },
        { icon: <Twitter size={20} />, link: '#', label: 'Twitter' },
        { icon: <Github size={20} />, link: '#', label: 'GitHub' },
    ];

    return (
        <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="mb-4">
                        Let's Build Something <span className="gradient-text">Intelligent Together</span>
                    </h2>
                    <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        Ready to transform your ideas into reality? Get in touch with our team of experts.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass-card p-8"
                    >
                        <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block mb-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg transition-all"
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                    }}
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg transition-all"
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                    }}
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Company
                                </label>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg transition-all"
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                    }}
                                    placeholder="Your company"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-lg transition-all resize-none"
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                    }}
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="btn btn-primary w-full text-lg"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isSubmitted}
                            >
                                {isSubmitted ? (
                                    <>✓ Message Sent!</>
                                ) : (
                                    <>
                                        Send Message <Send size={20} />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <div className="space-y-4">
                                {contactInfo.map((item, index) => (
                                    <motion.a
                                        key={index}
                                        href={item.link}
                                        className="glass-card p-6 flex items-start gap-4 block"
                                        whileHover={{ x: 10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div
                                            className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                                            style={{
                                                background: 'var(--gradient-primary)',
                                                color: 'white',
                                            }}
                                        >
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="font-semibold mb-1">{item.title}</div>
                                            <div style={{ color: 'var(--text-secondary)' }}>{item.value}</div>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xl font-bold mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.link}
                                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                                        style={{
                                            background: 'var(--card-bg)',
                                            border: '1px solid var(--border-color)',
                                        }}
                                        whileHover={{
                                            scale: 1.1,
                                            background: 'var(--gradient-primary)',
                                            borderColor: 'transparent',
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card p-6">
                            <h4 className="text-xl font-bold mb-4">Office Hours</h4>
                            <div className="space-y-2" style={{ color: 'var(--text-secondary)' }}>
                                <div className="flex justify-between">
                                    <span>Monday - Friday</span>
                                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Saturday</span>
                                    <span className="font-semibold">10:00 AM - 4:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sunday</span>
                                    <span className="font-semibold">Closed</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
