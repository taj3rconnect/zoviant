import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPost, getAllPostSlugs } from '@/lib/api';

export const revalidate = 3600;

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Post Not Found' };

  const title = post.title.rendered.replace(/<[^>]+>/g, '');
  const desc =
    post.yoast_head_json?.og_description ??
    post.excerpt.rendered.replace(/<[^>]+>/g, '').trim().slice(0, 160);
  const image =
    post.yoast_head_json?.og_image?.[0]?.url ??
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return {
    title,
    description: desc,
    alternates: { canonical: `https://zoviant.com/blog/${params.slug}` },
    openGraph: {
      title,
      description: desc,
      url: `https://zoviant.com/blog/${params.slug}`,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modified,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const title = post.title.rendered;
  const thumb = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const author = post._embedded?.author?.[0]?.name ?? 'Zoviant Team';
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title.replace(/<[^>]+>/g, ''),
    datePublished: post.date,
    dateModified: post.modified,
    author: { '@type': 'Person', name: author },
    publisher: {
      '@type': 'Organization',
      name: 'Zoviant Technology',
      logo: { '@type': 'ImageObject', url: 'https://zoviant.com/logo.png' },
    },
    ...(thumb ? { image: thumb } : {}),
    url: `https://zoviant.com/blog/${params.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Post hero */}
      <section
        style={{
          paddingTop: 'calc(var(--header-h) + clamp(3rem, 6vw, 5rem))',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          background: 'var(--color-dark)',
        }}
      >
        <div className="container" style={{ maxWidth: 800 }}>
          <Link
            href="/blog"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', color: 'rgba(255,255,255,.55)', fontSize: '.9rem', marginBottom: '2rem' }}
          >
            ← Back to Blog
          </Link>
          <div style={{ fontSize: '.8125rem', color: 'var(--color-orange)', marginBottom: '1rem', display: 'flex', gap: '.75rem' }}>
            <time dateTime={post.date}>{date}</time>
            <span>·</span>
            <span>{author}</span>
          </div>
          <h1
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15 }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </div>
      </section>

      {/* Featured image */}
      {thumb && (
        <div style={{ position: 'relative', aspectRatio: '16/9', maxHeight: 500, overflow: 'hidden' }}>
          <Image
            src={thumb}
            alt={post._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? ''}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}

      {/* Post content */}
      <article className="section">
        <div
          className="container"
          style={{ maxWidth: 800, fontSize: '1.0625rem', lineHeight: 1.8, color: 'var(--color-body)' }}
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>

      {/* CTA */}
      <section
        style={{
          padding: 'clamp(3rem, 6vw, 5rem) 0',
          background: 'var(--color-bg-soft)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-dark)', marginBottom: '1rem' }}
          >
            Ready to grow your business online?
          </h2>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
