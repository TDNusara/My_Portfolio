import React, { useEffect, useRef } from 'react';
import { Code2, Layers } from 'lucide-react';

const TECH_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'Java',
  'Python',
  'PHP',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'REST APIs',
  'Docker',
  'AWS',
  'Firebase',
  'Git & GitHub',
];

const ENGINEERING_ITEMS = [
  'Full-Stack Architecture',
  'RESTful API Design',
  'Relational & NoSQL DBs',
  'Type-Safe Frontends',
  'JWT Auth & Security',
  'Responsive UI Systems',
  'Problem Solving',
  'Agile Collaboration',
  'Clean & Modular Code',
];

export const TechMarquee: React.FC = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const shift = Math.min(window.scrollY * 0.14, 180);
        if (row1Ref.current) {
          row1Ref.current.style.transform = `translate3d(-${shift}px, 0, 0)`;
        }
        if (row2Ref.current) {
          row2Ref.current.style.transform = `translate3d(${shift}px, 0, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="relative py-5 space-y-3 border-y border-slate-200/70 dark:border-slate-800/70 bg-white/60 dark:bg-[#080C16]/80 backdrop-blur-sm overflow-hidden marquee-wrapper">
      {/* Left & Right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 dark:from-[#0B0F19] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 dark:from-[#0B0F19] to-transparent z-10" />

      {/* Row 1: Technical Stack (scroll-linked left shift + continuous marquee) */}
      <div ref={row1Ref} className="will-change-transform">
        <div className="flex w-max animate-marquee">
          {[...TECH_ITEMS, ...TECH_ITEMS].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="mx-2.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100/80 dark:bg-[#0E1526] border border-slate-200/80 dark:border-slate-800 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:border-brand-500/50 hover:text-brand-500 transition-colors shrink-0"
            >
              <Code2 className="w-3.5 h-3.5 text-brand-500" />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Software Engineering Focus (reverse direction + opposite scroll shift) */}
      <div ref={row2Ref} className="will-change-transform">
        <div className="flex w-max animate-marquee-reverse">
          {[...ENGINEERING_ITEMS, ...ENGINEERING_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="mx-2.5 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-500/5 dark:bg-accent-purple/10 border border-brand-500/15 dark:border-accent-purple/20 text-[11px] font-mono text-slate-600 dark:text-slate-400 hover:text-accent-purple transition-colors shrink-0"
            >
              <Layers className="w-3 h-3 text-accent-purple" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
