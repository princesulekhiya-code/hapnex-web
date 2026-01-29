import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CyberGlowBackground: React.FC = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: -1,
            pointerEvents: 'none',
            overflow: 'hidden',
            background: 'var(--bg-1)'
        }}>
            {/* Dynamic Grid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.05) 1.5px, transparent 1.5px), 
                                 linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1.5px, transparent 1.5px)`,
                backgroundSize: '80px 80px',
                transform: 'perspective(1000px) rotateX(60deg) translateY(-20%)',
                transformOrigin: 'top',
                maskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
                opacity: 0.4
            }} />

            {/* Floating Orbs */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 15 + i * 5,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        width: '40vw',
                        height: '40vw',
                        background: i % 2 === 0
                            ? 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)'
                            : 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)',
                        left: `${i * 30}%`,
                        top: `${i * 20}%`,
                        filter: 'blur(80px)',
                    }}
                />
            ))}

            {/* Mouse Spotlight */}
            <motion.div
                style={{
                    position: 'absolute',
                    width: '600px',
                    height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%)',
                    left: cursorX,
                    top: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                    filter: 'blur(40px)',
                }}
            />

            {/* Scanning Line Animation */}
            <motion.div
                animate={{
                    top: ['-10%', '110%']
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                }}
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.2), transparent)',
                    boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)',
                    zIndex: 1
                }}
            />
        </div>
    );
};

export default CyberGlowBackground;
