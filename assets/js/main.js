/**
 * Zoviant Technology — Main JS
 */
(function () {
  'use strict';

  // ── Sticky Header ──────────────────────────────────
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile Menu ────────────────────────────────────
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav    = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  // ── Scroll-Reveal (Intersection Observer) ─────────
  const revealEls = document.querySelectorAll(
    '.service-card, .about-stat-card, .portfolio-card, .testimonial-card, .faq-item, .process-step, .about-feature'
  );
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealCSS = document.createElement('style');
    revealCSS.textContent = `
      .reveal { opacity: 0; transform: translateY(28px); transition: opacity .55s cubic-bezier(.4,0,.2,1), transform .55s cubic-bezier(.4,0,.2,1); }
      .reveal.is-visible { opacity: 1; transform: none; }
    `;
    document.head.appendChild(revealCSS);

    revealEls.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => io.observe(el));
  }

  // ── Hero Typing Effect ─────────────────────────────
  const typingEl = document.querySelector('.hero-heading .gradient-text');
  if (typingEl) {
    const words = ['Experiences', 'Solutions', 'Strategies', 'Results'];
    let wi = 0;
    let ci = 0;
    let deleting = false;

    function type() {
      const word = words[wi];
      if (!deleting) {
        typingEl.textContent = word.slice(0, ++ci);
        if (ci === word.length) { deleting = true; setTimeout(type, 2200); return; }
      } else {
        typingEl.textContent = word.slice(0, --ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      setTimeout(type, deleting ? 60 : 90);
    }

    // Only animate if prefers-reduced-motion is not set
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(type, 2000);
    }
  }

  // ── Clients Marquee: Duplicate for seamless loop ───
  const track = document.querySelector('.clients-track');
  if (track) {
    const items = track.innerHTML;
    track.innerHTML = items + items; // duplicate for infinite scroll
  }

  // ── Smooth Anchor Scroll ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 76;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth',
      });
    });
  });

  // ── Active Nav Highlight ───────────────────────────
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-menu a');
  if (sections.length && navLinks.length) {
    const highlight = () => {
      const scrollY = window.scrollY + 120;
      sections.forEach(sec => {
        if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
          navLinks.forEach(l => l.classList.remove('current'));
          const link = document.querySelector(`.nav-menu a[href="#${sec.id}"]`);
          if (link) link.classList.add('current');
        }
      });
    };
    window.addEventListener('scroll', highlight, { passive: true });
  }

  // ── Counter Animation ──────────────────────────────
  const counters = document.querySelectorAll('.about-stat-card strong, .trust-item');
  if ('IntersectionObserver' in window && counters.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el  = entry.target;
        const txt = el.textContent;
        const num = parseFloat(txt.replace(/[^0-9.]/g, ''));
        if (isNaN(num) || num === 0) return;
        const suffix = txt.replace(/[0-9.]/g, '');
        let start   = 0;
        const step  = num / 50;
        const timer = setInterval(() => {
          start = Math.min(start + step, num);
          el.textContent = (Number.isInteger(num) ? Math.round(start) : start.toFixed(1)) + suffix;
          if (start >= num) clearInterval(timer);
        }, 30);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => io.observe(el));
  }

})();
