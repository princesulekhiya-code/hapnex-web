import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cs = caseStudies.find((c) => c.slug === slug);

  React.useEffect(() => {
    if (!cs) navigate('/portfolio');
  }, [cs, navigate]);

  if (!cs) return null;

  return (
    <section className="section">
      <div className="container">
        <Button variant="ghost" onClick={() => navigate(-1)} icon={<ArrowLeft size={16} />}>
          Back
        </Button>
        <SectionHeading eyebrow={cs.industry} title={cs.title} description={cs.summary} />
        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
          <Card className="shadowed">
            <h3 style={{ marginTop: 0 }}>Challenge</h3>
            <p>{cs.challenge}</p>
            <div className="divider" />
            <h3>Solution</h3>
            <ul style={{ color: 'var(--text-2)', display: 'grid', gap: '0.5rem', paddingLeft: '1.2rem' }}>
              {cs.solution.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Card>
          <Card className="shadowed">
            <h4 style={{ marginTop: 0 }}>Impact</h4>
            <div style={{ display: 'grid', gap: '0.5rem', margin: '0.75rem 0' }}>
              {cs.results.map((r) => (
                <span key={r.label} className="pill">
                  {r.label}: {r.value}
                </span>
              ))}
            </div>
            <h4>Tags</h4>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {cs.tags.map((t) => (
                <span key={t} className="pill">
                  {t}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyPage;
