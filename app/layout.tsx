import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { site } from '@/lib/site';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — ${site.tagline}`,
    template: `%s | ${site.legalName}`,
  },
  description: site.description,
  keywords: [
    'IT company Hyderabad',
    'managed IT services Hyderabad',
    'ERP software Hyderabad',
    'CRM software India',
    'HRMS payroll software',
    'POS and inventory software',
    'school ERP',
    'hospital management software',
    'cloud migration Microsoft 365',
    'cybersecurity services India',
    'custom software development Hyderabad',
    'Nizam Business Solutions',
  ],
  openGraph: {
    type: 'website',
    siteName: site.legalName,
    title: `${site.legalName} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.legalName} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0e2a52',
  width: 'device-width',
  initialScale: 1,
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.legalName,
  alternateName: site.name,
  slogan: site.motto,
  description: site.description,
  url: site.url,
  logo: `${site.url}/nbs-logo.jpg`,
  email: site.email,
  telephone: site.phones,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: 'India',
  contactPoint: site.phones.map((telephone) => ({
    '@type': 'ContactPoint',
    telephone,
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['en', 'hi', 'te'],
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
