'use client';

import { useState } from 'react';

interface Props {
  emoji: string;
  title: string;
  tagline: string;
  items: string[];
  woodTone: string;
  isOpen: boolean;
}

function Nail({ style }: { style: React.CSSProperties }) {
  return (
    <span style={{
      position: 'absolute',
      width: '11px', height: '11px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 35%, #e8d5a0, #9a7040)',
      border: '1.5px solid #6a4a20',
      boxShadow: '0 1px 3px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)',
      zIndex: 2,
      ...style,
    }}/>
  );
}

export default function WoodenCrate({ emoji, title, tagline, items, woodTone, isOpen }: Props) {
  const [expanded, setExpanded] = useState(false);
  const open = isOpen || expanded;

  return (
    <div style={{
      position: 'relative',
      marginBottom: '1.25rem',
      transform: open ? 'translateY(-3px)' : 'translateY(0)',
      transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
    }}>
      {/* 3D depth shadow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        top: '6px', left: '5px',
        borderRadius: '10px',
        background: '#5C3A1E',
        opacity: open ? 0.3 : 0.18,
        transition: 'opacity 0.4s',
        zIndex: 0,
      }}/>

      <div style={{
        position: 'relative',
        zIndex: 1,
        borderRadius: '10px',
        overflow: 'hidden',
        border: `2.5px solid #5C3A1E`,
        boxShadow: open
          ? `inset 0 1px 0 rgba(255,255,255,0.2), 0 0 0 1px ${woodTone}55`
          : `inset 0 1px 0 rgba(255,255,255,0.12)`,
        transition: 'box-shadow 0.4s',
      }}>

        {/* LID */}
        <div
          onClick={() => setExpanded(p => !p)}
          style={{
            position: 'relative',
            background: `linear-gradient(180deg,
              #f9e8c4 0%,
              ${woodTone} 35%,
              #7a4e28 100%)`,
            padding: '1rem 1.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
            cursor: 'pointer',
            borderBottom: `2.5px solid #5C3A1E`,
            userSelect: 'none',
            overflow: 'hidden',
          }}
        >
          {/* Plank grain */}
          {[28, 56].map(p => (
            <span key={p} style={{
              position: 'absolute', top: `${p}%`, left: 0, right: 0,
              height: '1.5px', background: 'rgba(92,58,30,0.22)', pointerEvents: 'none',
            }}/>
          ))}
          {[18, 50, 82].map(p => (
            <span key={`v${p}`} style={{
              position: 'absolute', left: `${p}%`, top: 0, bottom: 0,
              width: '1px', background: 'rgba(92,58,30,0.1)', pointerEvents: 'none',
            }}/>
          ))}
          {/* Top-light sheen */}
          <span style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            height: '2px', background: 'rgba(255,255,255,0.3)', pointerEvents: 'none',
          }}/>

          <Nail style={{ top: '7px', left: '7px' }}/>
          <Nail style={{ top: '7px', right: '7px' }}/>
          <Nail style={{ bottom: '7px', left: '7px' }}/>
          <Nail style={{ bottom: '7px', right: '7px' }}/>

          {/* Emoji badge */}
          <div style={{
            width: '46px', height: '46px', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.18)',
            borderRadius: '8px',
            border: '1.5px solid rgba(255,255,255,0.12)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.25)',
            fontSize: '1.5rem',
          }}>{emoji}</div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{
              margin: 0,
              color: '#FFF8EE',
              fontSize: 'clamp(0.9rem,1.25vw,1.08rem)',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              textShadow: '0 1px 4px rgba(0,0,0,0.45)',
              letterSpacing: '-0.01em',
            }}>{title}</h3>
            <p style={{
              margin: '0.12rem 0 0',
              color: 'rgba(255,248,238,0.72)',
              fontSize: '0.76rem',
              fontWeight: 500,
            }}>{tagline}</p>
          </div>

          <div style={{
            width: '26px', height: '26px', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.22)',
            borderRadius: '50%',
            border: '1.5px solid rgba(255,248,238,0.25)',
            color: 'rgba(255,248,238,0.85)',
            fontSize: '0.65rem',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          }}>▼</div>
        </div>

        {/* INTERIOR */}
        <div style={{
          maxHeight: open ? '600px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.5s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <div style={{
            background: 'linear-gradient(180deg, rgba(92,58,30,0.08) 0%, rgba(255,248,238,0.95) 15%)',
            padding: '0.9rem 1.1rem 1.1rem',
          }}>
            {/* Interior floor lines */}
            {[33, 66].map(p => (
              <span key={p} style={{
                display: 'block', height: '1px',
                background: 'rgba(92,58,30,0.07)',
                margin: `${p === 33 ? '0 0 0.4rem' : '0.4rem 0 0'}`,
              }}/>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {items.map((item, i) => (
                <WoodStick key={item} label={item} index={i} woodTone={woodTone} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WoodStick({ label, index, woodTone }: { label: string; index: number; woodTone: string }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.4rem',
      background: `linear-gradient(135deg, #f8e8c4 0%, ${woodTone}44 100%)`,
      border: `1.5px solid ${woodTone}99`,
      borderBottom: `2.5px solid ${woodTone}cc`,
      borderRight: `2px solid ${woodTone}aa`,
      borderRadius: '5px',
      padding: '0.35rem 0.75rem 0.35rem 0.55rem',
      fontSize: '0.81rem',
      color: '#2C1810',
      fontWeight: 600,
      boxShadow: `1px 2px 5px rgba(92,58,30,0.18)`,
      position: 'relative',
      overflow: 'hidden',
      animationDelay: `${index * 0.04}s`,
    }}>
      <span style={{
        position: 'absolute', top: '35%', left: 0, right: 0,
        height: '1px', background: 'rgba(92,58,30,0.1)', pointerEvents: 'none',
      }}/>
      <span style={{
        width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
        background: 'radial-gradient(circle at 35% 35%, #e8d090, #7a5020)',
        border: '1px solid #5C3A1E',
        boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
      }}/>
      {label}
    </div>
  );
}
