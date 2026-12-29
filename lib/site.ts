import { productCount } from './products';

export const site = {
  name: 'NBS',
  legalName: 'Nizam Business Solutions',
  shortName: 'Nizam Business Solutions',
  tagline: 'Technology partners for businesses that are growing',
  motto: 'Technology · Innovation · Growth',
  description:
    'Nizam Business Solutions is a Hyderabad-based technology company. We run your IT — support, cloud, networks and security — and give you the business software to run everything else.',
  url: 'https://www.nizambs.com',
  email: 'info@nizambs.com',
  phones: ['+91 966705335', '+91 9440291003'],
  /** wa.me needs digits only, country code first. Uses the 10-digit mobile;
   *  the other listed number is 9 digits and WhatsApp rejects it. */
  whatsapp: '919440291003',
  address: {
    city: 'Hyderabad',
    region: 'Telangana',
    country: 'India',
  },
  coverage: 'On site across Hyderabad, and remotely anywhere in India.',
} as const;

/** Opens a WhatsApp chat with us, prefilled. Works on web and the mobile app. */
export const whatsappUrl = (message = `Hi ${site.shortName}, I would like to talk about my requirement.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Headline figures straight from the company profile. */
export const stats = [
  { value: String(productCount), label: 'Ready-to-deploy product platforms' },
  { value: '6', label: 'IT service families under one roof' },
  { value: '3', label: 'Deployment models — cloud, on-premise or hybrid' },
  { value: '1', label: 'Partner accountable for all of it' },
] as const;

export const mission = {
  mission:
    'To give growing businesses enterprise-grade systems without enterprise-grade cost, delay or complexity.',
  vision:
    'To become the technology partner of choice for ambitious small and mid-sized businesses across India and beyond.',
};

export const pillars = [
  {
    title: 'Technology',
    body: 'Proven, current tools — chosen because they fit your problem and your budget, not because they are fashionable.',
  },
  {
    title: 'Innovation',
    body: 'Automation and AI applied where they remove real work, built into systems your team already uses every day.',
  },
  {
    title: 'Growth',
    body: 'Systems that scale with you, so the platform you buy this year is still the right one when you have tripled in size.',
  },
];
