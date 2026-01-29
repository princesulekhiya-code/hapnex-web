import React from 'react';
import clsx from 'clsx';

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeading: React.FC<Props> = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={clsx('section-heading', align === 'center' && 'items-center text-center')}>
    {eyebrow && <span className="badge">{eyebrow}</span>}
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
);

export default SectionHeading;
