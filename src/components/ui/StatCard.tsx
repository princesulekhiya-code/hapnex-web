import React from 'react';
import Card from './Card';

interface StatCardProps {
  label: string;
  value: string;
  description?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, description }) => (
  <Card className="shadowed">
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
      <span style={{ color: 'var(--text-3)', fontSize: '0.95rem' }}>{label}</span>
      <span style={{ fontSize: '2rem', fontWeight: 700 }} className="gradient-text">
        {value}
      </span>
      {description && <p style={{ fontSize: '0.95rem', margin: 0 }}>{description}</p>}
    </div>
  </Card>
);

export default StatCard;
