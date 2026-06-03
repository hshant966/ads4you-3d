'use client';

import { useEffect, useRef, Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

const SPLINE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE ?? '';

/* ─── Shared face pieces ─────────────────────────────────── */
function Face({ eyeOffsetX = 0 }: { eyeOffsetX?: number }) {
  return (
    <>
      {/* Hair */}
      <path d="M60 88 Q65 44 110 42 Q155 44 160 88 Q140 72 110 70 Q80 72 60 88Z" fill="#2C1810"/>
      {/* Left eye */}
      <ellipse cx="92" cy="100" rx="11" ry="12" fill="white"/>
      <circle cx={92 + eyeOffsetX} cy="102" r="7" fill="#2C1810"/>
      <circle cx={94 + eyeOffsetX} cy="99" r="2.5" fill="white"/>
      {/* Right eye */}
      <ellipse cx="128" cy="100" rx="11" ry="12" fill="white"/>
      <circle cx={128 + eyeOffsetX} cy="102" r="7" fill="#2C1810"/>
      <circle cx={130 + eyeOffsetX} cy="99" r="2.5" fill="white"/>
      {/* Glasses */}
      <circle cx="92" cy="100" r="14" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <circle cx="128" cy="100" r="14" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <path d="M106 100 L114 100" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <path d="M78 100 L62 96" stroke="#5C3A1E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75"/>
      <path d="M142 100 L158 96" stroke="#5C3A1E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75"/>
      {/* Cheeks */}
      <ellipse cx="78" cy="116" rx="11" ry="7" fill="#F4A438" opacity="0.3"/>
      <ellipse cx="142" cy="116" rx="11" ry="7" fill="#F4A438" opacity="0.3"/>
      {/* Nose */}
      <ellipse cx="110" cy="112" rx="4" ry="3" fill="#F4A438" opacity="0.45"/>
    </>
  );
}

function HeadBase() {
  return (
    <>
      <rect x="98" y="120" width="24" height="28" rx="10" fill="#FAC87A"/>
      <circle cx="110" cy="100" r="52" fill="#FAC87A" stroke="#F4A438" strokeWidth="3"/>
    </>
  );
}

/* ─── HERO pose: holding laptop, confident ───────────────── */
function CharHero() {
  return (
    <svg viewBox="0 0 220 320" fill="none" xmlns="http://www.w3.org/2000/svg" width="220" height="320" aria-label="Ads4you tech character — hero pose">
      <ellipse cx="110" cy="314" rx="52" ry="7" fill="#8B5E3C" opacity="0.2"/>
      <rect x="82" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <rect x="118" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <ellipse cx="92" cy="290" rx="16" ry="9" fill="#2C1810"/>
      <ellipse cx="128" cy="290" rx="16" ry="9" fill="#2C1810"/>
      {/* Body */}
      <rect x="70" y="148" width="80" height="88" rx="22" fill="#F4A438"/>
      <path d="M95 148 L110 168 L125 148" fill="#FFF8EE" stroke="#DEB887" strokeWidth="1.5"/>
      {/* Laptop */}
      <rect x="58" y="200" width="104" height="60" rx="8" fill="#4a2c10" stroke="#2C1810" strokeWidth="2"/>
      <rect x="64" y="206" width="92" height="47" rx="4" fill="#0d1f35"/>
      <rect x="68" y="210" width="84" height="39" rx="2" fill="#0a1628"/>
      {/* Code on screen */}
      <rect x="72" y="215" width="38" height="3" rx="1" fill="#F4A438" opacity="0.9"/>
      <rect x="72" y="221" width="55" height="3" rx="1" fill="#FAC87A" opacity="0.7"/>
      <rect x="76" y="227" width="30" height="3" rx="1" fill="#25D366" opacity="0.85"/>
      <rect x="72" y="233" width="44" height="3" rx="1" fill="#FAC87A" opacity="0.6"/>
      <rect x="76" y="239" width="20" height="3" rx="1" fill="#F4A438" opacity="0.7"/>
      {/* Arms */}
      <path d="M70 168 Q44 180 60 208" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <path d="M150 168 Q176 180 160 208" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="62" cy="210" r="11" fill="#FAC87A"/>
      <circle cx="158" cy="210" r="11" fill="#FAC87A"/>
      <HeadBase/>
      <Face eyeOffsetX={2}/>
      <path d="M82 86 Q92 82 102 86" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M118 86 Q128 82 138 86" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M92 122 Q110 138 128 122" stroke="#8B5E3C" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

/* ─── POINTING pose: arm extended to the right ───────────── */
function CharPointing() {
  return (
    <svg viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" width="260" height="320" aria-label="Ads4you tech character — pointing pose">
      <ellipse cx="110" cy="314" rx="52" ry="7" fill="#8B5E3C" opacity="0.2"/>
      <rect x="82" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <rect x="118" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <ellipse cx="92" cy="290" rx="16" ry="9" fill="#2C1810"/>
      <ellipse cx="128" cy="290" rx="16" ry="9" fill="#2C1810"/>
      <rect x="70" y="148" width="80" height="88" rx="22" fill="#F4A438"/>
      <path d="M95 148 L110 168 L125 148" fill="#FFF8EE" stroke="#DEB887" strokeWidth="1.5"/>
      {/* Left arm — relaxed */}
      <path d="M72 170 Q50 188 52 212" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="52" cy="214" r="11" fill="#FAC87A"/>
      {/* Right arm — pointing far right */}
      <path d="M148 162 Q190 148 225 135" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="218" cy="133" r="12" fill="#FAC87A"/>
      {/* Index finger extended */}
      <rect x="224" y="124" width="24" height="10" rx="5" fill="#FAC87A" transform="rotate(-12 224 124)"/>
      {/* Other fingers curled */}
      <rect x="220" y="134" width="16" height="8" rx="4" fill="#FAC87A" transform="rotate(8 220 134)"/>
      <rect x="216" y="140" width="14" height="8" rx="4" fill="#FAC87A" transform="rotate(16 216 140)"/>
      {/* Arrow */}
      <path d="M240 116 L254 128 L240 140" stroke="#F4A438" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <HeadBase/>
      <Face eyeOffsetX={3}/>
      {/* Confident eyebrows — one raised */}
      <path d="M82 84 Q92 80 102 84" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M118 82 Q128 77 138 82" stroke="#2C1810" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M92 122 Q110 138 128 122" stroke="#8B5E3C" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

/* ─── EXCITED pose: both arms raised, big smile ─────────── */
function CharExcited() {
  return (
    <svg viewBox="0 0 240 340" fill="none" xmlns="http://www.w3.org/2000/svg" width="240" height="340" aria-label="Ads4you tech character — excited pose">
      <ellipse cx="110" cy="332" rx="52" ry="7" fill="#8B5E3C" opacity="0.2"/>
      <rect x="80" y="232" width="20" height="62" rx="10" fill="#5C3A1E" transform="rotate(-4 80 232)"/>
      <rect x="120" y="232" width="20" height="62" rx="10" fill="#5C3A1E" transform="rotate(4 120 232)"/>
      <ellipse cx="90" cy="294" rx="16" ry="9" fill="#2C1810"/>
      <ellipse cx="130" cy="294" rx="16" ry="9" fill="#2C1810"/>
      <rect x="70" y="148" width="80" height="88" rx="22" fill="#F4A438"/>
      <path d="M95 148 L110 168 L125 148" fill="#FFF8EE" stroke="#DEB887" strokeWidth="1.5"/>
      {/* Star on shirt */}
      <circle cx="110" cy="188" r="14" fill="#FAC87A" opacity="0.4"/>
      <path d="M110 176 L112 184 L120 184 L114 189 L116 197 L110 192 L104 197 L106 189 L100 184 L108 184Z" fill="#F4A438" opacity="0.8"/>
      {/* Both arms up */}
      <path d="M72 165 Q44 138 28 106" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="26" cy="104" r="12" fill="#FAC87A"/>
      <path d="M16 92 L26 100" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      <path d="M20 86 L28 95" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      <path d="M26 82 L32 93" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      <path d="M148 165 Q176 138 192 106" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="194" cy="104" r="12" fill="#FAC87A"/>
      <path d="M204 92 L194 100" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      <path d="M200 86 L192 95" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      <path d="M194 82 L188 93" stroke="#FAC87A" strokeWidth="7" strokeLinecap="round"/>
      {/* Sparkles */}
      <text x="8" y="88" fontSize="16" fill="#F4A438">✦</text>
      <text x="198" y="86" fontSize="16" fill="#F4A438">✦</text>
      <text x="2" y="106" fontSize="10" fill="#FAC87A">★</text>
      <text x="210" y="106" fontSize="10" fill="#FAC87A">★</text>
      <HeadBase/>
      {/* Big excited eyes */}
      <ellipse cx="92" cy="100" rx="13" ry="14" fill="white"/>
      <circle cx="95" cy="102" r="9" fill="#2C1810"/>
      <circle cx="98" cy="98" r="3" fill="white"/>
      <ellipse cx="128" cy="100" rx="13" ry="14" fill="white"/>
      <circle cx="125" cy="102" r="9" fill="#2C1810"/>
      <circle cx="128" cy="98" r="3" fill="white"/>
      <circle cx="92" cy="100" r="14" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <circle cx="128" cy="100" r="14" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <path d="M106 100 L114 100" stroke="#5C3A1E" strokeWidth="2.5" fill="none" opacity="0.75"/>
      <path d="M78 100 L62 96" stroke="#5C3A1E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75"/>
      <path d="M142 100 L158 96" stroke="#5C3A1E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75"/>
      {/* Hair */}
      <path d="M60 88 Q65 44 110 42 Q155 44 160 88 Q140 72 110 70 Q80 72 60 88Z" fill="#2C1810"/>
      {/* Arched eyebrows */}
      <path d="M80 84 Q92 76 104 82" stroke="#2C1810" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M116 82 Q128 76 140 84" stroke="#2C1810" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="110" cy="112" rx="4" ry="3" fill="#F4A438" opacity="0.45"/>
      <ellipse cx="78" cy="116" rx="13" ry="9" fill="#F4A438" opacity="0.38"/>
      <ellipse cx="142" cy="116" rx="13" ry="9" fill="#F4A438" opacity="0.38"/>
      {/* Big open smile with teeth */}
      <path d="M88 120 Q110 148 132 120" stroke="#8B5E3C" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <rect x="100" y="122" width="20" height="10" rx="4" fill="white" opacity="0.95"/>
    </svg>
  );
}

/* ─── WAVING pose: one arm raised waving ─────────────────── */
function CharWaving() {
  return (
    <svg viewBox="0 0 240 320" fill="none" xmlns="http://www.w3.org/2000/svg" width="240" height="320" aria-label="Ads4you tech character — waving pose">
      <ellipse cx="110" cy="314" rx="52" ry="7" fill="#8B5E3C" opacity="0.2"/>
      <rect x="82" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <rect x="118" y="232" width="20" height="58" rx="10" fill="#5C3A1E"/>
      <ellipse cx="92" cy="290" rx="16" ry="9" fill="#2C1810"/>
      <ellipse cx="128" cy="290" rx="16" ry="9" fill="#2C1810"/>
      <rect x="70" y="148" width="80" height="88" rx="22" fill="#F4A438"/>
      <path d="M95 148 L110 168 L125 148" fill="#FFF8EE" stroke="#DEB887" strokeWidth="1.5"/>
      {/* Left arm — relaxed */}
      <path d="M72 168 Q50 188 50 212" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="50" cy="214" r="11" fill="#FAC87A"/>
      {/* Right arm — raised waving */}
      <path d="M148 162 Q178 128 188 96" stroke="#F4A438" strokeWidth="22" strokeLinecap="round" fill="none"/>
      <circle cx="188" cy="94" r="13" fill="#FAC87A"/>
      {/* Fingers waving */}
      <rect x="182" y="74" width="9" height="22" rx="4.5" fill="#FAC87A" transform="rotate(-12 182 74)"/>
      <rect x="191" y="72" width="9" height="24" rx="4.5" fill="#FAC87A" transform="rotate(2 191 72)"/>
      <rect x="200" y="75" width="9" height="22" rx="4.5" fill="#FAC87A" transform="rotate(14 200 75)"/>
      <rect x="208" y="82" width="8" height="18" rx="4" fill="#FAC87A" transform="rotate(22 208 82)"/>
      {/* Wave arcs */}
      <path d="M198 62 Q206 54 214 62" stroke="#F4A438" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8"/>
      <path d="M205 53 Q215 43 225 53" stroke="#F4A438" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5"/>
      <HeadBase/>
      <Face eyeOffsetX={0}/>
      <path d="M82 88 Q92 85 102 88" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M118 88 Q128 85 138 88" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none"/>
      {/* Warm friendly smile */}
      <path d="M90 120 Q110 140 130 120" stroke="#8B5E3C" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

const POSE_MAP = {
  hero: CharHero,
  pointing: CharPointing,
  excited: CharExcited,
  waving: CharWaving,
};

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

  const CharComponent = POSE_MAP[pose];

  return (
    <div
      ref={wrapRef}
      className={`char-3d ${className}`}
      style={{
        willChange: 'transform',
        filter: 'drop-shadow(0 14px 36px rgba(196,144,87,0.42)) drop-shadow(0 4px 12px rgba(92,58,30,0.22))',
      }}
    >
      {SPLINE_URL ? (
        <Suspense fallback={<CharComponent />}>
          <Spline scene={SPLINE_URL} style={{ width: '260px', height: '320px' }} />
        </Suspense>
      ) : (
        <CharComponent />
      )}
    </div>
  );
}

