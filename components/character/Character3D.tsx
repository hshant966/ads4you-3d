'use client';

import { useEffect, useRef, Suspense, lazy } from 'react';
import Image from 'next/image';

const Spline = lazy(() => import('@splinetool/react-spline'));

const SPLINE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE ?? '';

function CharacterPlaceholder({ pose }: { pose: string }) {
  const imgSrc = pose === 'pointing' ? '/art/character_pointing.png' : '/art/character_hero.png';
  return (
    <div className="char-placeholder flex flex-col items-center justify-center relative select-none">
      {/* 3D Character Shadow */}
      <div className="absolute bottom-[-10px] w-[140px] h-[20px] bg-amber-950/20 blur-md rounded-full scale-y-[0.3] animate-pulse"></div>
      
      {/* 3D Image */}
      <div className="relative w-[240px] h-[240px] transition-transform duration-500 ease-out hover:scale-105 filter drop-shadow-[0_12px_24px_rgba(139,94,60,0.3)]">
        <Image
          src={imgSrc}
          alt={`Ads4you Character - ${pose}`}
          fill
          sizes="240px"
          priority
          className="object-contain animate-float"
        />
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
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

  // Smooth mouse-follow parallax
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = wrapRef.current;
    if (!el) return;
    
    let reqId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetX = (e.clientX - cx) / cx;
      targetY = (e.clientY - cy) / cy;
    };

    const update = () => {
      // Linear interpolation for smooth movement
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      
      if (el) {
        el.style.transform = `translate(${currentX * 12}px, ${currentY * 8}px) rotate(${currentX * 2}deg)`;
      }
      reqId = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    update();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(reqId);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`char-3d relative z-10 ${className}`}
      style={{ willChange: 'transform' }}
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

