import React from 'react';
import { motion } from 'framer-motion';

const ParticleBackground: React.FC = () => {
    const particles = React.useMemo(() => {
        return Array.from({ length: 50 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 1,
            duration: Math.random() * 20 + 10,
            delay: Math.random() * 5,
        }));
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 0,
            }}
        >
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    initial={{
                        x: `${particle.x}vw`,
                        y: `${particle.y}vh`,
                        opacity: 0,
                    }}
                    animate={{
                        y: [`${particle.y}vh`, `${particle.y - 20}vh`, `${particle.y}vh`],
                        opacity: [0, 0.6, 0],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: 'easeInOut',
                    }}
                    style={{
                        position: 'absolute',
                        width: particle.size,
                        height: particle.size,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(59,130,246,0.8), rgba(6,182,212,0.4))',
                        boxShadow: '0 0 10px rgba(59,130,246,0.5)',
                    }}
                />
            ))}
        </div>
    );
};

export default ParticleBackground;
