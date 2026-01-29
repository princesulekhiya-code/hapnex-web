import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';
import Button from '../components/ui/Button';

const roles = [
  { title: 'Senior Frontend Architect', location: 'Remote / Hybrid', tags: ['React', 'Motion', 'Accessibility'] },
  { title: 'AI Platform Engineer', location: 'Remote / Hybrid', tags: ['LLMs', 'LangGraph', 'Kubernetes'] },
  { title: 'Site Reliability Engineer', location: 'Remote / Hybrid', tags: ['SRE', 'Observability', 'Chaos'] },
];

const CareersPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Careers"
        title="Join the calm, senior team."
        description="We hire craftspeople who care about reliability, accessibility, and measurable impact."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {roles.map((role) => (
          <Reveal key={role.title} y={14}>
            <Card className="shadowed">
              <h3 style={{ margin: '0 0 0.35rem' }}>{role.title}</h3>
              <p style={{ margin: '0 0 0.75rem', color: 'var(--text-3)' }}>{role.location}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {role.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: '0.9rem' }}>
                <Button variant="ghost">Apply</Button>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default CareersPage;
