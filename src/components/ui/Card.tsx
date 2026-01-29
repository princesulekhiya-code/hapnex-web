import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className, onClick, style }) => (
  <div
    className={clsx('glass-card', className)}
    style={{ padding: '1.5rem', ...style }}
    onClick={onClick}
  >
    {children}
  </div>
);

export default Card;
