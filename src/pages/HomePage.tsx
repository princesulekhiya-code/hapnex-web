import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Zap, Layers, Play } from 'lucide-react';
import Reveal from '../components/motion/Reveal';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import StatCard from '../components/ui/StatCard';
import Pill from '../components/ui/Pill';
import { caseStudies } from '../data/caseStudies';
import { processSteps } from '../data/process';
import MagneticButton from '../components/ui/MagneticButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ServicesSection from '../components/sections/ServicesSection';
import TrustMarquee from '../components/sections/TrustMarquee';

import { useNavigate } from 'react-router-dom';

const rotating = ['AI Automation', 'Web & App', 'Cloud', 'Cyber Security', 'Digital Transformation'];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = React.useState<string>('all');
  const filteredCases = activeFilter === 'all' ? caseStudies : caseStudies.filter((c) => c.tags.includes(activeFilter));

  return (
    <>
      {/* Hero */}
      <section className="section" style={{ minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', alignItems: 'center' }}>
            <div>
              <Reveal delay={0.05}>
                <div className="badge">
                  <Sparkles size={16} />
                  Enterprise AI Engineering
                </div>
              </Reveal>
              <Reveal delay={0.1} as="h1" y={18} className="floating" style={{
                margin: '1.2rem 0 0.75rem',
                position: 'relative'
              }}>
                Where Ideas Become <span className="gradient-text" style={{
                  filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.3))'
                }}>Intelligent Solutions</span>
                {/* Subtle Glow Behind Heading */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '120%',
                  height: '120%',
                  background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
                  zIndex: -1,
                  pointerEvents: 'none'
                }} />
              </Reveal>
              <Reveal delay={0.2} y={12}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', position: 'relative' }}>
                  {rotating.map((text) => (
                    <motion.span
                      key={text}
                      className="pill group"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        cursor: 'default'
                      }}
                      whileHover={{ scale: 1.05, borderColor: 'rgba(59, 130, 246, 0.5)' }}
                    >
                      {text}
                    </motion.span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.25} y={10}>
                <p style={{ maxWidth: 620, color: 'var(--text-2)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                  Hapnex builds calm, enterprise-grade digital experiences—blending AI, cloud, and secure engineering to
                  deliver measurable outcomes with confidence.
                </p>
              </Reveal>

              <Reveal delay={0.3} y={10}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                  <MagneticButton>
                    <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                      Get a Quote
                    </Button>
                  </MagneticButton>
                  <MagneticButton>
                    <Button href="/portfolio" variant="ghost" size="lg" icon={<Play size={18} />}>
                      View Case Studies
                    </Button>
                  </MagneticButton>
                </div>
              </Reveal>
              <Reveal delay={0.35} y={12}>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', padding: '1.5rem', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', width: 'fit-content' }}>
                  <div>
                    <div className="gradient-text" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
                      <AnimatedCounter value={500} suffix="+" />
                    </div>
                    <div style={{ color: 'var(--text-3)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects shipped</div>
                  </div>
                  <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', alignSelf: 'stretch' }} />
                  <div>
                    <div className="gradient-text" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
                      <AnimatedCounter value={98} suffix="%" />
                    </div>
                    <div style={{ color: 'var(--text-3)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>CSAT</div>
                  </div>
                  <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', alignSelf: 'stretch' }} />
                  <div>
                    <div className="gradient-text" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
                      <AnimatedCounter value={15} suffix="+" />
                    </div>
                    <div style={{ color: 'var(--text-3)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Industries</div>
                  </div>
                </div>
              </Reveal>
            </div >

            <Reveal delay={0.15} y={6}>
              <Card className="shadowed" >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="pill" style={{ background: 'rgba(59,130,246,0.14)', color: '#fff' }}>
                      AI Control Tower
                    </div>
                    <div className="pill">Secure</div>
                  </div>
                  <h3 style={{ margin: 0 }}>Intelligent operations cockpit</h3>
                  <p style={{ margin: 0 }}>
                    Real-time orchestration, AI copilots, and automated playbooks with audit-ready guardrails.
                  </p>
                  <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem' }}>
                    {[
                      { label: 'Uptime', value: '99.99%' },
                      { label: 'Latency', value: '<80ms' },
                      { label: 'Regions', value: '14' },
                    ].map((item) => (
                      <Card key={item.label} className="shadowed" >
                        <div style={{ color: 'var(--text-3)', fontSize: '0.9rem' }}>{item.label}</div>
                        <div className="gradient-text" style={{ fontWeight: 800, fontSize: '1.3rem' }}>
                          {item.value}
                        </div>
                      </Card>
                    ))}
                  </div>
                  <div className="divider" />
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['Guardrailed LLMs', 'RAG', 'Observability', 'Edge-ready'].map((pill) => (
                      <span key={pill} className="pill">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          </div >
        </div >
      </section >

      {/* Trust */}
      < section className="section" >
        <div className="container">
          <SectionHeading
            eyebrow="Trust & Authority"
            title="Calm, measurable outcomes over noise."
            description="AI-first engineering with zero-trust security, performance budgets, and progressive delivery baked in."
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <StatCard label="Availability" value="99.99%" description="Geo-resilient, chaos-tested." />
            <StatCard label="Performance" value="<2.5s" description="TTI targets with budgets." />
            <StatCard label="Security" value="Zero Trust" description="Identity-first, audited." />
            <StatCard label="Delivery" value="Weekly" description="Feature-flagged releases." />
          </div>
        </div>
      </section >

      <TrustMarquee />

      {/* Services Section */}
      <ServicesSection />

      {/* Why Hapnex */}
      < section className="section" >
        <div className="container">
          <SectionHeading
            eyebrow="Why Hapnex"
            title="Trust, security, and scale at the core."
            description="We design with zero-trust, observe everything, and ship with progressive delivery and SLOs."
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {[
              { icon: Shield, title: 'Secure by Design', copy: 'Identity-first, guardrails, audits, and red teaming baked in.' },
              { icon: Zap, title: 'Performance Obsessed', copy: 'Perf budgets, RUM, and capacity planning to keep things fast.' },
              { icon: Layers, title: 'Scalable Systems', copy: 'Cloud-native, event-driven, and modular architectures.' },
            ].map((item) => (
              <Card key={item.title} className="shadowed" >
                <item.icon size={26} color="#3b82f6" />
                <h3 style={{ margin: '0.6rem 0 0.3rem' }}>{item.title}</h3>
                <p style={{ margin: 0 }}>{item.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section >

      {/* Process */}
      < section className="section" >
        <div className="container">
          <SectionHeading
            eyebrow="Process"
            title="A calm, predictable delivery rhythm."
            description="From discovery to support, every phase is transparent, instrumented, and measurable."
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {processSteps.map((step, idx) => (
              <Reveal key={step.title} y={18}>
                <Card className="shadowed" >
                  <div className="pill" style={{ width: 'fit-content', marginBottom: '0.75rem' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ margin: '0 0 0.35rem' }}>{step.title}</h3>
                  <p style={{ margin: 0 }}>{step.detail}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section >

      {/* Case Studies */}
      < section className="section" >
        <div className="container">
          <SectionHeading
            eyebrow="Case Studies"
            title="Proof over promises."
            description="Real engagements with measurable impact, across regulated and high-scale environments."
          />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            {['all', 'AI Automation', 'Cloud', 'Security', 'Data', 'Edge AI'].map((tag) => (
              <Pill key={tag} active={activeFilter === tag} onClick={() => setActiveFilter(tag)}>
                {tag}
              </Pill>
            ))}
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {filteredCases.map((cs) => (
              <Reveal key={cs.slug} y={18}>
                <Card className="shadowed" onClick={() => navigate(`/case-study/${cs.slug}`)}>
                  <div className="pill" style={{ marginBottom: '0.75rem' }}>{cs.industry}</div>
                  <h3 style={{ margin: '0 0 0.45rem' }}>{cs.title}</h3>
                  <p style={{ margin: '0 0 0.9rem' }}>{cs.summary}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {cs.results.map((r) => (
                      <span key={r.label} className="pill">
                        {r.label}: {r.value}
                      </span>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section >

      {/* Vision / Mission / Ambition */}
      < section className="section" >
        <div className="container">
          <SectionHeading
            eyebrow="Vision, Mission, Ambition"
            title="Guided by clarity, executed with rigor."
            description="We exist to help enterprises move with confidence—combining intelligence, craft, and operational excellence."
          />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {[
              { label: 'Vision', copy: 'A world where every system is intelligent, secure, and calm by default.' },
              { label: 'Mission', copy: 'Engineer AI-first products that are accountable, observable, and resilient.' },
              { label: 'Ambition', copy: 'Be the partner of record for enterprises where reliability and intelligence matter most.' },
            ].map((item) => (
              <Card key={item.label} className="shadowed" >
                <div className="pill" style={{ marginBottom: '0.75rem' }}>{item.label}</div>
                <p style={{ margin: 0 }}>{item.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section >

      {/* CTA */}
      < section className="section" style={{ paddingBottom: '4rem' }}>
        <div className="container">
          <div
            className="glass-card shadowed"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="badge">Ready when you are</div>
              <h2 style={{ margin: '0.8rem 0 0.4rem' }}>Let’s build the next intelligent system together.</h2>
              <p style={{ margin: 0 }}>Calm confidence, measurable results, enterprise-grade delivery.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button href="/contact" variant="primary" icon={<ArrowRight size={18} />}>
                Start a project
              </Button>
              <Button href="/services" variant="ghost">
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </section >
    </>
  );
};

export default HomePage;
