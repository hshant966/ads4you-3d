'use client';

import { useEffect, useRef, Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

/*
  Spline scene URL — replace with your exported scene URL after building in spline.design.
  For now renders an SVG placeholder that animates the same way.
*/
const SPLINE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE ?? '';

function CharacterPlaceholder({ pose }: { pose: string }) {
  return (
    <div className="char-placeholder" aria-label={`Ads4you character — ${pose}`}>
      <svg viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" width="200" height="260">
        {/* Body */}
        <ellipse cx="100" cy="160" rx="42" ry="50" fill="#F4A438" stroke="#8B5E3C" strokeWidth="3"/>
        {/* Head */}
        <circle cx="100" cy="90" r="42" fill="#FAC87A" stroke="#8B5E3C" strokeWidth="3"/>
        {/* Eyes */}
        <circle cx="86" cy="84" r="9" fill="#fff"/>
        <circle cx="114" cy="84" r="9" fill="#fff"/>
        <circle cx="88" cy="86" r="5" fill="#2C1810"/>
        <circle cx="116" cy="86" r="5" fill="#2C1810"/>
        {/* Smile */}
        <path d="M86 104 Q100 116 114 104" stroke="#8B5E3C" strokeWidth="3" strokeLinecap="round" fill="none"/>
        {/* Arms */}
        <path d="M58 145 Q30 130 22 150" stroke="#F4A438" strokeWidth="16" strokeLinecap="round"/>
        <path d="M142 145 Q170 130 178 150" stroke="#F4A438" strokeWidth="16" strokeLinecap="round"/>
        {/* Legs */}
        <path d="M80 205 L72 245" stroke="#8B5E3C" strokeWidth="14" strokeLinecap="round"/>
        <path d="M120 205 L128 245" stroke="#8B5E3C" strokeWidth="14" strokeLinecap="round"/>
        {/* Gadget on belt */}
        <rect x="87" y="195" width="26" height="16" rx="4" fill="#5C3A1E"/>
        <rect x="91" y="198" width="6" height="4" rx="1" fill="#F4A438"/>
        <rect x="99" y="198" width="6" height="4" rx="1" fill="#F4A438"/>
        {/* Hat / hair */}
        <path d="M62 72 Q100 40 138 72" fill="#5C3A1E" stroke="#2C1810" strokeWidth="2"/>
      </svg>
      <style>{`
        .char-placeholder svg {
          filter: drop-shadow(0 8px 24px rgba(196,144,87,0.35));
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .char-placeholder:hover svg {
          transform: translateY(-6px) rotate(2deg);
        }
      `}</style>
    </div>
  );
}

interface Props {
  pose?: 'hero' | 'pointing' | 'excited' | 'waving';
  className?: string;
}

export default function Character3D({ pose = 'hero', className = '' }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);

  // Subtle mouse-follow parallax
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      el.style.transform = `translate(${dx * 8}px, ${dy * 6}px) rotate(${dx * 1.5}deg)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`char-3d ${className}`}
      style={{ transition: 'transform 0.08s linear', willChange: 'transform' }}
    >
      {SPLINE_URL ? (
        <Suspense fallback={<CharacterPlaceholder pose={pose} />}>
          <Spline scene={SPLINE_URL} style={{ width: '260px', height: '320px' }} />
        </Suspense>
      ) : (
        <CharacterPlaceholder pose={pose} />
      )}
    </div>
  );
}
