export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string[];
  results: { label: string; value: string }[];
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'global-logistics-ai-control-tower',
    title: 'Global Logistics AI Control Tower',
    industry: 'Supply Chain',
    summary: 'LLM-assisted control tower reduced exceptions and accelerated routing decisions.',
    challenge: 'Disconnected data and manual exception handling caused delays across 14 regions.',
    solution: [
      'Unified data fabric with real-time ingestion and schema contracts',
      'Agentic co-pilot for planners with guardrailed RAG over shipment data',
      'Predictive ETA models and automated playbooks for exceptions',
    ],
    results: [
      { label: 'Exception time', value: '-37%' },
      { label: 'On-time delivery', value: '+9.4%' },
      { label: 'Planner efficiency', value: '+32%' },
    ],
    tags: ['AI Automation', 'RAG', 'Supply Chain', 'Observability'],
  },
  {
    slug: 'fintech-cloud-hardening',
    title: 'Fintech Cloud Hardening',
    industry: 'Financial Services',
    summary: 'Zero-trust reference architecture with continuous compliance.',
    challenge: 'Rapid growth created drift and audit gaps across multi-account AWS.',
    solution: [
      'Landing zones with policy-as-code and automated guardrails',
      'Service mesh + mTLS across services, secrets vault hardening',
      'Automated evidence collection and reporting for SOC2/ISO',
    ],
    results: [
      { label: 'Drift incidents', value: '-82%' },
      { label: 'MTTR', value: '<30m' },
      { label: 'Audit prep time', value: '-60%' },
    ],
    tags: ['Cloud', 'Security', 'Compliance'],
  },
  {
    slug: 'retail-personalization-engine',
    title: 'Retail Personalization Engine',
    industry: 'Retail',
    summary: 'Edge-personalized recommendations lifted revenue per visitor.',
    challenge: 'Legacy batch recommendations failed to adapt to fast-changing inventory.',
    solution: [
      'Event streaming into feature store with real-time models',
      'Edge inference with geolocation-aware rules and A/B harness',
      'Unified observability with feature drift alerts',
    ],
    results: [
      { label: 'Revenue/visitor', value: '+18%' },
      { label: 'Latency', value: '<80ms' },
      { label: 'Stockouts impact', value: '-22%' },
    ],
    tags: ['Edge AI', 'Data', 'Retail'],
  },
];
