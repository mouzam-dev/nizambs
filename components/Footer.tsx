import Link from 'next/link';
import { site } from '@/lib/site';
import { services } from '@/lib/services';
import { popularProducts, productCount } from '@/lib/products';
import { LogoFull } from './Logo';
import { ArrowRight, Phone, Mail, Pin } from './Icon';

const company = [
  { label: 'About us', href: '/about' },
  { label: 'How we work', href: '/about#how-we-work' },
  { label: 'Ways to engage', href: '/about#engage' },
  { label: 'IT services', href: '/services' },
  { label: 'Product range', href: '/products' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="container-nbs">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <span className="inline-block rounded-2xl bg-white p-4">
              <LogoFull className="w-40" />
            </span>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">{site.description}</p>

            <ul className="mt-7 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span className="text-white/70">
                  {site.address.city}, {site.address.region}, {site.address.country}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span className="flex flex-wrap gap-x-3">
                  {site.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/[^+\d]/g, '')}`}
                      className="text-white transition-colors hover:text-accent-400"
                    >
                      {p}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={`mailto:${site.email}`}
                  className="text-white transition-colors hover:text-accent-400"
                >
                  {site.email}
                </a>
              </li>
            </ul>

            <p className="mt-6 text-xs text-white/40">{site.coverage}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-5">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                IT Services
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="mt-9 text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                Company
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {company.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="text-white/60 transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                Product Platforms
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {popularProducts.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 font-medium text-accent-400 transition-all hover:gap-2.5"
                  >
                    All {productCount} platforms <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="rounded-2xl border border-white/12 bg-white/6 p-7">
              <h3 className="font-display text-lg leading-snug font-semibold text-white">
                Tell us what is slowing your business down
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                Book a free consultation or a live demo of any platform. We will show you the system
                running with your kind of data — not a slide deck.
              </p>
              <Link
                href="/contact"
                className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-400"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {['Technology', 'Innovation', 'Growth'].map((w) => (
                <span
                  key={w}
                  className="rounded-lg bg-white/6 px-2 py-2.5 text-[0.7rem] font-semibold tracking-wide text-white/60 ring-1 ring-white/10 ring-inset"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.legalName}. All rights reserved. {site.address.city},{' '}
            {site.address.region}, {site.address.country}.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal/privacy" className="transition-colors hover:text-white/80">
              Privacy policy
            </Link>
            <Link href="/legal/terms" className="transition-colors hover:text-white/80">
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
