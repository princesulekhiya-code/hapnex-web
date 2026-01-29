import React from 'react';

const BackgroundFlow: React.FC = () => (
  <div
    aria-hidden
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: -2,
      background:
        'radial-gradient(45% 60% at 20% 20%, rgba(59,130,246,0.18), transparent 60%),' +
        'radial-gradient(35% 45% at 80% 10%, rgba(6,182,212,0.14), transparent 55%),' +
        'radial-gradient(40% 50% at 60% 70%, rgba(59,130,246,0.16), transparent 60%),' +
        'linear-gradient(145deg, #090e1a, #0b1220 45%, #0d1625)',
      filter: 'saturate(1.05)',
      pointerEvents: 'none',
      transition: 'opacity 0.5s ease',
    }}
  />
);

export default BackgroundFlow;
