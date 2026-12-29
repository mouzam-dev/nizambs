import Link from 'next/link';
import { Container } from '@/components/ui';
import { services } from '@/lib/services';
import { popularProducts } from '@/lib/products';
import { ArrowRight } from '@/components/Icon';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="grid-pattern absolute inset-0 -z-10" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -z-10 h-[24rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-[120px]"
      />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-7xl font-bold text-brand-200 md:text-8xl">404</span>
          <h1 className="mt-6 text-3xl leading-tight font-semibold md:text-4xl">
            That page is not here.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            The link may be out of date, or the page may have moved. Here is the way back.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Back to home
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:border-brand-300"
            >
              Contact us
            </Link>
          </div>

          <div className="mt-14 border-t border-line pt-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
              IT services
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  {s.title}
                </Link>
              ))}
            </div>

            <p className="mt-9 text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
              Product platforms
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {popularProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
