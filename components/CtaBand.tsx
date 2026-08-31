import Link from 'next/link';
import { site } from '@/lib/site';
import { ArrowRight, Check, Phone, Mail } from './Icon';

export function CtaBand({
  title = 'Tell us what is slowing your business down.',
  lead = 'Book a free consultation or a live demo of any platform in our range. We will show you the system running with your kind of data — not a slide deck.',
  points = [
    'Free consultation or live demo',
    'Start with one process, not the whole estate',
    'No obligation to take the rest',
  ],
}: {
  title?: string;
  lead?: string;
  points?: string[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[26rem] w-[46rem] -translate-x-1/2 rounded-full bg-brand-600/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 -bottom-40 h-[22rem] w-[22rem] rounded-full bg-accent-600/25 blur-[110px]"
      />

      <div className="container-nbs relative">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="eyebrow text-accent-400">
              <span className="h-px w-6 bg-accent-400" aria-hidden="true" />
              Let’s talk
            </span>
            <h2 className="mt-5 text-3xl leading-[1.12] font-semibold text-white sm:text-4xl md:text-[2.7rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">{lead}</p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-white/75">
                  <Check className="h-4 w-4 text-accent-400" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <div className="rounded-2xl border border-white/12 bg-white/6 p-7 backdrop-blur-sm">
              <p className="text-sm text-white/55">Talk to our team</p>

              <div className="mt-3 space-y-2">
                {site.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2.5 font-display text-xl font-semibold text-white transition-colors hover:text-accent-400"
                  >
                    <Phone className="h-4 w-4 text-accent-400" />
                    {p}
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-3 flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-accent-400" />
                {site.email}
              </a>

              <Link
                href="/contact"
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-400"
              >
                Book a free consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="mt-4 text-center text-xs text-white/40">{site.coverage}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
