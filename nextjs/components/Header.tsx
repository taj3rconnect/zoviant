'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMenu = () => setOpen((v) => !v);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logoLink} aria-label="Zoviant Technology home">
          <span className={styles.logoText}>
            Zoviant<span style={{ color: 'var(--color-orange)' }}>.</span>
          </span>
        </Link>

        <nav
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
          aria-label="Primary navigation"
        >
          <ul className={styles.navMenu}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className={styles.navCta}
                onClick={() => setOpen(false)}
              >
                Get a Quote
              </Link>
            </li>
          </ul>
        </nav>

        <button
          className={styles.toggle}
          onClick={toggleMenu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
        >
          <span className={`${styles.bar} ${open ? styles.barOpen : ''}`} />
          <span className={`${styles.bar} ${open ? styles.barOpen : ''}`} />
          <span className={`${styles.bar} ${open ? styles.barOpen : ''}`} />
        </button>
      </div>
    </header>
  );
}
