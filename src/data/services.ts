export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  metrics: { label: string; value: string }[];
  features: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    category: 'AI & ML',
    summary: 'Orchestrate intelligence across workflows with LLMs, agents, and robust guardrails.',
    description:
      'Design, fine-tune, and deploy AI assistants that automate knowledge work with enterprise-grade safety, observability, and human-in-the-loop controls.',
    metrics: [
      { label: 'Cycle time', value: '-42%' },
      { label: 'Accuracy', value: '+18%' },
      { label: 'Coverage', value: '99.9%' },
    ],
    features: [
      'Retrieval-augmented generation with secure data planes',
      'Agentic orchestration with policy-based routing',
      'Hallucination and PII guardrails with audits',
      'Evaluation harness and red-teaming workflows',
    ],
    stack: ['OpenAI / Azure', 'LangGraph', 'Vector DBs', 'Typescript', 'Kubernetes'],
  },
  {
    slug: 'digital-products',
    title: 'Web & App Engineering',
    category: 'Software',
    summary: 'Responsive, resilient digital products with performance budgets baked in.',
    description:
      'From design systems to production SRE, we build products that stay fast under load and evolve safely.',
    metrics: [
      { label: 'TTI target', value: '< 2.5s' },
      { label: 'Crash-free', value: '99.95%' },
      { label: 'Releases', value: 'Weekly' },
    ],
    features: [
      'Design system + accessibility-first UI',
      'Edge-rendered + CDN optimized delivery',
      'Observability (logs, traces, RUM) by default',
      'Security reviews and threat modeling baked in',
    ],
    stack: ['React / Next', 'Vite', 'Node', 'Edge runtimes', 'Cypress', 'Playwright'],
  },
  {
    slug: 'cloud-modernization',
    title: 'Cloud Modernization',
    category: 'Cloud',
    summary: 'Re-architect workloads for reliability, cost control, and speed to market.',
    description:
      'Blueprint, land, and operate modern cloud platforms with golden paths, paved roads, and automated governance.',
    metrics: [
      { label: 'Uptime', value: '99.99%' },
      { label: 'Cost savings', value: '18-32%' },
      { label: 'Deployments', value: 'On-demand' },
    ],
    features: [
      'Landing zones and secure baselines',
      'GitOps pipelines and progressive delivery',
      'Policy-as-code and drift detection',
      'FinOps dashboards and guardrails',
    ],
    stack: ['AWS / Azure / GCP', 'Kubernetes', 'Terraform', 'Argo / Flux', 'OPA'],
  },
  {
    slug: 'cyber-resilience',
    title: 'Cyber Security',
    category: 'Security',
    summary: 'Security architecture with zero-trust fundamentals and real-time detection.',
    description:
      'Protect identities, data, and workloads with layered defenses, red-team drills, and rapid response runbooks.',
    metrics: [
      { label: 'MTTD', value: '< 5 min' },
      { label: 'MTTR', value: '< 30 min' },
      { label: 'Coverage', value: '24/7' },
    ],
    features: [
      'Identity-first security and least-privilege design',
      'Threat detection with MITRE ATT&CK mapping',
      'Incident response tabletop + automation',
      'Compliance accelerators (SOC2, ISO, HIPAA)',
    ],
    stack: ['SIEM/XDR', 'Zero Trust', 'PKI', 'Secrets Mgmt', 'SAST/DAST'],
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering',
    category: 'Data',
    summary: 'Reliable data foundations for analytics, AI, and governance.',
    description:
      'Build discoverable, governed data products with quality SLAs, lineage, and privacy controls.',
    metrics: [
      { label: 'Freshness', value: 'SLAs < 15m' },
      { label: 'Data quality', value: '99%+ valid' },
      { label: 'Coverage', value: 'Org-wide' },
    ],
    features: [
      'Event-driven architectures',
      'Data contracts and quality gates',
      'Lineage + catalog integration',
      'Secure sharing and masking policies',
    ],
    stack: ['Kafka', 'dbt', 'Spark', 'Delta/Lakehouse', 'Airflow'],
  },
  {
    slug: 'iot-solutions',
    title: 'IoT & Edge',
    category: 'IoT',
    summary: 'Instrument, stream, and act on device data with edge intelligence.',
    description:
      'Deploy resilient device fleets with OTA, observability, and AI at the edge for low-latency decisions.',
    metrics: [
      { label: 'Latency', value: '< 50ms' },
      { label: 'Fleet scale', value: '50k+' },
      { label: 'Coverage', value: 'Global' },
    ],
    features: [
      'Secure provisioning and lifecycle',
      'Edge inferencing + gateway orchestration',
      'Streaming pipelines into cloud lakes',
      'Unified monitoring and alerting',
    ],
    stack: ['MQTT', 'Edge AI', 'Kubernetes at edge', 'Time-series DB', 'OTA pipelines'],
  },
];
