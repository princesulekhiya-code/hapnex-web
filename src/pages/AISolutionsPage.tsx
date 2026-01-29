import React from 'react';
import { BrainCircuit, ShieldCheck, Gauge } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';
import Button from '../components/ui/Button';

const AISolutionsPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="AI Solutions"
        title="Guardrailed AI that is safe, observable, and accountable."
        description="From RAG to agentic systems, we deliver AI with safety envelopes, evals, and human-in-the-loop workflows."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {[
          {
            icon: BrainCircuit,
            title: 'Enterprise copilots',
            copy: 'Task-aware assistants with retrieval, grounding, and policy-based routing.',
          },
          {
            icon: ShieldCheck,
            title: 'Guardrails & Safety',
            copy: 'PII detection, hallucination protection, adversarial testing, and audit trails.',
          },
          {
            icon: Gauge,
            title: 'Evaluation & Ops',
            copy: 'Offline/online evals, drift monitoring, human review queues, and feature flags.',
          },
        ].map((item) => (
          <Reveal key={item.title} y={14}>
            <Card className="shadowed">
              <item.icon size={26} color="#3b82f6" />
              <h3 style={{ margin: '0.7rem 0 0.3rem' }}>{item.title}</h3>
              <p style={{ margin: 0 }}>{item.copy}</p>
            </Card>
          </Reveal>
        ))}
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <Button href="/contact" variant="primary">
          Schedule an AI architecture session
        </Button>
      </div>
    </div>
  </section>
);

export default AISolutionsPage;
