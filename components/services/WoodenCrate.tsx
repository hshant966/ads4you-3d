'use client';

import { useRef, useState } from 'react';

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

  // Wood grain lines
  const grainLines = [15, 32, 52, 68, 84];

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '12px',
        overflow: 'visible',
        marginBottom: '1.5rem',
        transition: 'transform 0.3s',
      }}
    >
      {/* Crate body */}
      <div
        style={{
          background: `linear-gradient(135deg, ${woodTone}dd 0%, ${woodTone}99 100%)`,
          border: `3px solid ${woodTone}`,
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: isOpen
            ? `0 16px 48px ${woodTone}66, inset 0 2px 0 rgba(255,255,255,0.25)`
            : `0 6px 20px ${woodTone}44`,
          transition: 'box-shadow 0.5s',
        }}
      >
        {/* Grain lines */}
        {grainLines.map((top, i) => (
          <span key={i} style={{
            position: 'absolute', top: `${top}%`, left: '3%', right: '3%',
            height: '1px', background: 'rgba(92,58,30,0.12)',
            display: 'block', pointerEvents: 'none',
          }}/>
        ))}

        {/* Lid (lifts when open) */}
        <div
          style={{
            background: `linear-gradient(160deg, #fff4e2 0%, ${woodTone}cc 100%)`,
            borderBottom: `2px solid ${woodTone}`,
            padding: '1.2rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            cursor: 'pointer',
            transformOrigin: 'top center',
            transform: isOpen ? 'perspective(400px) rotateX(-12deg)' : 'none',
            transition: 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)',
            boxShadow: isOpen ? '0 8px 20px rgba(0,0,0,0.12)' : 'none',
            position: 'relative',
            zIndex: 2,
          }}
          onClick={() => setExpanded(p => !p)}
        >
          {/* Corner brackets */}
          {['0 0', '0 auto', 'auto 0', 'auto auto'].map((pos, i) => {
            const [t, r] = pos.split(' ');
            return (
              <span key={i} style={{
                position: 'absolute', top: t, right: r, bottom: t === 'auto' ? 0 : undefined,
                left: r === 'auto' ? 0 : undefined,
                width: '14px', height: '14px',
                border: `2px solid ${woodTone}cc`,
                borderRadius: '3px',
                background: 'rgba(92,58,30,0.2)',
              }}/>
            );
          })}
          <span style={{ fontSize: '1.6rem' }}>{emoji}</span>
          <div>
            <h3 style={{ color: 'var(--wood-deep)', margin: 0, fontSize: 'clamp(0.95rem,1.4vw,1.15rem)' }}>
              {title}
            </h3>
            <p style={{ color: 'var(--text-light)', fontSize: '0.8rem', margin: 0 }}>{tagline}</p>
          </div>
          <span style={{
            marginLeft: 'auto',
            fontSize: '1rem',
            color: 'var(--wood-dark)',
            transform: (isOpen || expanded) ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.4s',
          }}>▼</span>
        </div>

        {/* Interior — subcategory wooden sticks */}
        <div
          style={{
            maxHeight: (isOpen || expanded) ? '500px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.6s cubic-bezier(0.4,0,0.2,1)',
            background: 'rgba(255,248,238,0.6)',
          }}
        >
          <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {items.map((item, i) => (
              <WoodStick key={item} label={item} delay={i * 0.05} woodTone={woodTone} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WoodStick({ label, delay, woodTone }: { label: string; delay: number; woodTone: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: `linear-gradient(90deg, ${woodTone}22 0%, ${woodTone}11 100%)`,
        border: `1.5px solid ${woodTone}55`,
        borderRadius: '6px',
        padding: '0.45rem 0.9rem',
        fontSize: '0.85rem',
        color: 'var(--wood-deep)',
        fontWeight: 500,
        boxShadow: `2px 2px 8px ${woodTone}22`,
        animationDelay: `${delay}s`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Twig notch */}
      <span style={{
        width: '6px', height: '6px', borderRadius: '50%',
        background: woodTone, display: 'inline-block', flexShrink: 0,
        boxShadow: `0 0 0 2px ${woodTone}44`,
      }}/>
      {label}
    </div>
  );
}
