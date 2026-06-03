'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from '@/data/projects';

export default function TreasureChestSection() {
  const chestRef  = useRef<HTMLDivElement>(null);
  const cardsRef  = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let st: { kill: () => void } | null = null;

    import('@/lib/gsap').then(({ gsap, ScrollTrigger, registerGSAP }) => {
      registerGSAP();

      st = ScrollTrigger.create({
        trigger: chestRef.current,
        start: 'top 60%',
        end: 'bottom 30%',
        onEnter: () => {
          setIsOpen(true);
          if (cardsRef.current) {
            gsap.from(Array.from(cardsRef.current.children), {
              y: 40, opacity: 0, duration: 0.5,
              stagger: 0.1, ease: 'back.out(1.4)',
              delay: 0.3,
            });
          }
        },
        onLeave: () => setIsOpen(false),
        onEnterBack: () => setIsOpen(true),
        onLeaveBack: () => setIsOpen(false),
      });
    });

    return () => st?.kill();
  }, []);

  return (
    <section
      id="projects"
      style={{
        background: 'linear-gradient(180deg, var(--cream) 0%, #F0D9AE 60%, var(--parchment) 100%)',
        padding: 'var(--section-gap) clamp(1.5rem,5vw,6rem)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{
            color: 'var(--amber-glow)', fontWeight: 700, fontSize: '0.85rem',
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>Real work shipped</p>
          <h2>Open the Treasure Chest</h2>
          <p style={{ color: 'var(--text-light)', marginTop: '0.4rem', fontSize: '0.95rem' }}>
            Every project inside is live.
          </p>
        </div>

        {/* Chest SVG */}
        <div ref={chestRef} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <div style={{ position: 'relative', width: '220px', height: '180px', cursor: 'pointer' }}
               onClick={() => setIsOpen(p => !p)}>
            {/* Chest body */}
            <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" width="220" height="180">
              {/* Body */}
              <rect x="10" y="90" width="200" height="80" rx="8" fill="#8B5E3C" stroke="#5C3A1E" strokeWidth="3"/>
              {/* Body wood grain */}
              <line x1="10" y1="115" x2="210" y2="115" stroke="#5C3A1E" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.4"/>
              <line x1="10" y1="140" x2="210" y2="140" stroke="#5C3A1E" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.4"/>
              {/* Gold band */}
              <rect x="10" y="120" width="200" height="14" fill="#F4A438" opacity="0.7"/>
              {/* Lock */}
              <rect x="96" y="116" width="28" height="22" rx="5" fill="#DEB887" stroke="#8B5E3C" strokeWidth="2"/>
              <circle cx="110" cy="122" r="5" fill="#8B5E3C"/>
              <rect x="107" y="124" width="6" height="8" rx="2" fill="#8B5E3C"/>
              {/* Legs */}
              <rect x="18" y="165" width="16" height="12" rx="4" fill="#5C3A1E"/>
              <rect x="186" y="165" width="16" height="12" rx="4" fill="#5C3A1E"/>

              {/* LID — rotates open */}
              <g
                style={{
                  transform: isOpen ? 'rotate(-48deg)' : 'rotate(0deg)',
                  transformOrigin: '110px 92px',
                  transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              >
                <rect x="10" y="40" width="200" height="54" rx="8" fill="#C8955A" stroke="#5C3A1E" strokeWidth="3"/>
                {/* Lid grain */}
                <line x1="10" y1="58" x2="210" y2="58" stroke="#5C3A1E" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.35"/>
                <line x1="10" y1="76" x2="210" y2="76" stroke="#5C3A1E" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.35"/>
                {/* Gold trim */}
                <rect x="10" y="87" width="200" height="8" fill="#F4A438" opacity="0.6"/>
                {/* Shells on lid */}
                <ellipse cx="40" cy="60" rx="10" ry="7" fill="#F7F1E8" stroke="#DEB887" strokeWidth="1.5"/>
                <ellipse cx="180" cy="60" rx="10" ry="7" fill="#F7F1E8" stroke="#DEB887" strokeWidth="1.5"/>
                <ellipse cx="110" cy="55" rx="8" ry="5" fill="#F7F1E8" stroke="#DEB887" strokeWidth="1.5"/>
              </g>

              {/* Glow when open */}
              {isOpen && (
                <ellipse cx="110" cy="130" rx="70" ry="30" fill="#F4A438" opacity="0.15" filter="blur(12px)"/>
              )}
            </svg>

            {/* Glow shadow when open */}
            {isOpen && (
              <div style={{
                position: 'absolute', bottom: '-10px', left: '50%',
                transform: 'translateX(-50%)',
                width: '140px', height: '20px',
                background: 'radial-gradient(ellipse,#F4A43880 0%,transparent 70%)',
                filter: 'blur(6px)',
              }}/>
            )}
          </div>
        </div>

        {/* Project cards */}
        <div
          ref={cardsRef}
          style={{
            display: isOpen ? 'grid' : 'none',
            gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
            gap: '1.2rem',
          }}
        >
          {projects.map(p => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: `linear-gradient(135deg, ${p.color}22 0%, ${p.color}11 100%)`,
                border: `2px solid ${p.color}66`,
                borderRadius: '12px',
                padding: '1.4rem',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'transform 0.25s, box-shadow 0.25s',
                boxShadow: `0 4px 16px ${p.color}33`,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 32px ${p.color}55`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = '';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${p.color}33`;
              }}
            >
              {/* Corner nail */}
              <span style={{
                position: 'absolute', top: '10px', right: '10px',
                width: '8px', height: '8px', borderRadius: '50%',
                background: p.color, opacity: 0.6,
              }}/>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {p.type}
              </p>
              <h3 style={{ color: 'var(--wood-deep)', marginBottom: '0.8rem', fontSize: '1.05rem' }}>
                {p.name}
              </h3>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                color: p.color, fontWeight: 700, fontSize: '0.82rem',
              }}>
                View Live →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
