'use client';

import { useState } from 'react';

interface FAQItem {
  q: string;
  a: string;
}

const defaultFaqs: FAQItem[] = [
  {
    q: 'How long does a website project take?',
    a: 'Most projects take 4–8 weeks from kickoff to launch. A simple brochure site can be done in 2–3 weeks, while complex web apps or e-commerce platforms may take 10–16 weeks. We provide a detailed timeline after our discovery call.',
  },
  {
    q: 'What does a typical project cost?',
    a: 'Project investment depends on scope, complexity, and features. Marketing websites typically start at $3,500, e-commerce stores at $6,500, and custom web apps from $12,000. We provide transparent, itemized quotes with no hidden fees.',
  },
  {
    q: 'Do you work with businesses outside your local area?',
    a: "Absolutely. We work with clients across the US, Canada, UK, and Australia — all remotely. Our process is fully optimized for distributed collaboration using Notion, Figma, Loom, and Slack.",
  },
  {
    q: 'Will my website rank on Google?',
    a: 'Every site we build is technically SEO-optimized out of the box — fast load times, clean semantics, structured data, and proper meta setup. We also offer ongoing SEO services to build authority and rankings over time.',
  },
  {
    q: 'What happens after launch?',
    a: 'We offer maintenance retainers that include security updates, performance monitoring, content changes, and priority support. Even without a retainer, we provide 30 days of post-launch support to ensure everything runs smoothly.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: "Yes — redesigns are one of our specialties. We start with a full audit of your current site's performance, UX, and SEO, then build a new site that solves the identified problems while preserving any existing SEO equity.",
  },
];

interface FAQProps {
  items?: FAQItem[];
}

const faqSchema = (items: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export default function FAQ({ items = defaultFaqs }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="section section-faq" id="faq" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(items)) }}
      />

      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">FAQ</span>
          <h2 className="section-title" id="faq-heading">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about working with Zoviant Technology.
          </p>
        </header>

        <div
          style={{
            maxWidth: 760,
            marginInline: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '.75rem',
          }}
        >
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                style={{
                  background: 'var(--color-bg)',
                  border: `1px solid ${isOpen ? 'var(--color-orange)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: isOpen ? 'var(--shadow-md)' : 'none',
                  transition: 'all var(--transition)',
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-head)',
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: 'var(--color-dark)',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'left',
                  }}
                >
                  {item.q}
                  <span
                    style={{
                      fontSize: '1.25rem',
                      color: 'var(--color-orange)',
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(45deg)' : 'none',
                      transition: 'transform var(--transition)',
                      lineHeight: 1,
                    }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: '0 1.5rem 1.25rem' }}>
                    <p
                      style={{
                        fontSize: '.9375rem',
                        color: 'var(--color-body)',
                        lineHeight: 1.75,
                      }}
                    >
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
