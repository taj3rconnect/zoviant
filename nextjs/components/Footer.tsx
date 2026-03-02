import Link from 'next/link';
import styles from './Footer.module.css';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={`container ${styles.grid}`}>
          {/* Brand */}
          <div className={styles.brand}>
            <span className={styles.logoText}>
              Zoviant<span style={{ color: 'var(--color-orange)' }}>.</span>
            </span>
            <span className={styles.tagline}>Technology Studio</span>
            <p className={styles.about}>
              We build high-performance websites and digital experiences that drive real business growth. From strategy to launch and beyond.
            </p>
            <div className={styles.social}>
              {[
                { href: 'https://twitter.com/zoviant', label: 'Twitter', icon: 'X' },
                { href: 'https://linkedin.com/company/zoviant', label: 'LinkedIn', icon: 'in' },
                { href: 'https://github.com/zoviant', label: 'GitHub', icon: 'GH' },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className={styles.socialLink}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span style={{ fontSize: '.75rem', fontWeight: 700 }}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className={styles.colHeading}>Services</p>
            <ul className={styles.links}>
              {['Web Design', 'Web Development', 'SEO & AEO', 'E-Commerce', 'Branding'].map((s) => (
                <li key={s}>
                  <Link href="/contact">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className={styles.colHeading}>Company</p>
            <ul className={styles.links}>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className={styles.colHeading}>Get in Touch</p>
            <div className={styles.contact}>
              <div className={styles.contactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:hello@zoviant.com">hello@zoviant.com</a>
              </div>
              <div className={styles.contactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </div>
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <Link href="/contact" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            &copy; {year}{' '}
            <Link href="/">Zoviant Technology</Link>. All rights reserved.
          </p>
          <nav className={styles.legal} aria-label="Legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
