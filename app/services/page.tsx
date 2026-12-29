import type { Metadata } from 'next';
import { Container, Section, SectionHeading } from '@/components/ui';
import { ServiceCard } from '@/components/Cards';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Check } from '@/components/Icon';
import { serviceFamilies, services } from '@/lib/services';
import { itemListLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { buyingModels } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'IT Services',
  alternates: { canonical: '/services' },
  description:
    'Managed IT and support, cloud and hosting, software and applications, data and AI, infrastructure and networking, cybersecurity and compliance — six IT service families from one Hyderabad team.',
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={itemListLd(
          'NBS IT services',
          services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
        )}
      />

      <PageHero
        eyebrow="Our services"
        title={
          <>
            Six service families, <span className="text-gradient">one accountable team</span>.
          </>
        }
        lead="From the helpdesk your staff call when a laptop dies, to the cloud migration your board signed off, to the security controls your customers ask about in procurement — it is all delivered by one provider under one agreement."
        breadcrumb={[{ label: 'Services' }]}
      />

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="space-y-16 border-t border-line pt-14">
            {serviceFamilies.map((fam, fi) => (
              <div key={fam.key}>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <span className="eyebrow">
                      <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
                      {`0${fi + 1} / 03`}
                    </span>
                    <h2 className="mt-4 font-display text-2xl leading-snug font-semibold md:text-3xl">
                      {fam.label}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500 md:text-base">
                      {fam.blurb}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {services
                    .filter((s) => s.family === fam.key)
                    .map((s, i) => (
                      <Reveal key={s.slug} delay={i * 70}>
                        <ServiceCard service={s} />
                      </Reveal>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="How you buy it"
                title="Three ways to buy any service on this page."
                lead={`Every service is available as a one-off project, as a monthly managed retainer, or under an annual maintenance contract with an agreed response SLA. ${site.coverage}`}
              />
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-3">
                {buyingModels.map((b, i) => (
                  <Reveal key={b.title} delay={i * 70}>
                    <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft">
                      <span className="font-display text-sm font-bold text-brand-300">
                        0{i + 1}
                      </span>
                      <h3 className="mt-4 text-base leading-snug font-semibold">{b.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{b.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-line bg-white p-7 shadow-soft">
                <h3 className="font-display text-lg leading-snug font-semibold">
                  Services and products, working together
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  Our software is designed to be run by us. Deploy an NBS platform and the hosting,
                  backups, updates, user support and security controls come from the same team — so
                  there is never a question of whose problem it is.
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {[
                    'One contract, one invoice',
                    'One escalation path',
                    'One team that knows the estate',
                    'No supplier finger-pointing',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-ink-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Not sure which services you need?"
        lead="Describe the problem in plain language. We will map it to the right services, tell you what can wait, and scope just the part that costs you the most time right now."
      />
    </>
  );
}
