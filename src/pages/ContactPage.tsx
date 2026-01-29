import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const ContactPage: React.FC = () => (
  <section className="section" style={{ position: 'relative' }}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: '6% 0 auto 0',
        height: '220px',
        background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.12))',
        filter: 'blur(40px)',
        opacity: 0.7,
      }}
    />
    <div className="container" style={{ position: 'relative' }}>
      <SectionHeading
        eyebrow="Contact"
        title="Let’s talk about your roadmap."
        description="Tell us your outcomes, constraints, and timelines. Expect a response within one business day."
      />
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <Card className="shadowed">
          <form className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'Full name', type: 'text', required: true },
              { label: 'Work email', type: 'email', required: true },
              { label: 'Company', type: 'text', required: false },
            ].map((field) => (
              <div key={field.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ color: 'var(--text-3)', fontSize: '0.95rem' }}>{field.label}</label>
                <input
                  required={field.required}
                  type={field.type}
                  style={{
                    padding: '1rem 1.1rem',
                    borderRadius: 14,
                    border: '1px solid var(--border)',
                    background: 'rgba(255,255,255,0.03)',
                    color: 'var(--text-1)',
                  }}
                />
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ color: 'var(--text-3)', fontSize: '0.95rem' }}>Project type</label>
              <select
                style={{
                  padding: '1rem 1.1rem',
                  borderRadius: 14,
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.03)',
                  color: 'var(--text-1)',
                }}
              >
                <option>AI Automation</option>
                <option>Web & App</option>
                <option>Cloud Modernization</option>
                <option>Security</option>
                <option>Data</option>
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ color: 'var(--text-3)', fontSize: '0.95rem' }}>What do you want to achieve?</label>
              <textarea
                rows={4}
                style={{
                  padding: '1rem 1.1rem',
                  borderRadius: 14,
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.03)',
                  color: 'var(--text-1)',
                  resize: 'vertical',
                }}
              />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-start' }}>
              <Button type="submit" variant="primary">
                Send message
              </Button>
            </div>
          </form>
        </Card>
        <div className="grid" style={{ gap: '1rem' }}>
          <Card className="shadowed">
            <div className="pill" style={{ marginBottom: '0.6rem' }}>Contact</div>
            <p style={{ margin: 0 }}>Email: contact@hapnex.com</p>
            <p style={{ margin: 0 }}>Phone: +91 98765 43210</p>
            <p style={{ margin: '0.5rem 0 0' }}>Office: Bengaluru & Remote-first</p>
          </Card>
          <Card className="shadowed" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.12))' }}>
            <div className="pill" style={{ marginBottom: '0.6rem' }}>Engagement model</div>
            <p style={{ margin: 0 }}>Discovery sprints, fixed-scope delivery, and managed runway for long-term operations.</p>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

export default ContactPage;
