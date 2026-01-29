import React from 'react';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => (
  <section className="section">
    <div className="container" style={{ textAlign: 'center' }}>
      <div className="badge">404</div>
      <h2>Page not found</h2>
      <p>The page you’re looking for doesn’t exist. Let’s get you back on track.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
        <Button href="/" variant="primary">Home</Button>
        <Button href="/contact" variant="ghost">Contact us</Button>
      </div>
    </div>
  </section>
);

export default NotFoundPage;
