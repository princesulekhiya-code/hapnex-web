import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';
import Button from '../components/ui/Button';
import { caseStudies } from '../data/caseStudies';

const PortfolioPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Portfolio"
        title="Selected work."
        description="A sample of engagements across AI, cloud, security, and digital product engineering."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {caseStudies.map((cs) => (
          <Reveal key={cs.slug} y={14}>
            <Card className="shadowed">
              <div className="pill" style={{ marginBottom: '0.7rem' }}>{cs.industry}</div>
              <h3 style={{ margin: '0 0 0.35rem' }}>{cs.title}</h3>
              <p style={{ margin: '0 0 0.8rem' }}>{cs.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {cs.results.map((r) => (
                  <span key={r.label} className="pill">
                    {r.label}: {r.value}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: '0.9rem' }}>
                <Button href={`/case-study/${cs.slug}`} variant="ghost">
                  View case
                </Button>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default PortfolioPage;
