import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zoviant.com'),
  title: {
    default: 'Zoviant Technology — Web Design & Digital Solutions',
    template: '%s | Zoviant Technology',
  },
  description:
    'Zoviant Technology builds high-performance websites, web apps, and digital experiences that drive business growth. Expert web design, SEO, and development.',
  keywords: ['web design', 'web development', 'digital agency', 'SEO', 'Next.js'],
  authors: [{ name: 'Zoviant Technology' }],
  creator: 'Zoviant Technology',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zoviant.com',
    siteName: 'Zoviant Technology',
    title: 'Zoviant Technology — Web Design & Digital Solutions',
    description:
      'High-performance websites and digital experiences that drive business growth.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Zoviant Technology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zoviant Technology',
    description: 'High-performance websites and digital experiences.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zoviant Technology',
  url: 'https://zoviant.com',
  logo: 'https://zoviant.com/logo.png',
  sameAs: [
    'https://twitter.com/zoviant',
    'https://linkedin.com/company/zoviant',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@zoviant.com',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Zoviant Technology',
  url: 'https://zoviant.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://zoviant.com/search?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
