import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/motion/Reveal';

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = services.find((s) => s.slug === slug);

  React.useEffect(() => {
    if (!service) navigate('/services');
  }, [service, navigate]);

  if (!service) return null;

  return (
    <section className="section">
      <div className="container">
        <Button variant="ghost" onClick={() => navigate(-1)} icon={<ArrowLeft size={16} />}>
          Back
        </Button>
        <SectionHeading
          eyebrow={service.category}
          title={service.title}
          description={service.description}
        />
        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
          <Card className="shadowed">
            <h3 style={{ marginTop: 0 }}>What you get</h3>
            <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1rem' }}>
              {service.features.map((f) => (
                <Reveal key={f} y={12}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="#3b82f6" />
                    <span>{f}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Card>
          <Card className="shadowed">
            <h4 style={{ marginTop: 0 }}>Metrics & Stack</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '0.75rem 0' }}>
              {service.metrics.map((m) => (
                <span key={m.label} className="pill">
                  {m.label}: {m.value}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {service.stack.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailPage;
