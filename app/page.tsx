import Link from 'next/link';
import { Button, Container, Section, SectionHeading, Stat } from '@/components/ui';
import { ProductsExplorer } from '@/components/ProductsExplorer';
import { ServiceCard } from '@/components/Cards';
import { CtaBand } from '@/components/CtaBand';
import { Faq } from '@/components/Faq';
import { Reveal } from '@/components/Reveal';
import { Icon, ArrowRight, Check } from '@/components/Icon';
import { stats, pillars, mission, site } from '@/lib/site';
import { services } from '@/lib/services';
import { products } from '@/lib/products';
import { whyNbs, process, engagementModels, buyingModels, deploymentModels, faqs } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="grid-pattern absolute inset-0 -z-10" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-canvas/40 to-canvas"
        />
        <div
          aria-hidden="true"
          className="animate-float absolute -top-32 -left-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-200/45 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute top-10 -right-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-accent-400/25 blur-[120px]"
        />

        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pr-4 pl-1.5 shadow-soft backdrop-blur">
                <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[0.68rem] font-bold tracking-wide text-white uppercase">
                  Hyderabad
                </span>
                <span className="text-sm text-ink-600">
                  IT services + 13 ready-to-deploy business platforms
                </span>
              </div>

              <h1
                className="animate-rise mt-7 text-4xl leading-[1.06] font-semibold sm:text-5xl lg:text-[3.4rem] xl:text-[3.8rem]"
                style={{ animationDelay: '80ms' }}
              >
                Technology partners for businesses that are{' '}
                <span className="text-gradient">growing</span>.
              </h1>

              <p
                className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-ink-500 md:text-lg"
                style={{ animationDelay: '150ms' }}
              >
                We do two things, for the same customer: we run your IT — support, cloud, networks
                and security — and we give you the business software to run everything else. One
                partner, one point of accountability.
              </p>

              <div
                className="animate-rise mt-9 flex flex-wrap items-center gap-3"
                style={{ animationDelay: '220ms' }}
              >
                <Button href="/contact">Book a free consultation</Button>
                <Button href="/products" variant="secondary">
                  See the 13 platforms
                </Button>
              </div>

              <div
                className="animate-rise mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-line pt-9 sm:grid-cols-4"
                style={{ animationDelay: '300ms' }}
              >
                {stats.map((s) => (
                  <Stat key={s.label} value={s.value} label={s.label} />
                ))}
              </div>
            </div>

            {/* Hero visual — the two halves of the business */}
            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-transparent to-accent-400/25 blur-2xl"
                  />

                  <div className="relative space-y-4">
                    <div className="rounded-2xl border border-line bg-white p-6 shadow-lift">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-brand-600 uppercase">
                          We run your IT
                        </span>
                        <span className="text-xs text-ink-400">6 service families</span>
                      </div>
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        {services.map((s) => (
                          <div
                            key={s.slug}
                            className="flex flex-col items-center gap-2 rounded-xl border border-line bg-canvas/50 px-2 py-4 text-center"
                          >
                            <span className="text-brand-600">
                              <Icon name={s.icon} className="h-5 w-5" />
                            </span>
                            <span className="text-[0.68rem] leading-tight font-medium text-ink-600">
                              {s.title.replace(/ &.*/, '')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line bg-ink-900 p-6 shadow-lift">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-accent-400 uppercase">
                          We give you the software
                        </span>
                        <span className="text-xs text-white/40">13 platforms</span>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {products.map((p) => (
                          <span
                            key={p.slug}
                            className="rounded-lg bg-white/8 px-2.5 py-1.5 text-[0.7rem] font-medium text-white/70 ring-1 ring-white/10 ring-inset"
                          >
                            {p.name.replace(' Platform', '').replace(' System', '')}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/45">
                        <Check className="h-3.5 w-3.5 text-accent-400" />
                        Cloud, on-premise or hybrid — your choice
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Pillars ---------------- */}
      <section className="border-y border-line bg-white py-12">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="flex gap-4">
                  <span className="mt-1 h-9 w-px shrink-0 bg-brand-300" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold tracking-[0.16em] text-brand-700 uppercase">
                      {p.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- About ---------------- */}
      <Section className="bg-canvas">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Who we are"
                title="Enterprise systems, without the enterprise price tag."
              />
              <Button href="/about" variant="secondary" className="mt-8">
                About {site.name}
              </Button>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-base leading-relaxed text-ink-600 md:text-[1.05rem]">
                Most growing companies are held together by spreadsheets, WhatsApp groups and one
                person who remembers how everything works. Enterprise software would fix it, but it
                is priced and scoped for enterprises.
              </p>
              <p className="text-base leading-relaxed text-ink-600 md:text-[1.05rem]">
                We built our product range to close exactly that gap: thirteen platforms across
                sales, people, stock, property, education, healthcare, hospitality and consumer
                marketplaces — each one deployable in weeks, configurable to how you already work,
                and supported by the same team that installed it.
              </p>
              <p className="text-base leading-relaxed text-ink-600 md:text-[1.05rem]">
                Whether you need a single module, a full ERP rollout or an IT department you do not
                have to hire, you deal with one partner and one point of accountability.
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                    Our mission
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{mission.mission}</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                    Our vision
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{mission.vision}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Services ---------------- */}
      <Section id="services" className="bg-white">
        <Container>
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Six service families, one accountable team."
              lead="From the helpdesk your staff call when a laptop dies, to the cloud migration your board signed off, to the security controls your customers ask about in procurement — it is all delivered by one provider under one agreement."
            />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-700"
            >
              All IT services
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-canvas/60 p-7 md:p-9">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="font-display text-xl leading-snug font-semibold">
                  Services and products, working together
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  Our software is designed to be run by us. Deploy an NBS platform and the hosting,
                  backups, updates, user support and security controls come from the same team — so
                  there is never a question of whose problem it is.
                </p>
              </div>
              <div className="md:col-span-7">
                <h3 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                  How you buy it
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {buyingModels.map((b) => (
                    <div key={b.title} className="rounded-xl border border-line bg-white p-4">
                      <p className="text-sm font-semibold text-ink-900">{b.title}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{b.body}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-ink-400">{site.coverage}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Products ---------------- */}
      <Section className="bg-canvas">
        <Container>
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Product range"
              title="Thirteen platforms, ready to deploy."
              lead="Each product is a working system on day one, not a blank framework. We configure it to your process, migrate your existing data, train your team and then support it — on our cloud, in your server room, or a hybrid of both."
            />
            <Link
              href="/products"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-700"
            >
              Full product range
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ProductsExplorer />

          <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl border border-line bg-white p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h3 className="font-display text-xl leading-snug font-semibold">
                Need something that is not on this list?
              </h3>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-500">
                Every platform here started as a custom build for a real client. If your process does
                not fit an existing product, our software team will build it — and you will own it.
              </p>
            </div>
            <Button href="/contact" className="shrink-0">
              Talk to the software team
            </Button>
          </div>
        </Container>
      </Section>

      {/* ---------------- Why NBS ---------------- */}
      <Section className="relative overflow-hidden bg-ink-900">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse 60% 70% at 30% 30%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 30% 30%, black, transparent)',
          }}
        />
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="eyebrow text-accent-400">
              <span className="h-px w-6 bg-accent-400" aria-hidden="true" />
              Why Nizam Business Solutions
            </span>
            <h2 className="mt-5 text-3xl leading-[1.12] font-semibold text-white sm:text-4xl md:text-[2.85rem]">
              Six reasons clients stay with us.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {whyNbs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 80}>
                <div className="h-full bg-ink-900 p-7 transition-colors duration-500 hover:bg-ink-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-500/15 text-accent-400">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 text-base leading-snug font-semibold text-white">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {deploymentModels.map((d) => (
              <div key={d.title} className="rounded-2xl border border-white/12 bg-white/6 p-6">
                <h3 className="text-sm font-semibold text-white">{d.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">{d.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------- Process ---------------- */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="How a project with us runs."
            lead="Five stages, each with something you can see. No black box between kickoff and go-live."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 70}>
                <div className="relative h-full rounded-2xl border border-line bg-canvas/50 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">
                    {p.step}
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------- Engagement models ---------------- */}
      <Section className="bg-canvas">
        <Container>
          <SectionHeading
            eyebrow="Ways to engage us"
            title="Six commercial models. Pick the one that fits."
            lead="No two clients buy the same way, so we do not force one commercial model. Choose the engagement that fits your budget, your compliance requirements and how much you want to own."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal key={m.title} delay={(i % 3) * 70}>
                <div
                  className={`flex h-full flex-col rounded-2xl border p-7 transition-all duration-500 ${
                    m.featured
                      ? 'border-transparent bg-ink-900 text-white shadow-lift'
                      : 'border-line bg-white shadow-soft hover:shadow-lift'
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
                    className={`mt-3 flex-1 text-sm leading-relaxed ${m.featured ? 'text-white/60' : 'text-ink-500'}`}
                  >
                    {m.body}
                  </p>
                  <Link
                    href="/contact"
                    className={`group mt-6 flex items-center gap-2 text-sm font-semibold ${
                      m.featured ? 'text-accent-400' : 'text-brand-700'
                    }`}
                  >
                    Discuss this model
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-7 text-center md:p-10">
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

      {/* ---------------- FAQ ---------------- */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Questions"
                title="The things clients ask first."
                lead="If yours is not here, ask us directly — we answer plainly."
              />
              <Button href="/contact" variant="secondary" className="mt-8">
                Ask a question
              </Button>
            </div>
            <div className="lg:col-span-8">
              <Faq items={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
