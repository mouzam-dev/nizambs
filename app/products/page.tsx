import type { Metadata } from 'next';
import { Container, Section, SectionHeading } from '@/components/ui';
import { ProductsExplorer } from '@/components/ProductsExplorer';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui';
import { deploymentModels, whyNbs } from '@/lib/content';
import { ProductCountWord, productCategories, products } from '@/lib/products';
import { Check } from '@/components/Icon';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Ready-to-deploy business platforms from Nizam Business Solutions: CRM, HRMS, POS + Inventory, Warehouse, Fleet, Performance and Tender Management, Construction ERP, Building & Tenant, School ERP, Hospital, HIS, Dental Lab, Restaurant, Multi-Vendor Delivery, LMS and Matrimonial.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product range"
        title={
          <>
            {ProductCountWord} platforms, <span className="text-gradient">ready to deploy</span>.
          </>
        }
        lead="Each product is a working system on day one, not a blank framework. We configure it to your process, migrate your existing data, train your team and then support it — on our cloud, in your server room, or a hybrid of both."
        breadcrumb={[{ label: 'Products' }]}
      />

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="grid gap-4 border-t border-line pt-14 md:grid-cols-3">
            {productCategories.map((cat, i) => (
              <Reveal key={cat.key} delay={i * 70}>
                <div className="h-full rounded-2xl border border-line bg-canvas/60 p-6">
                  <div className="flex items-baseline gap-3">
                    <h2 className="font-display text-lg font-semibold">{cat.label}</h2>
                    <span className="text-xs font-medium text-ink-400">
                      {products.filter((p) => p.category === cat.key).length} platforms
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{cat.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-12">
            <ProductsExplorer />
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Deployment"
                title="Your data, your choice."
                lead="Every platform runs three ways. The decision is yours, and it can change later without starting again."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {deploymentModels.map((d, i) => (
                <Reveal key={d.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft">
                    <h3 className="text-base leading-snug font-semibold">{d.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{d.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {whyNbs.map((w) => (
              <div key={w.title} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-line bg-canvas/60 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="font-display text-2xl leading-snug font-semibold md:text-3xl">
                Need something that is not on this list?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 md:text-base">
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

      <CtaBand
        title="See any platform running with your kind of data."
        lead="Book a live demo. We will configure the walkthrough around your process — not a generic sandbox and a slide deck."
        points={['Live demo, not a recording', 'Deployed in weeks', 'Cloud, on-premise or hybrid']}
      />
    </>
  );
}
