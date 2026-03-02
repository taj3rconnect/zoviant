import Link from 'next/link';
import styles from './Hero.module.css';

const trustItems = [
  'Results-Driven',
  'Fast Delivery',
  '5-Star Rated',
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb1}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb2}`} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Content */}
        <div>
          <span className={styles.eyebrow}>Web Design & Development</span>

          <h1 className={styles.heading}>
            We Build Websites That{' '}
            <span className="gradient-text">Drive Results</span>
          </h1>

          <p className={styles.subtext}>
            Zoviant Technology crafts high-performance digital experiences — from blazing-fast websites to complex web apps — engineered to grow your business.
          </p>

          <div className={styles.actions}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start Your Project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link href="/work" className="btn btn-ghost btn-lg">
              View Our Work
            </Link>
          </div>

          <div className={styles.trust}>
            {trustItems.map((item) => (
              <div key={item} className={styles.trustItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Floating cards visual */}
        <div className={styles.visual} aria-hidden="true">
          {/* Top-left badge */}
          <div className={`${styles.card} ${styles.cardBadge} ${styles.cardTL}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Project Delivered On Time
          </div>

          {/* Main dashboard card */}
          <div className={`${styles.card} ${styles.cardMain}`}>
            <div className={styles.dot} style={{ background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
            <p className={styles.cardLabel}>Performance Overview</p>
            <div className={styles.metric}>
              <span>Page Speed</span>
              <span>98</span>
            </div>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: '98%' }} />
            </div>
            <div className={styles.metric}>
              <span>Conversions</span>
              <span>+240%</span>
            </div>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: '78%' }} />
            </div>
            <div className={styles.metric}>
              <span>SEO Score</span>
              <span>100</span>
            </div>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: '100%' }} />
            </div>
          </div>

          {/* Bottom-right badge */}
          <div className={`${styles.card} ${styles.cardBadge} ${styles.cardBR}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            5-Star Client Rating
          </div>
        </div>
      </div>

      {/* Wave transition */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--color-bg)" />
        </svg>
      </div>
    </section>
  );
}
