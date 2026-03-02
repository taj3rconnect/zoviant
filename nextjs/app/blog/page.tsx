import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getPosts } from '@/lib/api';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Web design, development, and digital marketing insights from the Zoviant Technology team.',
  alternates: { canonical: 'https://zoviant.com/blog' },
  openGraph: { title: 'Blog | Zoviant Technology', url: 'https://zoviant.com/blog' },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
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
          <span className="section-eyebrow">Blog</span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.03em',
              marginTop: '.75rem',
            }}
          >
            Insights & <span className="gradient-text">Resources</span>
          </h1>
          <p
            style={{
              marginTop: '1rem',
              fontSize: '1.0625rem',
              color: 'rgba(255,255,255,.65)',
              maxWidth: 560,
              marginInline: 'auto',
            }}
          >
            Practical guides on web design, SEO, performance, and growing your business online.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section">
        <div className="container">
          {posts.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-muted)', fontSize: '1.0625rem' }}>
              Posts are coming soon — check back shortly.
            </p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '2rem',
              }}
            >
              {posts.map((post) => {
                const thumb = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
                const author = post._embedded?.author?.[0]?.name ?? 'Zoviant Team';
                const date = new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric',
                });

                return (
                  <article
                    key={post.id}
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      transition: 'all var(--transition)',
                    }}
                  >
                    {thumb && (
                      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                        <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                          <Image
                            src={thumb}
                            alt={post._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? post.title.rendered}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      </Link>
                    )}
                    <div style={{ padding: '1.5rem' }}>
                      <div
                        style={{
                          fontSize: '.8125rem',
                          color: 'var(--color-muted)',
                          marginBottom: '.75rem',
                          display: 'flex',
                          gap: '.75rem',
                          alignItems: 'center',
                        }}
                      >
                        <time dateTime={post.date}>{date}</time>
                        <span>·</span>
                        <span>{author}</span>
                      </div>
                      <h2
                        style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-dark)', marginBottom: '.75rem', lineHeight: 1.3 }}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          style={{ transition: 'color var(--transition)' }}
                          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                        />
                      </h2>
                      <div
                        style={{ fontSize: '.9375rem', color: 'var(--color-body)', lineHeight: 1.7 }}
                        dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                      />
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '.375rem',
                          fontFamily: 'var(--font-head)',
                          fontWeight: 600,
                          fontSize: '.875rem',
                          color: 'var(--color-orange)',
                          marginTop: '1rem',
                        }}
                      >
                        Read More →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
