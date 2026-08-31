import type { IconKey } from './icons';

export type Service = {
  slug: string;
  title: string;
  /** The grouping used in the company profile. */
  family: 'Managed IT and Cloud' | 'Software, Data and AI' | 'Infrastructure and Security';
  icon: IconKey;
  tagline: string;
  summary: string;
  overview: string[];
  capabilities: string[];
};

export const serviceFamilies = [
  {
    key: 'Managed IT and Cloud',
    label: 'Managed IT and Cloud',
    blurb:
      'The recurring core — the systems that keep your business running every day, delivered on a monthly contract rather than a call-out charge.',
  },
  {
    key: 'Software, Data and AI',
    label: 'Software, Data and AI',
    blurb:
      'The build engine — where we turn a process that lives in spreadsheets and WhatsApp into a system your team actually uses.',
  },
  {
    key: 'Infrastructure and Security',
    label: 'Infrastructure and Security',
    blurb:
      'Infrastructure wins the account and security keeps it. We design, install and then protect the physical and digital estate your business sits on.',
  },
] as const;

export const services: Service[] = [
  {
    slug: 'managed-it-support',
    title: 'Managed IT & Support',
    family: 'Managed IT and Cloud',
    icon: 'support',
    tagline: 'Helpdesk, monitoring, AMC and end-to-end device management for your whole office',
    summary:
      'The IT department you do not have to hire — an agreed response SLA, proactive monitoring and one team that knows your entire estate.',
    overview: [
      'Most growing companies run IT reactively: something breaks, someone calls someone. We replace that with a monthly contract, a named engineer and a response time you can hold us to.',
      'Monitoring, patching, antivirus and asset tracking run in the background so fewer things break in the first place — and a quarterly roadmap review keeps your spend planned rather than reactive.',
    ],
    capabilities: [
      'L1 and L2 remote helpdesk with an agreed response SLA',
      '24x7 or business-hours monitoring of servers and endpoints',
      'Patch management, OS updates and antivirus deployment',
      'Asset inventory, warranty and lifecycle tracking',
      'On-site engineer visits, banded or on call',
      'Annual Maintenance Contracts — comprehensive or labour-only',
      'Vendor co-ordination with ISPs, OEMs and software providers',
      'Quarterly IT roadmap and budget review',
    ],
  },
  {
    slug: 'cloud-hosting',
    title: 'Cloud & Hosting',
    family: 'Managed IT and Cloud',
    icon: 'cloud',
    tagline: 'Migration, Microsoft 365 and Google Workspace, managed hosting and cost optimisation',
    summary:
      'Move to the cloud without losing control of the bill — migration, licensing, managed hosting and right-sizing handled end to end.',
    overview: [
      'We handle the whole move: tenant setup, email migration, device enrolment and the training that stops the helpdesk queue filling up on day one.',
      'Once you are there, we keep it efficient — cost reviews, right-sizing and tested disaster recovery, rather than a bill that grows quietly every quarter.',
    ],
    capabilities: [
      'Microsoft 365 and Google Workspace licensing and administration',
      'Email migration, tenant setup and mobile device enrolment',
      'AWS, Azure and Google Cloud migration and managed hosting',
      'Server consolidation and application virtualisation',
      'Backup-as-a-service and tested disaster recovery',
      'Cloud cost reviews and right-sizing',
      'VPN, remote desktop and hybrid-work enablement',
      'Domain, DNS, SSL and website hosting management',
    ],
  },
  {
    slug: 'software-applications',
    title: 'Software & Applications',
    family: 'Software, Data and AI',
    icon: 'code',
    tagline: 'Custom web and mobile applications, integrations and long-term product maintenance',
    summary:
      'Custom builds and platform implementations — web portals, mobile apps, e-commerce, ERP and CRM — supported long after go-live.',
    overview: [
      'Every one of our thirteen platforms began as a custom build for a real client. When your process does not fit an existing product, our software team builds it — and you own it.',
      'We design, build and then stay: application support, enhancement and maintenance retainers mean the system keeps pace with the business instead of ageing quietly.',
    ],
    capabilities: [
      'Custom web applications, portals and admin dashboards',
      'Mobile apps for Android and iOS, native or cross-platform',
      'E-commerce builds and marketplace integrations',
      'ERP and CRM implementation, customisation and data migration',
      'API development and third-party system integration',
      'UI/UX design, wireframing and clickable prototypes',
      'QA, test automation and performance testing',
      'Application support, enhancement and maintenance retainers',
    ],
  },
  {
    slug: 'data-ai-automation',
    title: 'Data, AI & Automation',
    family: 'Software, Data and AI',
    icon: 'ai',
    tagline: 'Dashboards, reporting, process automation and practical AI built into your systems',
    summary:
      'Reporting people trust and automation that removes real work — wired into the systems your team already uses.',
    overview: [
      'We start with the reporting your managers are rebuilding by hand every month, then move to the repetitive back-office work that quietly consumes a full-time role.',
      'AI is applied where it removes effort — document capture, assistants over your own data, alerting — not bolted on as a feature nobody opens.',
    ],
    capabilities: [
      'Business intelligence dashboards and management reporting',
      'Data warehousing, cleanup and pipeline engineering',
      'Robotic process automation for repetitive back-office work',
      'AI assistants and chatbots wired into your own data',
      'Document processing, OCR and invoice capture workflows',
      'WhatsApp, SMS and email automation for sales and support',
      'Forecasting, anomaly detection and alerting',
      'AI readiness assessments and staff enablement',
    ],
  },
  {
    slug: 'infrastructure-networking',
    title: 'Infrastructure & Networking',
    family: 'Infrastructure and Security',
    icon: 'network',
    tagline: 'Servers, LAN and Wi-Fi, CCTV, structured cabling, procurement and office IT setup',
    summary:
      'The physical estate your business sits on — designed, supplied, installed and maintained by one team.',
    overview: [
      'From a new office fit-out to a server room consolidation, we handle design, procurement, installation and the AMC that follows — so there is no gap between the supplier and the support team.',
      'Hardware can be bought outright, rented, or taken as Device-as-a-Service, depending on how you would rather treat the cost.',
    ],
    capabilities: [
      'Server supply, installation, configuration and hardening',
      'LAN, enterprise Wi-Fi and structured cabling',
      'Firewall, router and managed switch deployment',
      'CCTV, access control and biometric attendance systems',
      'IP telephony, VoIP and conference room fit-out',
      'Hardware procurement, reselling and AMC',
      'Device-as-a-Service and equipment rental models',
      'New office IT setup and relocation projects',
    ],
  },
  {
    slug: 'cybersecurity-compliance',
    title: 'Cybersecurity & Compliance',
    family: 'Infrastructure and Security',
    icon: 'shield',
    tagline: 'Endpoint protection, backup and disaster recovery, audits and data-protection advisory',
    summary:
      'Practical security controls, tested recovery and the evidence your customers ask for in procurement.',
    overview: [
      'We work from what actually goes wrong: phishing, unpatched endpoints, weak access control and backups nobody has ever restored from.',
      'Where you need to demonstrate posture — ISO 27001, SOC 2, or DPDP Act obligations — we prepare the controls and the evidence alongside the technical work.',
    ],
    capabilities: [
      'Managed endpoint detection and response',
      'Email security, phishing filtering and DMARC setup',
      'Vulnerability assessment and penetration testing',
      'Security awareness training for your staff',
      'Immutable backup, retention policy and DR drills',
      'ISO 27001 and SOC 2 readiness support',
      'Data protection and DPDP Act advisory',
      'Access reviews, MFA rollout and password governance',
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
