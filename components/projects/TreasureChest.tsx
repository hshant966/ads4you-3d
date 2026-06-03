'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { projects } from '@/data/projects';

export default function TreasureChestSection() {
  const chestRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let st: { kill: () => void } | null = null;

    import('@/lib/gsap').then(({ gsap, ScrollTrigger, registerGSAP }) => {
      registerGSAP();

      st = ScrollTrigger.create({
        trigger: chestRef.current,
        start: 'top 65%',
        end: 'bottom 25%',
        onEnter: () => {
          setIsOpen(true);
          if (cardsRef.current) {
            gsap.fromTo(
              Array.from(cardsRef.current.children),
              { y: 50, opacity: 0, scale: 0.9 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.2)',
                overwrite: 'auto'
              }
            );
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
      className="relative py-20 px-6 md:px-12 bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E6] to-[#FFF8EE] overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute top-1/4 left-10 w-40 h-40 bg-amber-400/5 blur-3xl rounded-full"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-orange-400/5 blur-3xl rounded-full"></div>

      <div className="max-w-[1100px] mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="text-amber-500 font-bold text-xs md:text-sm tracking-[0.15em] uppercase block mb-1">
            Real Work Shipped
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-amber-950">
            Open the Treasure Chest
          </h2>
          <p className="text-sm md:text-base text-amber-900/60 font-medium mt-2">
            Click the chest or scroll to spill out our actual business case builds.
          </p>
        </div>

        {/* 3D Chest Container */}
        <div ref={chestRef} className="flex justify-center mb-12 select-none">
          <div 
            className="relative w-[260px] h-[220px] cursor-pointer group active:scale-95 transition-transform duration-200"
            onClick={() => setIsOpen(p => !p)}
          >
            {/* Chest Shadow */}
            <div className={`absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-[180px] h-[24px] bg-amber-950/20 blur-md rounded-full scale-y-[0.35] transition-all duration-500 ${isOpen ? 'scale-x-[1.2] opacity-80' : ''}`}></div>
            
            {/* Closed Chest image */}
            <div 
              className="absolute inset-0 transition-opacity duration-500 ease-in-out filter drop-shadow-[0_8px_16px_rgba(92,58,30,0.2)]"
              style={{ opacity: isOpen ? 0 : 1 }}
            >
              <Image 
                src="/art/chest_closed.png"
                alt="Closed Treasure Chest"
                fill
                sizes="260px"
                className="object-contain"
              />
            </div>

            {/* Open Chest image */}
            <div 
              className="absolute inset-0 transition-opacity duration-500 ease-in-out filter drop-shadow-[0_12px_24px_rgba(244,164,56,0.35)]"
              style={{ opacity: isOpen ? 1 : 0 }}
            >
              <Image 
                src="/art/chest_open.png"
                alt="Open Treasure Chest"
                fill
                sizes="260px"
                className="object-contain animate-gentle-hover"
              />
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ease-in-out"
          style={{ 
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
            pointerEvents: isOpen ? 'auto' : 'none'
          }}
        >
          {projects.map(p => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative p-6 border-4 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#FAF5EB] transition-all duration-300 transform hover:-translate-y-1"
              style={{ 
                borderColor: p.color,
                boxShadow: `0 8px 24px ${p.color}15, inset 0 1px 0 rgba(255,255,255,0.6)`
              }}
            >
              {/* Wood frame screw/nail dots at corners */}
              <span className="absolute top-2.5 left-2.5 w-1.5 h-1.5 rounded-full" style={{ background: p.color, opacity: 0.4 }} />
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full" style={{ background: p.color, opacity: 0.4 }} />
              <span className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 rounded-full" style={{ background: p.color, opacity: 0.4 }} />
              <span className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 rounded-full" style={{ background: p.color, opacity: 0.4 }} />

              <p className="text-[10px] font-bold tracking-[0.12em] text-amber-900/50 uppercase mb-1">
                {p.type}
              </p>
              
              <h3 className="font-display font-bold text-lg text-amber-950 mb-3 group-hover:text-amber-900 transition-colors">
                {p.name}
              </h3>
              
              <div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: p.color }}>
                <span>View Shipped Build</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes gentleHover {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .animate-gentle-hover {
          animation: gentleHover 3.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

