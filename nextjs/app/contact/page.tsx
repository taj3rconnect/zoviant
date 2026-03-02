'use client';

import { useState, type FormEvent } from 'react';

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Zoviant Technology',
  url: 'https://zoviant.com/contact',
  mainEntity: {
    '@type': 'Organization',
    name: 'Zoviant Technology',
    email: 'hello@zoviant.com',
  },
};

interface FormState {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}

const budgets = [
  'Under $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', company: '', budget: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Submits to WordPress Contact Form 7 or similar endpoint
      const wpUrl = process.env.NEXT_PUBLIC_WP_URL ?? 'https://cms.zoviant.com';
      const res = await fetch(`${wpUrl}/wp-json/contact-form-7/v1/contact-forms/1/feedback`, {
        method: 'POST',
        body: (() => {
          const fd = new FormData();
          fd.append('your-name', form.name);
          fd.append('your-email', form.email);
          fd.append('your-company', form.company);
          fd.append('your-budget', form.budget);
          fd.append('your-message', form.message);
          return fd;
        })(),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', budget: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '.75rem 1rem',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    fontSize: '1rem',
    fontFamily: 'var(--font-body)',
    color: 'var(--color-dark)',
    background: 'var(--color-bg)',
    transition: 'border-color var(--transition)',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-head)',
    fontWeight: 600,
    fontSize: '.9rem',
    color: 'var(--color-dark)',
    marginBottom: '.5rem',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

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
          <span className="section-eyebrow">Contact</span>
          <h1
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', marginTop: '.75rem' }}
          >
            Let&apos;s Build Something <span className="gradient-text">Great</span>
          </h1>
          <p style={{ marginTop: '1rem', fontSize: '1.0625rem', color: 'rgba(255,255,255,.65)', maxWidth: 520, marginInline: 'auto' }}>
            Tell us about your project and we&apos;ll get back to you within one business day.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 420px',
              gap: '4rem',
              alignItems: 'start',
            }}
          >
            {/* Form */}
            <div
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(1.5rem, 4vw, 3rem)',
              }}
            >
              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-dark)', marginBottom: '.75rem' }}>
                    Message Sent!
                  </h2>
                  <p style={{ color: 'var(--color-muted)' }}>
                    We&apos;ll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label htmlFor="name" style={labelStyle}>Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        style={inputStyle}
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" style={labelStyle}>Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        style={inputStyle}
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label htmlFor="company" style={labelStyle}>Company</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        style={inputStyle}
                        placeholder="Acme Inc."
                      />
                    </div>
                    <div>
                      <label htmlFor="budget" style={labelStyle}>Budget Range</label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        style={inputStyle}
                      >
                        <option value="">Select a range</option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label htmlFor="message" style={labelStyle}>Tell us about your project *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      style={{ ...inputStyle, resize: 'vertical' }}
                      placeholder="What are you building? What problem are you solving? Any specific goals or deadlines?"
                    />
                  </div>

                  {status === 'error' && (
                    <p style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '.9rem' }}>
                      Something went wrong. Please email us directly at{' '}
                      <a href="mailto:hello@zoviant.com" style={{ color: 'var(--color-orange)' }}>
                        hello@zoviant.com
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact info sidebar */}
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-dark)', marginBottom: '1.5rem' }}>
                Get in Touch
              </h2>

              {[
                {
                  label: 'Email',
                  value: 'hello@zoviant.com',
                  href: 'mailto:hello@zoviant.com',
                },
                {
                  label: 'Phone',
                  value: '+1 (555) 123-4567',
                  href: 'tel:+15551234567',
                },
              ].map((item) => (
                <div key={item.label} style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--color-muted)', marginBottom: '.375rem' }}>
                    {item.label}
                  </p>
                  <a
                    href={item.href}
                    style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-dark)', transition: 'color var(--transition)' }}
                  >
                    {item.value}
                  </a>
                </div>
              ))}

              <div
                style={{
                  background: 'var(--color-bg-soft)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                  marginTop: '2rem',
                }}
              >
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-dark)', marginBottom: '.75rem' }}>
                  What to expect
                </h3>
                {[
                  'Response within 1 business day',
                  'No-pressure discovery call',
                  'Transparent, itemized quote',
                  'Clear timeline from day one',
                ].map((item) => (
                  <div key={item} style={{ display: 'flex', gap: '.625rem', alignItems: 'center', marginBottom: '.625rem', fontSize: '.9375rem', color: 'var(--color-body)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
