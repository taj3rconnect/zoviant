import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-dark)',
        textAlign: 'center',
        padding: 'var(--container-pad)',
      }}
    >
      <div>
        <p
          style={{
            fontFamily: 'var(--font-head)',
            fontSize: '8rem',
            fontWeight: 900,
            lineHeight: 1,
            color: 'var(--color-orange)',
            marginBottom: '1rem',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800,
            color: '#fff',
            marginBottom: '1rem',
          }}
        >
          Page Not Found
        </h1>
        <p style={{ color: 'rgba(255,255,255,.6)', marginBottom: '2.5rem', maxWidth: '440px' }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary btn-lg">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
