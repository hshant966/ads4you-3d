'use client';

import Character3D from '@/components/character/Character3D';

const contacts = [
  {
    name: 'Prashant',
    role: 'Founder & Tech Lead',
    phone: '9767066941',
    wa: 'https://wa.me/919767066941',
    color: '#25D366',
  },
  {
    name: 'Paavani',
    role: 'Founder & Strategy',
    phone: '7799368660',
    wa: 'https://wa.me/917799368660',
    color: '#F4A438',
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        background: 'linear-gradient(180deg, var(--parchment) 0%, #E8D4A8 100%)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div className="section-row" style={{ alignItems: 'center' }}>
        {/* LEFT — waving character */}
        <div className="char-col">
          <Character3D pose="waving" />
          <p style={{
            marginTop: '1rem', textAlign: 'center',
            color: 'var(--text-light)', fontSize: '0.85rem', fontStyle: 'italic',
          }}>
            We respond fast. No bots.
          </p>
        </div>

        {/* RIGHT — contact cards */}
        <div style={{ maxWidth: '560px' }}>
          <p style={{
            color: 'var(--amber-glow)', fontWeight: 700, fontSize: '0.85rem',
            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem',
          }}>Talk to a real human</p>
          <h2 style={{ marginBottom: '0.6rem' }}>Get in Touch</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '0.95rem' }}>
            WhatsApp for fastest replies. Email for detailed queries.
            No forms — no waiting, no bots.
          </p>

          {contacts.map(c => (
            <div
              key={c.name}
              style={{
                background: 'rgba(255,248,238,0.7)',
                border: '2px solid rgba(196,144,87,0.25)',
                borderRadius: '14px',
                padding: '1.5rem',
                marginBottom: '1rem',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 4px 20px rgba(196,144,87,0.15)',
              }}
            >
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--wood-deep)' }}>{c.name}</p>
                <p style={{ color: 'var(--text-light)', fontSize: '0.82rem' }}>{c.role}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={c.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                  style={{
                    background: c.color,
                    color: c.color === '#25D366' ? '#fff' : 'var(--wood-deep)',
                    boxShadow: `0 4px 16px ${c.color}44`,
                    padding: '0.65rem 1.4rem',
                    fontSize: '0.9rem',
                  }}
                >
                  💬 WhatsApp {c.name}
                </a>
                <a
                  href={`tel:+91${c.phone}`}
                  className="btn-cta btn-cta--wood"
                  style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
                >
                  📞 Call
                </a>
              </div>
            </div>
          ))}

          {/* Email */}
          <div style={{
            background: 'rgba(255,248,238,0.7)',
            border: '2px solid rgba(196,144,87,0.25)',
            borderRadius: '14px',
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
            backdropFilter: 'blur(6px)',
          }}>
            <div>
              <p style={{ fontWeight: 700, color: 'var(--wood-deep)' }}>Email</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>ads4you@zohomail.com</p>
            </div>
            <a
              href="mailto:ads4you@zohomail.com"
              className="btn-cta btn-cta--wood"
              style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
            >
              ✉️ Send Email
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        paddingTop: '3rem',
        borderTop: '1px solid rgba(196,144,87,0.25)',
        marginTop: '3rem',
        color: 'var(--text-light)',
        fontSize: '0.82rem',
      }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--wood-mid)', marginBottom: '0.4rem' }}>
          Ads<span style={{ color: 'var(--amber-glow)' }}>4</span>you
        </p>
        <p>© {new Date().getFullYear()} Ads4you · You name it, we build it.</p>
      </div>
    </section>
  );
}
