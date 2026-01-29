import React from 'react';
import clsx from 'clsx';

interface PillProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ children, active, onClick }) => (
  <button
    className={clsx('pill', active && 'pill-active')}
    onClick={onClick}
    style={{
      background: active ? 'rgba(59, 130, 246, 0.12)' : undefined,
      color: active ? '#fff' : undefined,
      borderColor: active ? 'rgba(59, 130, 246, 0.4)' : undefined,
    }}
  >
    {children}
  </button>
);

export default Pill;
