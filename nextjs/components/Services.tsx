import Link from 'next/link';

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    color: 'orange',
    title: 'Web Design',
    desc: 'Stunning, conversion-focused designs built on deep UX research. Every pixel serves a purpose — to engage visitors and turn them into customers.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    color: 'blue',
    title: 'Web Development',
    desc: 'Clean, scalable code built on modern frameworks. Lightning-fast performance, bulletproof security, and seamless integrations — engineered for growth.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    color: 'orange',
    title: 'SEO & AEO',
    desc: 'Dominate search results and AI-generated answers. We optimize your content for both Google and LLMs — so you get found wherever people are searching.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
    color: 'blue',
    title: 'E-Commerce',
    desc: 'Frictionless shopping experiences that maximize revenue. Custom WooCommerce & Shopify stores built to convert browsers into buyers at scale.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    color: 'orange',
    title: 'Maintenance & Support',
    desc: 'Your site, always at peak performance. Security updates, speed optimization, content changes, and 24/7 monitoring — so you can focus on running your business.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    color: 'blue',
    title: 'Branding & Identity',
    desc: 'A brand that commands attention. Logo, color system, typography, and brand guidelines — everything you need to stand out in a crowded market.',
  },
];

export default function Services() {
  return (
    <section className="section section-services" id="services" aria-labelledby="services-heading">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">What We Do</span>
          <h2 className="section-title" id="services-heading">
            Services Built for <span className="gradient-text">Growth</span>
          </h2>
          <p className="section-subtitle">
            From initial concept to post-launch optimization, we handle every aspect of your digital presence with precision and expertise.
          </p>
        </header>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((svc) => (
            <article
              key={svc.title}
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                transition: 'all var(--transition)',
              }}
              className="service-card"
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                  background:
                    svc.color === 'orange'
                      ? 'var(--color-orange-light)'
                      : 'rgba(0,137,247,.1)',
                  color:
                    svc.color === 'orange'
                      ? 'var(--color-orange)'
                      : 'var(--color-blue)',
                }}
              >
                {svc.icon}
              </div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-dark)', marginBottom: '.75rem' }}>
                {svc.title}
              </h3>
              <p style={{ fontSize: '.9375rem', color: 'var(--color-body)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {svc.desc}
              </p>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '.375rem',
                  fontFamily: 'var(--font-head)',
                  fontWeight: 600,
                  fontSize: '.9rem',
                  color: 'var(--color-orange)',
                }}
              >
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
