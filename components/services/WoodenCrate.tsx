'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface Props {
  emoji: string;
  title: string;
  tagline: string;
  items: string[];
  woodTone: string;
  isOpen: boolean;
}

export default function WoodenCrate({ emoji, title, tagline, items, woodTone, isOpen }: Props) {
  const [expanded, setExpanded] = useState(false);
  const activeOpen = isOpen || expanded;

  return (
    <div
      className="relative mb-6 rounded-2xl overflow-visible transition-all duration-300 transform hover:-translate-y-1"
      style={{
        boxShadow: activeOpen 
          ? `0 20px 40px ${woodTone}25, 0 1px 3px rgba(0,0,0,0.05)` 
          : '0 4px 12px rgba(0,0,0,0.03)'
      }}
    >
      {/* Outer Crate Card */}
      <div 
        className="border-2 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FCF8F2] to-[#FAF3E8] transition-all duration-500"
        style={{ borderColor: activeOpen ? woodTone : '#E8DFD0' }}
      >
        <div 
          className="flex flex-col md:flex-row items-center p-5 md:p-6 gap-6 cursor-pointer select-none"
          onClick={() => setExpanded(p => !p)}
        >
          {/* Left: 3D Interactive Crate Images */}
          <div className="relative w-[120px] h-[100px] flex-shrink-0">
            {/* Closed Crate Image */}
            <div 
              className="absolute inset-0 transition-opacity duration-500 ease-in-out"
              style={{ opacity: activeOpen ? 0 : 1 }}
            >
              <Image 
                src="/art/crate_closed.png" 
                alt="Closed Crate" 
                fill 
                sizes="120px"
                className="object-contain filter drop-shadow-[0_4px_8px_rgba(92,58,30,0.15)]"
              />
            </div>
            {/* Open Crate Image (Glow inside) */}
            <div 
              className="absolute inset-0 transition-opacity duration-500 ease-in-out"
              style={{ opacity: activeOpen ? 1 : 0 }}
            >
              <Image 
                src="/art/crate_open.png" 
                alt="Open Crate" 
                fill 
                sizes="120px"
                className="object-contain filter drop-shadow-[0_8px_16px_rgba(244,164,56,0.3)] animate-subtle-bounce"
              />
            </div>
          </div>

          {/* Right: Info Area */}
          <div className="flex-grow text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <span className="text-2xl">{emoji}</span>
              <h3 
                className="font-display font-bold text-lg md:text-xl transition-colors duration-300"
                style={{ color: activeOpen ? 'var(--wood-deep)' : 'var(--text-dark)' }}
              >
                {title}
              </h3>
            </div>
            <p className="text-sm text-amber-900/60 font-medium">{tagline}</p>
          </div>

          {/* Arrow Indicator */}
          <div 
            className="text-amber-850/50 hover:text-amber-900 transition-transform duration-300"
            style={{ transform: activeOpen ? 'rotate(180deg)' : 'none' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        {/* Interior - Services Plaques */}
        <div 
          className="transition-all duration-500 ease-in-out overflow-hidden"
          style={{ maxHeight: activeOpen ? '500px' : '0px' }}
        >
          <div className="px-6 pb-6 pt-2 border-t border-dashed border-amber-900/10 bg-amber-950/[0.01]">
            <div className="flex flex-wrap gap-3">
              {items.map((item, i) => (
                <WoodStick key={item} label={item} delay={i * 0.05} woodTone={woodTone} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes subtleBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-subtle-bounce {
          animation: subtleBounce 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

function WoodStick({ label, delay, woodTone }: { label: string; delay: number; woodTone: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-semibold select-none shadow-sm transition-all duration-300 hover:scale-[1.02]"
      style={{
        background: 'linear-gradient(135deg, #FFFDF9 0%, #FAF6EE 100%)',
        borderColor: `${woodTone}40`,
        color: 'var(--wood-deep)',
        animation: `slideIn 0.5s ease-out both`,
        animationDelay: `${delay}s`
      }}
    >
      {/* Wood notch / Dot */}
      <span 
        className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0"
        style={{ 
          background: woodTone,
          boxShadow: `0 0 0 2px ${woodTone}20`
        }}
      />
      {label}
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(8px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

