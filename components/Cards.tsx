import Link from 'next/link';
import type { Service } from '@/lib/services';
import type { Product } from '@/lib/products';
import { Icon, ArrowRight } from './Icon';

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-brand-100/70 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 ring-inset transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
          <Icon name={service.icon} className="h-5.5 w-5.5" />
        </span>
        <span className="text-right text-[0.66rem] leading-tight font-semibold tracking-[0.1em] text-ink-300 uppercase">
          {service.family}
        </span>
      </div>

      <h3 className="relative mt-6 text-lg leading-snug font-semibold text-ink-900 transition-colors group-hover:text-brand-800">
        {service.title}
      </h3>
      <p className="relative mt-3 text-sm leading-relaxed text-ink-500">
        {compact ? service.tagline : service.summary}
      </p>

      {!compact ? (
        <ul className="relative mt-5 space-y-1.5">
          {service.capabilities.slice(0, 3).map((c) => (
            <li key={c} className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink-500">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-300" aria-hidden="true" />
              {c}
            </li>
          ))}
          <li className="pl-3 text-[0.82rem] text-ink-400">
            + {service.capabilities.length - 3} more
          </li>
        </ul>
      ) : null}

      <span className="relative mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-brand-700">
        Explore service
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-brand-100/70 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 ring-inset transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
          <Icon name={product.icon} className="h-5.5 w-5.5" />
        </span>
        <span className="text-[0.66rem] font-semibold tracking-[0.1em] text-ink-300 uppercase">
          Platform
        </span>
      </div>

      <h3 className="relative mt-6 text-lg leading-snug font-semibold text-ink-900 transition-colors group-hover:text-brand-800">
        {product.name}
      </h3>
      <p className="relative mt-3 line-clamp-3 text-sm leading-relaxed text-ink-500">
        {product.tagline}
      </p>

      {!compact ? (
        <ul className="relative mt-5 space-y-1.5 border-t border-line pt-5">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink-500">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-300" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      ) : null}

      <span className="relative mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-brand-700">
        View platform
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
