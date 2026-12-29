import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { site } from '@/lib/site';
import { organisationLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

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
  // Service and location terms; the long tail is covered by the 111 product
  // pages, each of which targets its own vertical.
  keywords: [
    'IT company Hyderabad',
    'software development company Hyderabad',
    'software company in Hyderabad',
    'custom software development Hyderabad',
    'mobile app development Hyderabad',
    'web development company Hyderabad',
    'managed IT services Hyderabad',
    'IT AMC Hyderabad',
    'IT support company Telangana',
    'ERP software Hyderabad',
    'CRM software India',
    'HRMS payroll software India',
    'POS and inventory software',
    'school ERP software',
    'hospital management software',
    'clinic management software India',
    'construction ERP software',
    'cloud migration Microsoft 365',
    'AWS Azure migration India',
    'cybersecurity services India',
    'CCTV and networking Hyderabad',
    'ready-made app development',
    'white label app development India',
    'Nizam Business Solutions',
    'NBS Hyderabad',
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
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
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
        <JsonLd data={organisationLd} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
