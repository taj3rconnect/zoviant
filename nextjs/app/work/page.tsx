import type { Metadata } from 'next';
import Link from 'next/link';
import { getPortfolio } from '@/lib/api';
import PortfolioGrid from '@/components/PortfolioGrid';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    "Browse Zoviant Technology's portfolio of web design and development projects. See how we've helped businesses grow with high-performance digital solutions.",
  alternates: { canonical: 'https://zoviant.com/work' },
  openGraph: { title: 'Our Work | Zoviant Technology', url: 'https://zoviant.com/work' },
};

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Portfolio | Zoviant Technology',
  url: 'https://zoviant.com/work',
  description: 'Web design and development projects by Zoviant Technology.',
};

export default async function WorkPage() {
  const portfolio = await getPortfolio();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />

      {/* Page hero */}
      <section
        style={{
          paddingTop: 'calc(var(--header-h) + clamp(3rem, 6vw, 5rem))',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          background: 'var(--color-dark)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <span className="section-eyebrow">Portfolio</span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.03em',
              marginTop: '.75rem',
            }}
          >
            Work We&apos;re{' '}
            <span className="gradient-text">Proud Of</span>
          </h1>
          <p
            style={{
              marginTop: '1rem',
              fontSize: '1.0625rem',
              color: 'rgba(255,255,255,.65)',
              maxWidth: 560,
              marginInline: 'auto',
              marginBottom: '2rem',
            }}
          >
            A selection of projects built for ambitious clients who needed real results — not just a pretty website.
          </p>
          <Link
            href="https://www.zoviant.com/work/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            View Full Portfolio on Zoviant.com →
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section className="section" aria-label="Portfolio projects">
        <div className="container">
          <PortfolioGrid items={portfolio} />
        </div>
      </section>
    </>
  );
}
