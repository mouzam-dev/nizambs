import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section, Button } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { ServiceCard } from '@/components/Cards';
import { Icon, Check, ArrowRight } from '@/components/Icon';
import { getService, services } from '@/lib/services';
import { process, buyingModels } from '@/lib/content';
import { site } from '@/lib/site';
import { breadcrumbLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'Service not found' };
  return {
    title: service.title,
    alternates: { canonical: `/services/${service.slug}` },
    description: service.summary,
    openGraph: { title: `${service.title} | ${site.legalName}`, description: service.summary },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug && s.family === service.family);
  const others = services.filter((s) => s.slug !== service.slug && s.family !== service.family);
  const suggestions = [...related, ...others].slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: { '@type': 'Organization', name: site.legalName, url: site.url },
    serviceType: service.family,
    areaServed: { '@type': 'Country', name: 'India' },
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <PageHero
        eyebrow={service.family}
        title={service.title}
        lead={service.tagline}
        breadcrumb={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/contact">Discuss this service</Button>
          <Button href="/products" variant="secondary">
            See our platforms
          </Button>
        </div>
      </PageHero>

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_16px_32px_-16px_rgba(20,83,158,0.8)]">
                  <Icon name={service.icon} className="h-6 w-6" />
                </span>
                <p className="pt-1 text-sm leading-relaxed font-medium text-ink-500">
                  {service.summary}
                </p>
              </div>

              <div className="mt-8 space-y-5">
                {service.overview.map((p) => (
                  <p
                    key={p.slice(0, 24)}
                    className="text-base leading-relaxed text-ink-600 md:text-[1.05rem]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-2xl border border-line bg-canvas/60 p-7">
                  <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                    How you buy it
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {buyingModels.map((b) => (
                      <li key={b.title}>
                        <p className="text-sm font-semibold text-ink-900">{b.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-500">{b.body}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-line pt-4 text-xs text-ink-400">
                    {site.coverage}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-ink-900 p-7 text-white">
                  <h2 className="font-display text-lg font-semibold">Talk to an engineer</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    Tell us what is breaking or what you are trying to build. We will tell you what
                    it takes.
                  </p>
                  <div className="mt-5 space-y-1.5">
                    {site.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/[^+\d]/g, '')}`}
                        className="block text-sm font-medium text-white transition-colors hover:text-accent-400"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-400"
                  >
                    Book a consultation
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Capabilities */}
      <Section className="bg-canvas">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
                What is included
              </span>
              <h2 className="mt-5 text-3xl leading-tight font-semibold md:text-4xl">
                Everything under {service.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-500">
                Engagements are shaped from these. Most clients start with two or three and expand
                once the first is running.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
                {service.capabilities.map((c, i) => (
                  <Reveal key={c} delay={(i % 4) * 60}>
                    <div className="flex h-full items-start gap-3.5 bg-white p-6 transition-colors duration-300 hover:bg-brand-50/50">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-ink-700">{c}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section className="bg-white">
        <Container>
          <div className="max-w-3xl">
            <span className="eyebrow">
              <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
              How it runs
            </span>
            <h2 className="mt-5 text-3xl leading-tight font-semibold md:text-4xl">
              From first conversation to ongoing support
            </h2>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 70} as="li">
                <div className="h-full rounded-2xl border border-line bg-canvas/50 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">
                    {p.step}
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Related */}
      <Section className="bg-canvas">
        <Container>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
                Pairs well with
              </span>
              <h2 className="mt-5 text-3xl leading-tight font-semibold md:text-4xl">
                Services clients combine with this one
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
            >
              All services
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((s) => (
              <ServiceCard key={s.slug} service={s} compact />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title={`Ready to talk about ${service.title.toLowerCase()}?`}
        lead="Bring the problem, the constraints and the deadline. We will tell you candidly what is achievable and what it will take."
      />
    </>
  );
}
