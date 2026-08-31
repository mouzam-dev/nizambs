import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from './ui';

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb = [],
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="grid-pattern absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-white/40 via-white/80 to-white"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/3 -z-10 h-[24rem] w-[36rem] rounded-full bg-brand-200/40 blur-[120px]"
      />

      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
            <li>
              <Link href="/" className="transition-colors hover:text-brand-700">
                Home
              </Link>
            </li>
            {breadcrumb.map((b) => (
              <li key={b.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {b.href ? (
                  <Link href={b.href} className="transition-colors hover:text-brand-700">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-ink-600">{b.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-4xl">
          {eyebrow ? (
            <span className="eyebrow">
              <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
              {eyebrow}
            </span>
          ) : null}
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-500 md:text-lg">{lead}</p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
