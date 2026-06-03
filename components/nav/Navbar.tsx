'use client';

import Link from 'next/link';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem clamp(1.5rem,5vw,6rem)',
        background: 'rgba(255,248,238,0.82)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(196,144,87,0.18)',
      }}
    >
      <Link href="/" style={{ textDecoration: 'none' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.6rem',
            fontWeight: 900,
            color: 'var(--wood-deep)',
            letterSpacing: '-0.02em',
          }}
        >
          Ads<span style={{ color: 'var(--amber-glow)' }}>4</span>you
        </span>
      </Link>
      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {navLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            style={{
              color: 'var(--wood-dark)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--amber-glow)')}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--wood-dark)')}
          >
            {label}
          </a>
        ))}
        <a
          href="https://wa.me/919767066941"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta btn-cta--green"
          style={{ padding: '0.5rem 1.2rem', fontSize: '0.88rem' }}
        >
          💬 WhatsApp
        </a>
      </nav>
    </header>
  );
}
