import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress: React.FC = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #3b82f6, #06b6d4, #3b82f6)',
                transformOrigin: '0%',
                scaleX,
                zIndex: 100,
                boxShadow: '0 0 10px rgba(59,130,246,0.5)',
            }}
        />
    );
};

export default ScrollProgress;
