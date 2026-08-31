'use client';

import { useMemo, useState } from 'react';
import { productCategories, productCount, products } from '@/lib/products';
import { ProductCard } from './Cards';

const filters = [
  {
    key: 'All',
    label: `All ${productCount} platforms`,
    blurb: 'Every platform is a working system on day one — configured to your process, not a blank framework.',
  },
  ...productCategories,
];

export function ProductsExplorer({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState('All');

  const visible = useMemo(
    () => (active === 'All' ? products : products.filter((p) => p.category === active)),
    [active],
  );
  const blurb = filters.find((f) => f.key === active)?.blurb;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex gap-1.5 overflow-x-auto rounded-full border border-line bg-white p-1.5 shadow-soft"
          role="tablist"
          aria-label="Filter platforms by category"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={active === f.key}
              onClick={() => setActive(f.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                active === f.key
                  ? 'bg-ink-900 text-white shadow-[0_8px_20px_-10px_rgba(8,25,47,0.8)]'
                  : 'text-ink-500 hover:bg-canvas hover:text-ink-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="max-w-md text-sm text-ink-500 md:text-right">{blurb}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product, i) => (
          <div
            key={product.slug}
            className="animate-rise"
            style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
          >
            <ProductCard product={product} compact={compact} />
          </div>
        ))}
      </div>
    </div>
  );
}
