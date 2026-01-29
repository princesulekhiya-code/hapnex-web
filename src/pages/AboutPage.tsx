import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';

const AboutPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="About Hapnex"
        title="Intelligent engineering with calm confidence."
        description="We are a collective of senior architects, designers, and SREs building AI-first systems that enterprises can trust."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {[
          {
            title: 'Principles',
            copy: 'Security-first, accessibility-first, and measurement-first. Every build is observable, auditable, and resilient.',
          },
          {
            title: 'Operating Model',
            copy: 'Small, senior teams with direct access. Weekly outcomes, feature flags, and progressive delivery.',
          },
          {
            title: 'Global Reach',
            copy: 'Distributed delivery centers with 24/7 coverage and sector experts across regulated industries.',
          },
        ].map((item) => (
          <Reveal key={item.title} y={16}>
            <Card className="shadowed">
              <div className="pill" style={{ marginBottom: '0.65rem' }}>{item.title}</div>
              <p style={{ margin: 0 }}>{item.copy}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AboutPage;
