import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { navLinks } from '../data/navigation';

const Header: React.FC = () => {
    const [open, setOpen] = React.useState(false);
    const location = useLocation();
    const { scrollY } = useScroll();

    // Transform scroll position to header styles
    const headerBg = useTransform(
        scrollY,
        [0, 100],
        ['rgba(9,14,26,0.6)', 'rgba(9,14,26,0.95)']
    );

    const headerShadow = useTransform(
        scrollY,
        [0, 100],
        ['0 0 0 rgba(0,0,0,0)', '0 10px 40px rgba(0,0,0,0.4)']
    );

    const borderColor = useTransform(
        scrollY,
        [0, 100],
        ['rgba(255,255,255,0.08)', 'rgba(59,130,246,0.2)']
    );

    React.useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    return (
        <motion.header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                backgroundColor: headerBg,
                borderBottom: '1.5px solid',
                borderColor: borderColor,
                boxShadow: headerShadow,
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}
        >
            <div className="container" style={{
                height: '74px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
                paddingLeft: 'clamp(1rem, 2vw, 2rem)',
                paddingRight: 'clamp(1rem, 2vw, 2rem)'
            }}>
                {/* Logo Section - Left */}
                <NavLink
                    to="/"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                        minWidth: 240,
                        flexShrink: 0,
                        paddingLeft: 'clamp(0.5rem, 2vw, 2rem)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    <img
                        src="/logo-new.png"
                        alt="Hapnex Innovations"
                        style={{
                            height: 62,
                            width: 'auto',
                            objectFit: 'contain',
                        }}
                    />
                </NavLink>

                {/* Desktop Navigation - Center */}
                <nav className="desktop-nav" style={{
                    display: 'none',
                    gap: '0.4rem',
                    background: 'rgba(255,255,255,0.01)',
                    padding: '0.2rem 0.3rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    whiteSpace: 'nowrap',
                    flexWrap: 'nowrap',
                    margin: '0 auto',
                }}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            style={({ isActive }: { isActive: boolean }) => ({
                                padding: '0.55rem 0.9rem',
                                borderRadius: '8px',
                                background: isActive
                                    ? 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1))'
                                    : 'transparent',
                                color: isActive ? '#fff' : 'var(--text-2)',
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.95rem',
                                textDecoration: 'none',
                                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                                border: isActive ? '1.5px solid rgba(59,130,246,0.25)' : '1.5px solid transparent',
                                letterSpacing: '-0.01em',
                                whiteSpace: 'nowrap',
                                display: 'inline-block',
                            })}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Action Buttons - Right */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', justifySelf: 'end' }}>
                    {/* CTA Button */}
                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <NavLink
                            to="/contact"
                            className="btn btn-primary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.55rem',
                                padding: '0.6rem 1.1rem',
                                fontSize: '0.95rem',
                                fontWeight: 700,
                                borderRadius: '10px',
                                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.25)',
                                textDecoration: 'none',
                                color: '#fff',
                                letterSpacing: '0.3px',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            <PhoneCall size={18} strokeWidth={2.5} />
                            <span style={{ textTransform: 'uppercase' }}>Talk To Us</span>
                        </NavLink>
                    </motion.div>

                    {/* Mobile Menu Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mobile-nav-toggle"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Toggle navigation"
                        style={{
                            display: 'grid',
                            placeItems: 'center',
                            padding: '0.6rem',
                            background: open ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.05)',
                            border: `1px solid ${open ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.1)'}`,
                            borderRadius: '10px',
                            color: 'var(--text-1)',
                            cursor: 'pointer',
                        }}
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </motion.button>
                </div>
            </div>

            {/* Mobile Menu */}
            {
                open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            borderTop: '1px solid rgba(255,255,255,0.08)',
                            background: 'rgba(9,14,26,0.95)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        <div className="container" style={{
                            padding: '1.25rem',
                            display: 'grid',
                            gap: '0.5rem'
                        }}>
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.to}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <NavLink
                                        to={link.to}
                                        style={{
                                            display: 'block',
                                            padding: '0.85rem 1rem',
                                            borderRadius: '10px',
                                            background: location.pathname === link.to
                                                ? 'rgba(59,130,246,0.15)'
                                                : 'transparent',
                                            color: location.pathname === link.to ? '#fff' : 'var(--text-2)',
                                            fontWeight: location.pathname === link.to ? 600 : 500,
                                            textDecoration: 'none',
                                            border: `1px solid ${location.pathname === link.to ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.08)'}`,
                                            transition: 'all 0.3s ease',
                                        }}
                                    >
                                        {link.label}
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )
            }
        </motion.header >
    );
};

export default Header;
