import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from './Icon';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`container-nbs ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-5 text-3xl leading-[1.1] font-semibold sm:text-4xl md:text-[2.85rem]">
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 text-base leading-relaxed text-ink-500 md:text-lg">{lead}</p>
      ) : null}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'light';
  className?: string;
  icon?: boolean;
};

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-brand-600 text-white shadow-[0_14px_30px_-12px_rgba(26,75,212,0.65)] hover:bg-brand-700 hover:shadow-[0_18px_38px_-12px_rgba(26,75,212,0.75)]',
  secondary:
    'bg-white text-ink-800 border border-line-strong hover:border-brand-300 hover:text-brand-700 shadow-soft',
  ghost: 'text-ink-700 hover:text-brand-700',
  light: 'bg-white/12 text-white border border-white/25 backdrop-blur hover:bg-white/20',
};

export function Button({ href, children, variant = 'primary', className = '', icon = true }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}
      {icon ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </Link>
  );
}

export function Pill({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'neutral' | 'light' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700 ring-brand-100',
    neutral: 'bg-canvas text-ink-500 ring-line',
    light: 'bg-white/10 text-white/85 ring-white/20',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Stat({ value, label, tone = 'dark' }: { value: string; label: string; tone?: 'dark' | 'light' }) {
  return (
    <div>
      <div
        className={`font-display text-3xl font-semibold tracking-tight md:text-[2.6rem] ${
          tone === 'light' ? 'text-white' : 'text-ink-900'
        }`}
      >
        {value}
      </div>
      <div
        className={`mt-2 text-sm leading-snug ${tone === 'light' ? 'text-white/65' : 'text-ink-500'}`}
      >
        {label}
      </div>
    </div>
  );
}
