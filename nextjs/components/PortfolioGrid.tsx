import Link from 'next/link';
import Image from 'next/image';
import type { WPPortfolioItem } from '@/lib/api';

const BASE = 'https://www.zoviant.com/wp-content/uploads';

export const staticProjects = [
  {
    title: 'TalentHub WorldWide',
    excerpt: 'Recruitment platform connecting global talent with world-class companies.',
    image: `${BASE}/2014/12/telenthub-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/talenthub-worldwide/',
    category: 'Web Design',
  },
  {
    title: 'Navitas Systems',
    excerpt: 'Corporate website for a leading renewable energy technology firm.',
    image: `${BASE}/2014/12/navitas-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/navitas-systems/',
    category: 'Web Design',
  },
  {
    title: 'OrganicXP',
    excerpt: 'E-commerce & brand identity for a premium organic supplements brand.',
    image: `${BASE}/2014/12/organic-xp-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/organicxp/',
    category: 'E-Commerce',
  },
  {
    title: 'Premier Profiling',
    excerpt: 'Professional profiling & HR assessment platform with bespoke UX.',
    image: `${BASE}/2014/12/premier-profiling-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/premier-profiling/',
    category: 'Applications',
  },
  {
    title: 'Rochester Global Ltd.',
    excerpt: 'International financial services firm — clean corporate web presence.',
    image: `${BASE}/2014/12/rochestor-global-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/rochester-global-ltd/',
    category: 'Web Design',
  },
  {
    title: 'Avantaj Tours',
    excerpt: 'Modern travel booking site with custom itinerary and tour management.',
    image: `${BASE}/2015/01/avantaj-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/avantaj-tours/',
    category: 'CMS',
  },
  {
    title: 'Bloom Consulting',
    excerpt: 'Boutique consulting brand identity and marketing website.',
    image: `${BASE}/2015/01/bloom-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/bloom-consulting/',
    category: 'Brand Identity',
  },
  {
    title: 'The Wales Associates',
    excerpt: 'Legal services firm website focused on trust and conversion.',
    image: `${BASE}/2014/12/my-walsh-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/the-wales-associates/',
    category: 'Web Design',
  },
  {
    title: 'Tristan & Cervantes',
    excerpt: 'Creative agency portfolio showcasing bespoke design work.',
    image: `${BASE}/2014/12/tristan-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/tristan-cervantes/',
    category: 'Brand Identity',
  },
  {
    title: 'Carbon View',
    excerpt: 'Carbon tracking SaaS dashboard with multi-user login and analytics.',
    image: `${BASE}/2014/12/carbon-view-login.png`,
    href: 'https://www.zoviant.com/portfolio-item/carbon-view/',
    category: 'Applications',
  },
  {
    title: 'Marlin Realty',
    excerpt: 'Real estate platform with property search, maps, and agent profiles.',
    image: `${BASE}/2014/12/rochestor-global-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/marlin-realty/',
    category: 'Web Design',
  },
  {
    title: 'Gourmet Gorilla',
    excerpt: 'Food delivery branding and e-commerce ordering system.',
    image: `${BASE}/2015/01/bloom-960x750.jpg`,
    href: 'https://www.zoviant.com/portfolio-item/gourmet-gorilla/',
    category: 'E-Commerce',
  },
];

interface Props {
  items?: WPPortfolioItem[];
  limit?: number;
}

export default function PortfolioGrid({ items, limit }: Props) {
  const useWP = items && items.length > 0;
  const displayItems = useWP
    ? (limit ? items.slice(0, limit) : items)
    : (limit ? staticProjects.slice(0, limit) : staticProjects);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}
    >
      {displayItems.map((item) => {
        const isWP = 'id' in item;
        const title = isWP ? item.title.rendered : (item as typeof staticProjects[0]).title;
        const excerpt = isWP
          ? item.excerpt.rendered.replace(/<[^>]+>/g, '').trim()
          : (item as typeof staticProjects[0]).excerpt;
        const href = isWP ? `/work/${item.slug}` : (item as typeof staticProjects[0]).href;
        const image = isWP
          ? item._embedded?.['wp:featuredmedia']?.[0]?.source_url
          : (item as typeof staticProjects[0]).image;
        const altText = isWP
          ? (item._embedded?.['wp:featuredmedia']?.[0]?.alt_text || title)
          : title;
        const isExternal = href.startsWith('http');

        return (
          <article
            key={title}
            className="portfolio-card"
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'var(--color-bg)',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all var(--transition)',
            }}
          >
            <Link
              href={href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              style={{ display: 'block' }}
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '960/750',
                  overflow: 'hidden',
                  background: 'var(--color-dark-3)',
                }}
              >
                {image ? (
                  <Image
                    src={image}
                    alt={altText}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover', transition: 'transform var(--transition-slow)' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(135deg, var(--color-dark-2), var(--color-dark-3))',
                    }}
                  />
                )}
                {/* Hover overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(249,130,28,.85)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity var(--transition)',
                  }}
                  className="portfolio-overlay"
                >
                  <span
                    style={{
                      color: '#fff',
                      fontFamily: 'var(--font-head)',
                      fontWeight: 700,
                      fontSize: '1rem',
                    }}
                  >
                    View Project →
                  </span>
                </div>
              </div>
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <h3
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--color-dark)',
                    marginBottom: '.25rem',
                  }}
                  dangerouslySetInnerHTML={{ __html: title }}
                />
                <p style={{ fontSize: '.875rem', color: 'var(--color-muted)' }}>{excerpt}</p>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
