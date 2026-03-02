import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPortfolioItem, getAllPortfolioSlugs } from '@/lib/api';

export const revalidate = 3600;

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = await getAllPortfolioSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getPortfolioItem(params.slug);
  if (!item) return { title: 'Project Not Found' };

  const title = item.title.rendered;
  const desc = item.excerpt.rendered.replace(/<[^>]+>/g, '').trim();

  return {
    title,
    description: desc,
    alternates: { canonical: `https://zoviant.com/work/${params.slug}` },
    openGraph: {
      title,
      description: desc,
      url: `https://zoviant.com/work/${params.slug}`,
    },
  };
}

export default async function WorkItemPage({ params }: Props) {
  const item = await getPortfolioItem(params.slug);
  if (!item) notFound();

  const thumb = item._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const title = item.title.rendered;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    url: `https://zoviant.com/work/${params.slug}`,
    creator: { '@type': 'Organization', name: 'Zoviant Technology' },
    description: item.excerpt.rendered.replace(/<[^>]+>/g, '').trim(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section
        style={{
          paddingTop: 'calc(var(--header-h) + clamp(3rem, 6vw, 5rem))',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          background: 'var(--color-dark)',
        }}
      >
        <div className="container">
          <Link
            href="/work"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '.5rem',
              color: 'rgba(255,255,255,.55)',
              fontSize: '.9rem',
              marginBottom: '2rem',
              transition: 'color var(--transition)',
            }}
          >
            ← Back to Work
          </Link>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.03em',
              marginBottom: '1rem',
            }}
            dangerouslySetInnerHTML={{ __html: title }}
          />

          {item.acf && (
            <div
              style={{
                display: 'flex',
                gap: '2rem',
                flexWrap: 'wrap',
                marginTop: '1.5rem',
              }}
            >
              {item.acf.client && (
                <div>
                  <span style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: '.25rem' }}>Client</span>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{item.acf.client}</span>
                </div>
              )}
              {item.acf.services && (
                <div>
                  <span style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: '.25rem' }}>Services</span>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{item.acf.services}</span>
                </div>
              )}
              {item.acf.year && (
                <div>
                  <span style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: '.25rem' }}>Year</span>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{item.acf.year}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Featured image */}
      {thumb && (
        <div style={{ position: 'relative', aspectRatio: '16/9', maxHeight: 600, overflow: 'hidden' }}>
          <Image
            src={thumb}
            alt={title}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}

      {/* Content */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div
            style={{ fontSize: '1.0625rem', lineHeight: 1.8, color: 'var(--color-body)' }}
            dangerouslySetInnerHTML={{ __html: item.content.rendered }}
          />

          {item.acf?.url && (
            <a
              href={item.acf.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ marginTop: '2.5rem' }}
            >
              Visit Live Site →
            </a>
          )}
        </div>
      </section>
    </>
  );
}
