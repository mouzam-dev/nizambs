import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container, Section } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { site } from '@/lib/site';

type Doc = { title: string; lead: string; sections: { heading: string; body: string[] }[] };

const docs: Record<string, Doc> = {
  privacy: {
    title: 'Privacy Policy',
    lead: 'How Nizam Business Solutions collects, uses and protects personal data.',
    sections: [
      {
        heading: 'What we collect',
        body: [
          'We collect only what we need to respond to you and to run our services: the contact details you submit through forms on this site, correspondence you send us, and basic analytics about how the site is used.',
          'We do not buy contact lists, and we do not sell, rent or share personal data with third parties for their own marketing.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'Enquiry data is used to respond to your request, arrange consultations or demos, prepare quotations and maintain the commercial relationship.',
          'Where we host or support a system on your behalf, any data inside that system is processed under the terms of the service agreement or AMC between us — not under this policy.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You may ask us to access, correct, export or delete the personal data we hold about you at any time by writing to the address below.',
          'We handle such requests in line with the Digital Personal Data Protection Act and respond within a reasonable period.',
        ],
      },
      {
        heading: 'Security',
        body: [
          'Access to enquiry data is limited to the people who need it. Systems we operate use encryption in transit, role-based access and logged administration.',
          'Where we manage infrastructure or applications for a client, controls including endpoint protection, backup, retention and access review are agreed and documented in the engagement.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    lead: 'The terms governing use of this website and our published materials.',
    sections: [
      {
        heading: 'Use of this site',
        body: [
          'This website is provided for information. Nothing on it constitutes a binding offer, a warranty of any particular outcome, or professional advice for your specific circumstances.',
          'Engagements are governed exclusively by the signed proposal, service agreement, licence or annual maintenance contract between the parties.',
        ],
      },
      {
        heading: 'Products and licensing',
        body: [
          'Platforms in our product range are supplied either under a one-time licence that you host and own, or as a managed subscription hosted by us. Which applies, and what it includes, is set out in your agreement.',
          'Custom development commissioned by you is assigned to you on the terms of that agreement — by default, in full.',
        ],
      },
      {
        heading: 'Descriptions and availability',
        body: [
          'Product feature lists describe the platforms as generally supplied. Specific modules, integrations and configuration are confirmed in writing during scoping, since deployments differ by client.',
          'Response times and service levels apply only where an SLA has been agreed in a signed contract.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'Site content, brand marks and published materials remain the property of Nizam Business Solutions. You may quote short extracts with attribution and a link.',
        ],
      },
      {
        heading: 'Liability',
        body: [
          'To the extent permitted by law, Nizam Business Solutions accepts no liability for loss arising from reliance on this website. Contractual liability is addressed in the relevant engagement agreement.',
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(docs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs[slug];
  if (!doc) return { title: 'Not found' };
  return { title: doc.title, description: doc.lead, alternates: { canonical: `/legal/${slug}` } };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = docs[slug];
  if (!doc) notFound();

  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} lead={doc.lead} breadcrumb={[{ label: doc.title }]} />

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="max-w-3xl border-t border-line pt-14">
            <div className="space-y-12">
              {doc.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-xl leading-snug font-semibold md:text-2xl">
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((p) => (
                      <p
                        key={p.slice(0, 24)}
                        className="text-sm leading-relaxed text-ink-600 md:text-base"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 rounded-2xl border border-line bg-canvas/60 p-7">
              <h2 className="text-sm font-semibold text-ink-900">Contact</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                {site.legalName}, {site.address.city}, {site.address.region}, {site.address.country}.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-block text-sm font-semibold text-brand-700 hover:underline"
              >
                {site.email}
              </a>
              <p className="mt-2 text-sm text-ink-500">{site.phones.join('  ·  ')}</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
