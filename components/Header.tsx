'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/lib/site';
import { serviceFamilies, services } from '@/lib/services';
import { ProductCountWord, popularProducts, productCategories, productCount } from '@/lib/products';
import { Icon, ArrowRight } from './Icon';
import { LogoLockup } from './Logo';

type MenuKey = 'Services' | 'Products' | null;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // A mega panel sits below the header's padding, so travelling from the nav
  // link to the panel briefly leaves both. Close on a short delay instead of
  // immediately, and cancel it the moment the pointer lands anywhere valid.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (label: MenuKey) => {
    cancelClose();
    setMenu(label);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 220);
  };

  useEffect(() => cancelClose, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const hasMenu = (label: string): label is 'Services' | 'Products' =>
    label === 'Services' || label === 'Products';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || menu ? 'border-b border-line bg-white/75 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <div className="container-nbs">
        <div className="flex h-22 items-center justify-between gap-6 py-3">
          <Link href="/" className="flex items-center" aria-label={`${site.legalName} home`}>
            {/* The lockup carries the wordmark, so no adjacent text is needed. */}
            <LogoLockup className="h-11 md:h-14" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) =>
              hasMenu(item.label) ? (
                <div
                  key={item.href}
                  // The link ends ~27px above the header's edge, where the panel
                  // starts. pb-8/-mb-8 stretches the hover box across that dead
                  // zone; the negative margin keeps layout unchanged.
                  // No `relative` here: the panel positions against the header
                  // so it can span the full viewport width.
                  className="pb-8 -mb-8"
                  onMouseEnter={() => openMenu(item.label as MenuKey)}
                  onMouseLeave={scheduleClose}
                  onFocus={() => openMenu(item.label as MenuKey)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setMenu(null);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-expanded={menu === item.label}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(item.href) ? 'text-brand-700' : 'text-ink-600 hover:text-ink-900'
                    }`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${menu === item.label ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </Link>

                  <div
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                    className={`absolute inset-x-0 top-full origin-top transition-all duration-300 ${
                      menu === item.label
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="border-b border-line bg-white shadow-[0_30px_60px_-30px_rgba(8,25,47,0.35)]">
                      {item.label === 'Services' ? (
                        <div className="container-nbs grid grid-cols-12 gap-8 py-10">
                          <div className="col-span-3">
                            <p className="eyebrow">IT Services</p>
                            <p className="mt-4 font-display text-xl leading-snug font-semibold text-ink-900">
                              Six service families, one accountable team.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-ink-500">
                              From the helpdesk your staff call to the security controls your customers
                              ask about in procurement — all under one agreement.
                            </p>
                            <Link
                              href="/services"
                              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-all hover:gap-3"
                            >
                              All services <ArrowRight />
                            </Link>
                          </div>
                          <div className="col-span-9 grid grid-cols-3 gap-x-6">
                            {serviceFamilies.map((fam) => (
                              <div key={fam.key}>
                                <p className="mb-2 px-3 text-[0.7rem] font-semibold tracking-[0.14em] text-ink-400 uppercase">
                                  {fam.label}
                                </p>
                                {services
                                  .filter((s) => s.family === fam.key)
                                  .map((s) => (
                                    <Link
                                      key={s.slug}
                                      href={`/services/${s.slug}`}
                                      className="group flex items-start gap-2.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-50"
                                    >
                                      <span className="mt-0.5 text-brand-500">
                                        <Icon name={s.icon} className="h-4 w-4" />
                                      </span>
                                      <span>
                                        <span className="block text-sm leading-snug font-medium text-ink-800 group-hover:text-brand-800">
                                          {s.title}
                                        </span>
                                        <span className="mt-0.5 block text-xs leading-snug text-ink-400">
                                          {s.tagline}
                                        </span>
                                      </span>
                                    </Link>
                                  ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="container-nbs grid grid-cols-12 gap-8 py-10">
                          <div className="col-span-3">
                            <p className="eyebrow">Product Range</p>
                            <p className="mt-4 font-display text-xl leading-snug font-semibold text-ink-900">
                              {ProductCountWord} platforms, ready to deploy.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-ink-500">
                              Each one is a working system on day one, not a blank framework —
                              configured to your process and supported by us.
                            </p>
                            <Link
                              href="/products"
                              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-all hover:gap-3"
                            >
                              All products <ArrowRight />
                            </Link>
                          </div>
                          {/* Too many platforms to list in a menu — show the
                              popular ones, then the categories as labels. */}
                          <div className="col-span-9">
                            <div className="grid grid-cols-3 gap-x-6">
                              {popularProducts.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={`/products/${p.slug}`}
                                  className="group flex items-center gap-2.5 rounded-lg px-3 py-2 transition-colors hover:bg-brand-50"
                                >
                                  <span className="text-brand-500">
                                    <Icon name={p.icon} className="h-4 w-4" />
                                  </span>
                                  <span className="text-sm leading-snug font-medium text-ink-800 group-hover:text-brand-800">
                                    {p.name}
                                  </span>
                                </Link>
                              ))}
                            </div>

                            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                              {productCategories.map((cat) => (
                                <span
                                  key={cat.key}
                                  className="rounded-full bg-canvas px-3 py-1 text-[0.72rem] font-medium text-ink-500"
                                >
                                  {cat.label}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href) ? 'text-brand-700' : 'text-ink-600 hover:text-ink-900'
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.phones[0].replace(/[^+\d]/g, '')}`}
              className="text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
            >
              {site.phones[0]}
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-600"
            >
              Book a demo
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          >
            <span className="relative block h-3.5 w-4.5">
              <span
                className={`absolute left-0 block h-0.5 w-full rounded bg-ink-800 transition-all duration-300 ${
                  mobileOpen ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 block h-0.5 w-full rounded bg-ink-800 transition-all duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-full rounded bg-ink-800 transition-all duration-300 ${
                  mobileOpen ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-x-0 top-22 bottom-0 z-40 overflow-y-auto border-t border-line bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <div className="container-nbs py-8">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 font-display text-lg font-semibold text-ink-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="mt-8 mb-3 text-[0.7rem] font-semibold tracking-[0.14em] text-ink-400 uppercase">
            IT services
          </p>
          <div className="grid gap-1">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-ink-600"
              >
                <span className="text-brand-500">
                  <Icon name={s.icon} className="h-4 w-4" />
                </span>
                {s.title}
              </Link>
            ))}
          </div>

          <p className="mt-7 mb-3 text-[0.7rem] font-semibold tracking-[0.14em] text-ink-400 uppercase">
            Popular platforms
          </p>
          <div className="grid gap-1">
            {popularProducts.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-ink-600"
              >
                <span className="text-brand-500">
                  <Icon name={p.icon} className="h-4 w-4" />
                </span>
                {p.name}
              </Link>
            ))}
          </div>

          <Link
            href="/products"
            className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-line px-2 py-2.5 text-sm font-medium text-brand-700"
          >
            All {productCount} platforms <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/contact"
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white"
          >
            Book a demo <ArrowRight />
          </Link>
          {site.phones.map((p) => (
            <a
              key={p}
              href={`tel:${p.replace(/[^+\d]/g, '')}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink-700"
            >
              {p}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
