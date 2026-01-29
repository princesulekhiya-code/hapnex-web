import React from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  y?: number;
  style?: React.CSSProperties;
}

const Reveal: React.FC<RevealProps> = ({ children, delay = 0, as = 'div', className, y = 16, style }) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const Component = motion[as as keyof typeof motion] as any;

  return (
    <Component
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </Component>
  );
};

export const Stagger: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-10% 0px' }}
    variants={{
      hidden: {},
      show: { transition: { staggerChildren: 0.08, delayChildren: delay ?? 0 } },
    }}
  >
    <AnimatePresence>{children}</AnimatePresence>
  </motion.div>
);

export default Reveal;
