import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section, Button } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { ProductCard } from '@/components/Cards';
import { Icon, Check, ArrowRight } from '@/components/Icon';
import { getProduct, products } from '@/lib/products';
import { process, deploymentModels } from '@/lib/content';
import { site } from '@/lib/site';
import { breadcrumbLd, clamp } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Product not found' };
  // Briefs supply full paragraphs; search engines cut around 160 characters.
  const description = clamp(product.tagline);
  return {
    title: product.name,
    alternates: { canonical: `/products/${product.slug}` },
    description,
    openGraph: { title: `${product.name} | ${site.legalName}`, description },
  };
}

export default async function ProductDetailPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  const suggestions = [...sameCategory, ...others].slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    description: product.tagline,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    featureList: product.features,
    publisher: { '@type': 'Organization', name: site.legalName, url: site.url },
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />

      <PageHero
        eyebrow={product.category}
        title={product.name}
        lead={product.tagline}
        breadcrumb={[{ label: 'Products', href: '/products' }, { label: product.name }]}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/contact">Book a live demo</Button>
          <Button href="/products" variant="secondary">
            Browse all platforms
          </Button>
        </div>
      </PageHero>

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_16px_32px_-16px_rgba(20,83,158,0.8)]">
                  <Icon name={product.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                    {product.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink-900">
                    {product.name}
                  </p>
                </div>
              </div>

              <h2 className="mt-10 text-2xl leading-tight font-semibold md:text-3xl">
                What the platform does
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
                {product.features.map((f, i) => (
                  <Reveal key={f} delay={(i % 4) * 60}>
                    <div className="flex h-full items-start gap-3.5 bg-white p-6 transition-colors duration-300 hover:bg-brand-50/50">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-ink-700">{f}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <h2 className="mt-12 text-2xl leading-tight font-semibold md:text-3xl">
                Run it where it suits you
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {deploymentModels.map((d) => (
                  <div key={d.title} className="rounded-2xl border border-line bg-canvas/50 p-5">
                    <h3 className="text-sm font-semibold text-ink-900">{d.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-500">{d.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-2xl border border-line bg-canvas/60 p-7">
                  <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                    What deployment involves
                  </h2>
                  <ol className="mt-5 space-y-4">
                    {process.map((p) => (
                      <li key={p.step} className="flex gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-display text-xs font-bold text-brand-600 ring-1 ring-line ring-inset">
                          {p.step}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink-900">{p.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-500">{p.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl border border-line bg-ink-900 p-7 text-white">
                  <h2 className="font-display text-lg font-semibold">See it with your data</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    We will show {product.name} running with your kind of data — not a generic
                    sandbox.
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
                    Book a live demo
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
                Also in the range
              </span>
              <h2 className="mt-5 text-3xl leading-tight font-semibold md:text-4xl">
                Platforms that work alongside {product.name}
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
            >
              All platforms
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((p) => (
              <ProductCard key={p.slug} product={p} compact />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title={`Want to see ${product.name} in action?`}
        lead="Book a live demo and we will walk through it with your process in mind. If it does not fit, we will say so — and tell you what a custom build would take."
        points={['Live demo, not a recording', 'Deployed in weeks', 'Training and handover included']}
      />
    </>
  );
}
