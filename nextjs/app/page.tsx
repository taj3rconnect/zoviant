import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import FAQ from '@/components/FAQ';
import PortfolioGrid from '@/components/PortfolioGrid';
import { getPortfolio, getTestimonials } from '@/lib/api';
import styles from './page.module.css';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: 'https://zoviant.com' },
};

const clients = [
  'Acme Corp', 'Horizon Media', 'TechVault', 'Greenfield', 'PinPoint',
  'Northstar', 'CloudBase', 'Vertex Labs', 'Acme Corp', 'Horizon Media',
  'TechVault', 'Greenfield', 'PinPoint', 'Northstar', 'CloudBase', 'Vertex Labs',
];

const processSteps = [
  {
    n: '01',
    title: 'Discover',
    desc: 'We learn your goals, audience, and competitive landscape through deep-dive workshops.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Design',
    desc: 'Wireframes, prototypes, and high-fidelity designs — refined through collaborative feedback loops.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Build',
    desc: 'Clean, scalable code built on modern frameworks with performance and security baked in.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Launch',
    desc: 'Rigorous QA, performance testing, and a smooth handoff — with post-launch support included.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 19-7z" />
      </svg>
    ),
  },
];

const defaultTestimonials = [
  {
    text: 'Zoviant delivered a site that exceeded every benchmark we set. Traffic is up 300% and the UX is flawless.',
    name: 'Sarah Mitchell',
    role: 'CEO, Horizon Media',
  },
  {
    text: "The team's attention to detail and technical depth is unmatched. They didn't just build a website — they built a growth engine.",
    name: 'James Okafor',
    role: 'Founder, TechVault',
  },
  {
    text: 'From strategy to launch in 6 weeks. The new site converts at 4x our old one. Worth every penny.',
    name: 'Priya Chen',
    role: 'CMO, Greenfield',
  },
];

export default async function HomePage() {
  const [portfolio, testimonials] = await Promise.all([
    getPortfolio(),
    getTestimonials(),
  ]);

  const testimonialData =
    testimonials.length > 0
      ? testimonials.slice(0, 3).map((t) => ({
          text: t.content.rendered.replace(/<[^>]+>/g, ''),
          name: t.title.rendered,
          role: t.acf?.role ?? '',
        }))
      : defaultTestimonials;

  return (
    <>
      <Hero />

      {/* Clients marquee */}
      <section className={styles.clients} aria-label="Trusted by">
        <div className="container">
          <p className={styles.clientsLabel}>Trusted by growing businesses</p>
        </div>
        <div className={styles.clientsTrack} aria-hidden="true">
          {clients.map((c, i) => (
            <span key={i} className={styles.clientLogo}>{c}</span>
          ))}
        </div>
      </section>

      {/* Services */}
      <Services />

      {/* About */}
      <section className={`section ${styles.about}`} id="about" aria-labelledby="about-heading">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImgGrid} aria-hidden="true">
              {[
                { label: 'Projects Done', value: '150+' },
                { label: 'Years Experience', value: '8+' },
                { label: 'Client Retention', value: '94%' },
                { label: 'Avg. Speed Score', value: '98' },
              ].map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div>
              <span className="section-eyebrow">About Zoviant</span>
              <h2 className="section-title" id="about-heading">
                A Studio Obsessed with <span className="gradient-text">Results</span>
              </h2>
              <p className={styles.aboutText}>
                We&apos;re a tight-knit team of designers, developers, and strategists who believe great digital work drives real business outcomes. Every project starts with understanding your goals — and ends when those goals are met.
              </p>

              <div className={styles.features}>
                {[
                  { title: 'Performance-First Engineering', desc: 'Every site is built for Core Web Vitals excellence from day one.' },
                  { title: 'SEO & AEO Built In', desc: 'Structured data, semantic HTML, and AI-optimized content strategy.' },
                  { title: 'Transparent Process', desc: 'Regular updates, clear timelines, and no surprise invoices.' },
                ].map((f) => (
                  <div key={f.title} className={styles.feature}>
                    <div className={styles.featureIcon}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <strong>{f.title}</strong>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn btn-primary">
                Work With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`section ${styles.process}`} id="process" aria-labelledby="process-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-eyebrow">How We Work</span>
            <h2 className="section-title" id="process-heading">Our Proven Process</h2>
            <p className="section-subtitle">
              A structured, collaborative approach that delivers on time — every time.
            </p>
          </header>

          <div className={styles.steps}>
            {processSteps.map((step, i) => (
              <>
                <div key={step.n} className={styles.step}>
                  <div className={styles.stepNumber}>{step.n}</div>
                  <div className={styles.stepIcon}>{step.icon}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <div key={`c-${i}`} className={styles.connector} aria-hidden="true" />
                )}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className={`section ${styles.portfolio}`} id="work" aria-labelledby="portfolio-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-eyebrow">Our Work</span>
            <h2 className="section-title" id="portfolio-heading">
              Recent <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              A sample of the work we&apos;re proud to have shipped for our clients.
            </p>
          </header>

          <PortfolioGrid items={portfolio} limit={3} />

          <div className="section-cta">
            <Link href="https://www.zoviant.com/work/" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              View All Work →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`section ${styles.testimonials}`} aria-labelledby="testimonials-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-eyebrow">Client Stories</span>
            <h2 className="section-title" id="testimonials-heading" style={{ color: '#fff' }}>
              What Our Clients Say
            </h2>
          </header>

          <div className={styles.testimonialsGrid}>
            {testimonialData.map((t, i) => (
              <article key={i} className={styles.tCard}>
                <div className={styles.tStars} aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className={styles.tText}>&ldquo;{t.text}&rdquo;</p>
                <footer className={styles.tAuthor}>
                  <div className={styles.tAvatar} aria-hidden="true" />
                  <div>
                    <cite className={styles.tName}>{t.name}</cite>
                    <span className={styles.tRole}>{t.role}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* CTA Banner */}
      <section className={styles.ctaBanner} aria-labelledby="cta-heading">
        <div className={styles.ctaBannerBg} aria-hidden="true" />
        <div className="container">
          <div className={styles.ctaBannerContent}>
            <h2 className={styles.ctaTitle} id="cta-heading">
              Ready to Build Something Great?
            </h2>
            <p className={styles.ctaText}>
              Let&apos;s talk about your project. No sales pitch — just a straight conversation about what you need and how we can help.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className="btn btn-white btn-lg">
                Start Your Project
              </Link>
              <Link href="/work" className="btn btn-ghost-white btn-lg">
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
