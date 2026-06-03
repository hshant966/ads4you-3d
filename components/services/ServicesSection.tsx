'use client';

import { useEffect, useRef, useState } from 'react';
import Character3D from '@/components/character/Character3D';
import WoodenCrate from './WoodenCrate';
import { services } from '@/data/services';

export default function ServicesSection() {
  const crateRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openCrates, setOpenCrates] = useState<boolean[]>(services.map(() => false));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cleanup: (() => void)[] = [];

    import('@/lib/gsap').then(({ gsap, ScrollTrigger, registerGSAP }) => {
      registerGSAP();

      crateRefs.current.forEach((el, i) => {
        if (!el) return;

        // Entrance animation
        gsap.from(el, {
          x: 60, opacity: 0, duration: 0.7,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 55%',
            scrub: false,
            once: true,
          },
        });

        // Bidirectional open/close on scroll
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setOpenCrates(prev => {
            const next = [...prev]; next[i] = true; return next;
          }),
          onLeave: () => setOpenCrates(prev => {
            const next = [...prev]; next[i] = false; return next;
          }),
          onEnterBack: () => setOpenCrates(prev => {
            const next = [...prev]; next[i] = true; return next;
          }),
          onLeaveBack: () => setOpenCrates(prev => {
            const next = [...prev]; next[i] = false; return next;
          }),
        });

        cleanup.push(() => st.kill());
      });
    });

    return () => cleanup.forEach(fn => fn());
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        background: 'linear-gradient(180deg, var(--parchment) 0%, var(--cream) 100%)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div className="section-row">
        {/* LEFT — pointing character */}
        <div className="char-col">
          <Character3D pose="pointing" />
          <p style={{
            marginTop: '1rem', textAlign: 'center',
            color: 'var(--text-light)', fontSize: '0.8rem', fontStyle: 'italic',
          }}>
            Scroll to open the crates →
          </p>
        </div>

        {/* RIGHT — crates */}
        <div>
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{
              color: 'var(--amber-glow)', fontWeight: 700, fontSize: '0.85rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
            }}>What we do</p>
            <h2>5 Crates of Expertise</h2>
            <p style={{ color: 'var(--text-light)', marginTop: '0.4rem', fontSize: '0.95rem' }}>
              Click any crate or scroll to reveal services inside.
            </p>
          </div>

          {services.map((svc, i) => (
            <div
              key={svc.id}
              ref={el => { crateRefs.current[i] = el; }}
            >
              <WoodenCrate
                emoji={svc.emoji}
                title={svc.title}
                tagline={svc.tagline}
                items={svc.items}
                woodTone={svc.woodTone}
                isOpen={openCrates[i]}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
