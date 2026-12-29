import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section, SectionHeading, Stat, Button } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { LogoFull } from '@/components/Logo';
import { ArrowRight, Check, Icon } from '@/components/Icon';
import { site, stats, mission, pillars } from '@/lib/site';
import { aboutUs, endToEnd, whyNbs, process, engagementModels, deploymentModels } from '@/lib/content';
import { services } from '@/lib/services';
import { popularProducts, productCount } from '@/lib/products';

export const metadata: Metadata = {
  title: 'About',
  alternates: { canonical: '/about' },
  description:
    'Nizam Business Solutions is a Hyderabad-based technology company running IT for growing businesses and building the software they run on — a full product range and 6 service families under one accountable team.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Technology partners for businesses that are{' '}
            <span className="text-gradient">growing</span>.
          </>
        }
        lead="Nizam Business Solutions is a Hyderabad-based software development company delivering end-to-end solutions. We build the business software you run on — custom or from our ready-to-deploy range — and we run the IT underneath it: support, cloud, networks and security."
        breadcrumb={[{ label: 'About' }]}
      />

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="grid grid-cols-2 gap-8 border-y border-line py-12 lg:grid-cols-4">
            {stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>

          <div className="grid gap-12 pt-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Who we are" title="The gap we exist to close." />
              <div className="mt-8 inline-block rounded-2xl border border-line bg-canvas/60 p-6">
                <LogoFull className="w-44" />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {aboutUs.map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-base leading-relaxed text-ink-600 md:text-[1.05rem]"
                >
                  {para}
                </p>
              ))}

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-canvas/60 p-6">
                  <h2 className="text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">
                    Our mission
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{mission.mission}</p>
                </div>
                <div className="rounded-2xl border border-line bg-canvas/60 p-6">
                  <h2 className="text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">
                    Our vision
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{mission.vision}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* End-to-end */}
      <Section className="bg-canvas">
        <Container>
          <SectionHeading
            eyebrow="End-to-end delivery"
            title="What “end to end” actually means here."
            lead="Not a hand-off at every stage boundary. One team owns the problem from the first workshop to the support ticket you raise two years later."
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
            {endToEnd.map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) * 60}>
                <div className="h-full bg-white p-7 transition-colors duration-300 hover:bg-brand-50/40">
                  <span className="font-display text-sm font-bold text-brand-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-base leading-snug font-semibold">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Pillars */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow={site.motto}
            title="Three words we are held to."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-line bg-white p-8 shadow-soft">
                  <span className="font-display text-sm font-bold tracking-[0.16em] text-brand-600 uppercase">
                    {p.title}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* What we deliver */}
      <Section className="bg-canvas">
        <Container>
          <SectionHeading
            eyebrow="What we deliver"
            title="Two halves of the same partnership."
            lead="Our software is designed to be run by us. Deploy an NBS platform and the hosting, backups, updates, user support and security controls come from the same team — so there is never a question of whose problem it is."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-canvas/50 p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold">We run your IT</h3>
                  <span className="text-xs text-ink-400">6 service families</span>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white"
                      >
                        <span className="text-brand-600">
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium text-ink-700 group-hover:text-brand-800">
                          {s.title}
                        </span>
                        <ArrowRight className="ml-auto h-3.5 w-3.5 text-ink-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button href="/services" variant="secondary" className="mt-6">
                  All IT services
                </Button>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full rounded-2xl border border-line bg-ink-900 p-8 text-white">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">
                    We give you the software
                  </h3>
                  <span className="text-xs text-white/40">{productCount} platforms</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {popularProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="rounded-lg bg-white/8 px-3 py-2 text-xs font-medium text-white/75 ring-1 ring-white/10 ring-inset transition-colors hover:bg-white/15 hover:text-white"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-7 space-y-2.5 border-t border-white/10 pt-6">
                  {deploymentModels.map((d) => (
                    <div key={d.title} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                      <span className="text-sm text-white/65">
                        <span className="font-medium text-white">{d.title}</span> — {d.body}
                      </span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/products"
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-400"
                >
                  Full product range
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Why us */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Why Nizam Business Solutions"
            title="Six reasons clients stay."
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyNbs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 70}>
                <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-soft">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 text-base leading-snug font-semibold">{w.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we work */}
      <Section id="how-we-work" className="scroll-mt-24 bg-canvas">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="How a project with us runs."
            lead="Five stages, each with something you can see. No black box between kickoff and go-live."
          />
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

      {/* Engagement */}
      <Section id="engage" className="scroll-mt-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Ways to engage us"
            title="Six commercial models."
            lead="No two clients buy the same way, so we do not force one commercial model. Pick the engagement that fits your budget, your compliance requirements and how much you want to own."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal key={m.title} delay={(i % 3) * 70}>
                <div
                  className={`flex h-full flex-col rounded-2xl border p-7 ${
                    m.featured
                      ? 'border-transparent bg-ink-900 text-white shadow-lift'
                      : 'border-line bg-white shadow-soft'
                  }`}
                >
                  {m.featured ? (
                    <span className="mb-4 inline-flex w-fit rounded-full bg-accent-500/15 px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-accent-400 uppercase">
                      Most chosen
                    </span>
                  ) : null}
                  <h3
                    className={`font-display text-lg leading-snug font-semibold ${m.featured ? 'text-white' : 'text-ink-900'}`}
                  >
                    {m.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${m.featured ? 'text-white/60' : 'text-ink-500'}`}
                  >
                    {m.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-8 text-center md:p-10">
            <h3 className="font-display text-xl leading-snug font-semibold md:text-2xl">
              Not sure which fits?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 md:text-base">
              Most clients start with one product or one service, prove the value, then expand. Tell
              us the single process that costs you the most time right now and we will scope just
              that — no obligation to take the rest.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
