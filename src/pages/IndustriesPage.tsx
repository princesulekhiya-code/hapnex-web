import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';
import { industries } from '../data/industries';

const IndustriesPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Industries"
        title="Built for regulated and high-scale environments."
        description="We bring domain knowledge, compliance accelerators, and reference architectures for each industry."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {industries.map((industry) => (
          <Reveal key={industry.name} y={14}>
            <Card className="shadowed">
              <h3 style={{ margin: '0 0 0.35rem' }}>{industry.name}</h3>
              <p style={{ margin: '0 0 0.65rem' }}>{industry.blurb}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {industry.metrics.map((m) => (
                  <span key={m} className="pill">
                    {m}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesPage;
