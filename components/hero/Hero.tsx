'use client';

import { useEffect, useRef } from 'react';
import Character3D from '@/components/character/Character3D';

export default function Hero() {
  const tagRef = useRef<HTMLParagraphElement>(null);
  const h1Ref  = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsapModule: typeof import('@/lib/gsap') | null = null;
    import('@/lib/gsap').then(m => {
      gsapModule = m;
      m.registerGSAP();
      const tl = m.gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from(h1Ref.current, { y: 40, opacity: 0, duration: 0.8 })
        .from(subRef.current, { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from(ctaRef.current, { y: 16, opacity: 0, duration: 0.5 }, '-=0.3');
    });
    return () => { gsapModule = null; };
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100dvh',
        paddingTop: 'clamp(5rem,10vh,8rem)',
        background: 'linear-gradient(135deg, var(--cream) 0%, var(--parchment) 50%, #F0D9AE 100%)',
      }}
    >
      <div className="section-row" style={{ alignItems: 'center' }}>
        {/* LEFT — character */}
        <div className="char-col">
          <Character3D pose="hero" />
          {/* Signboard */}
          <div
            style={{
              marginTop: '1.2rem',
              background: 'linear-gradient(160deg, #C8955A 0%, #8B5E3C 100%)',
              border: '3px solid #5C3A1E',
              borderRadius: '8px',
              padding: '0.8rem 1.4rem',
              boxShadow: '0 6px 24px rgba(92,58,30,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
              textAlign: 'center',
              maxWidth: '240px',
              position: 'relative',
            }}
          >
            {/* Rope holes */}
            <span style={{
              position: 'absolute', top: '-14px', left: '30px',
              width: '6px', height: '20px', background: '#5C3A1E', borderRadius: '3px',
            }}/>
            <span style={{
              position: 'absolute', top: '-14px', right: '30px',
              width: '6px', height: '20px', background: '#5C3A1E', borderRadius: '3px',
            }}/>
            {/* Wood grain lines */}
            {[0,1,2,3].map(i => (
              <span key={i} style={{
                position: 'absolute',
                top: `${20 + i*18}%`, left: '8%', right: '8%',
                height: '1px', background: 'rgba(92,58,30,0.15)',
                display: 'block', pointerEvents: 'none',
              }}/>
            ))}
            <p
              ref={tagRef}
              style={{
                color: '#FFF8EE',
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 'clamp(0.85rem,1.4vw,1.05rem)',
                lineHeight: 1.3,
                textShadow: '0 1px 3px rgba(0,0,0,0.4)',
                position: 'relative',
                zIndex: 1,
              }}
            >
              &ldquo;You name it,<br/>we build it&rdquo;
            </p>
          </div>
        </div>

        {/* RIGHT — headline + CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '640px' }}>
          <div>
            <p style={{
              color: 'var(--amber-glow)', fontWeight: 700, fontSize: '0.9rem',
              letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem',
            }}>
              AI · Tech · Growth
            </p>
            <h1 ref={h1Ref}>
              We Build Things<br/>
              <span style={{ color: 'var(--amber-glow)' }}>That Work</span>
            </h1>
          </div>
          <p
            ref={subRef}
            style={{
              fontSize: 'clamp(1rem,1.6vw,1.25rem)',
              color: 'var(--text-mid)',
              maxWidth: '480px',
              lineHeight: 1.7,
            }}
          >
            Ads<strong>4</strong>you delivers websites, AI automation, custom software, and
            growth strategy — for <em>anyone</em> who needs tech to grow their business.
          </p>
          <div ref={ctaRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/919767066941"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta btn-cta--green"
            >
              💬 WhatsApp Prashant
            </a>
            <a
              href="mailto:ads4you@zohomail.com"
              className="btn-cta btn-cta--wood"
            >
              ✉️ Send Email
            </a>
          </div>
          {/* Trust bar */}
          <div style={{
            display: 'flex', gap: '2rem', flexWrap: 'wrap',
            paddingTop: '0.5rem', borderTop: '1px solid rgba(196,144,87,0.3)',
          }}>
            {[
              { n: '6+', l: 'Projects shipped' },
              { n: '100%', l: 'Client-specific builds' },
              { n: '0₹', l: 'Bootstrap options' },
            ].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--wood-mid)', fontFamily: 'var(--font-display)' }}>{n}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
