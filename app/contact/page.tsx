import type { Metadata } from 'next';
import { Container, Section } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { Faq } from '@/components/Faq';
import { Phone, Mail, Pin, Check, WhatsApp } from '@/components/Icon';
import { site, whatsappUrl } from '@/lib/site';
import { faqs, buyingModels } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description:
    'Book a free consultation or a live demo of any Nizam Business Solutions platform. Hyderabad, Telangana — call +91 966705335 or email info@nizambs.com.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Let’s talk"
        title={
          <>
            Tell us what is <span className="text-gradient">slowing your business down</span>.
          </>
        }
        lead="Book a free consultation or a live demo of any platform in our range. We will show you the system running with your kind of data — not a slide deck."
        breadcrumb={[{ label: 'Contact' }]}
      />

      <Section className="bg-white pt-0 md:pt-0">
        <Container>
          <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-canvas/60 p-7">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                  Reach us directly
                </h2>

                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-line ring-inset">
                      <Pin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-ink-400 uppercase">
                        Office
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink-800">
                        {site.address.city}, {site.address.region}
                      </p>
                      <p className="text-sm text-ink-500">{site.address.country}</p>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-line ring-inset">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-ink-400 uppercase">
                        Phone
                      </p>
                      {site.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p.replace(/[^+\d]/g, '')}`}
                          className="mt-1 block text-sm font-medium text-brand-700 hover:underline"
                        >
                          {p}
                        </a>
                      ))}
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/12 text-[#1fa855] ring-1 ring-[#25D366]/25 ring-inset">
                      <WhatsApp className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-ink-400 uppercase">
                        WhatsApp
                      </p>
                      <a
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-1 block text-sm font-medium text-brand-700 hover:underline"
                      >
                        Message us on WhatsApp
                      </a>
                      <p className="mt-1 text-xs text-ink-400">
                        Usually the fastest way to reach us.
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-line ring-inset">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-ink-400 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${site.email}`}
                        className="mt-1 block text-sm font-medium text-brand-700 hover:underline"
                      >
                        {site.email}
                      </a>
                      <a
                        href={site.url}
                        className="mt-1 block text-sm text-ink-500 hover:underline"
                      >
                        www.nizambs.com
                      </a>
                    </div>
                  </li>
                </ul>

                <p className="mt-7 border-t border-line pt-5 text-xs leading-relaxed text-ink-400">
                  {site.coverage}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-white p-7 shadow-soft">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">
                  Every service, three ways
                </h2>
                <ul className="mt-5 space-y-3">
                  {buyingModels.map((b) => (
                    <li key={b.title} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <span className="text-sm text-ink-600">
                        <span className="font-medium text-ink-900">{b.title}</span> — {b.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-transparent bg-ink-900 p-7 text-white">
                <h2 className="font-display text-lg leading-snug font-semibold text-white">
                  Start small, expand later
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Most clients start with one product or one service, prove the value, then expand.
                  Tell us the single process that costs you the most time right now and we will scope
                  just that — no obligation to take the rest.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-display text-3xl leading-tight font-semibold md:text-4xl">
              Before you write
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-ink-500 md:text-base">
              These cover most of what people ask in a first message.
            </p>
            <div className="mt-10">
              <Faq items={faqs.slice(0, 5)} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
