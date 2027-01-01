import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, FileText, Github, Linkedin, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { Profile } from '../../types/portfolio';
import { CvModal } from './CvModal';

interface HeroSectionProps {
  profile?: Profile | null;
}

const CONSTELLATION_NODES = [
  { top: '14%', left: '8%', size: 'w-1.5 h-1.5', color: 'bg-brand-400', delay: '0s' },
  { top: '22%', left: '46%', size: 'w-2 h-2', color: 'bg-accent-purple', delay: '0.8s' },
  { top: '68%', left: '12%', size: 'w-1.5 h-1.5', color: 'bg-emerald-400', delay: '1.4s' },
  { top: '76%', left: '44%', size: 'w-2 h-2', color: 'bg-brand-300', delay: '0.4s' },
  { top: '18%', left: '88%', size: 'w-2 h-2', color: 'bg-brand-400', delay: '1.1s' },
  { top: '72%', left: '91%', size: 'w-1.5 h-1.5', color: 'bg-accent-purple', delay: '1.9s' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  const fullName = profile?.fullName || 'Nusara Nuwanupul';
  const headline = profile?.headline || 'Software Engineer | CS Undergraduate';
  const location = profile?.location || 'Matara, Sri Lanka';
  const githubUrl = profile?.githubUrl || 'https://github.com/TDNusara';
  const rawLinkedin = profile?.linkedinUrl || 'https://www.linkedin.com/in/nusara-nuwanupul';
  const linkedinUrl = rawLinkedin.startsWith('http') ? rawLinkedin : `https://${rawLinkedin}`;

  const [scrolledPastHeroTop, setScrolledPastHeroTop] = useState(false);
  const [heroReplayKey, setHeroReplayKey] = useState(0);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const wasOutsideHeroRef = useRef(false);
  const terminalParallaxRef = useRef<HTMLDivElement>(null);
  const orbLeftRef = useRef<HTMLDivElement>(null);
  const orbRightRef = useRef<HTMLDivElement>(null);

  // Replay Hero entrance animation whenever user scrolls away and returns
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          wasOutsideHeroRef.current = true;
        } else if (wasOutsideHeroRef.current) {
          wasOutsideHeroRef.current = false;
          setHeroReplayKey((k) => k + 1);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-linked parallax for Hero terminal & ambient orbs
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        setScrolledPastHeroTop(y > 90);
        if (terminalParallaxRef.current) {
          terminalParallaxRef.current.style.transform = `translate3d(0, ${y * -0.09}px, 0)`;
        }
        if (orbLeftRef.current) {
          orbLeftRef.current.style.transform = `translate3d(-50%, calc(-50% + ${y * 0.16}px), 0)`;
        }
        if (orbRightRef.current) {
          orbRightRef.current.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative pt-24 pb-14 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-100/70 via-slate-50 to-slate-50 dark:from-[#080D1A] dark:via-[#0B0F19] dark:to-[#0B0F19]"
    >
      {/* Layer 1: Crisp architectural grid panning horizontally with radial edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-grid hero-grid-pan-x hero-grid-mask"
      />

      {/* Layer 2: Horizontal swaying aurora mesh glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[420px]"
      >
        <div className="w-full h-full bg-gradient-to-r from-brand-500/20 via-accent-indigo/20 to-accent-purple/20 dark:from-brand-500/25 dark:via-accent-indigo/20 dark:to-accent-purple/25 blur-[95px] rounded-full hero-sway-x" />
      </div>

      {/* Layer 2.5: Horizontal sweeping light beams across the Hero background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[28%] left-0 w-72 h-[2px] bg-gradient-to-r from-transparent via-brand-400/70 to-transparent blur-[0.5px] hero-beam-x" />
        <div className="absolute top-[64%] left-0 w-80 h-[2px] bg-gradient-to-r from-transparent via-accent-purple/70 to-transparent blur-[0.5px] hero-beam-x-reverse" />
      </div>

      {/* Layer 3: Interactive cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 35%), rgba(6, 182, 212, 0.16), transparent 65%)',
        }}
      />

      {/* Layer 4: Scroll-parallax drifting gradient orbs */}
      <div
        ref={orbLeftRef}
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-brand-500/15 dark:bg-brand-500/20 rounded-full blur-[110px] pointer-events-none animate-blob will-change-transform"
      />
      <div
        ref={orbRightRef}
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[440px] h-[440px] bg-accent-purple/15 dark:bg-accent-purple/20 rounded-full blur-[110px] pointer-events-none animate-blob-reverse will-change-transform"
      />

      {/* Layer 5: Subtle twinkling constellation nodes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {CONSTELLATION_NODES.map((node, i) => (
          <span
            key={i}
            style={{ top: node.top, left: node.left, animationDelay: node.delay }}
            className={`absolute ${node.size} ${node.color} rounded-full opacity-60 animate-pulse shadow-[0_0_12px_currentColor]`}
          />
        ))}
      </div>

      {/* Main Content (Preserved Original Structure & Copy) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div key={heroReplayKey} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status pill */}
            <div
              className="hero-slide-right inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 max-w-full px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-medium text-brand-600 dark:text-brand-300 bg-brand-500/10 border border-brand-500/20 mb-5 sm:mb-6 backdrop-blur-sm"
              style={{ animationDelay: '60ms' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Seeking Software Engineering Roles</span>
              </span>
              <span className="hidden sm:inline text-slate-400 dark:text-slate-600">|</span>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <MapPin className="w-3 h-3 text-brand-500 shrink-0" />
                {location}
              </span>
            </div>

            <h1
              className="hero-slide-right text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] sm:leading-[1.1]"
              style={{ animationDelay: '140ms' }}
            >
              Hi, I'm <span className="gradient-text">{fullName}</span>
            </h1>

            <p
              className="hero-slide-right mt-3 sm:mt-4 text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-200"
              style={{ animationDelay: '210ms' }}
            >
              {headline}
            </p>

            <p
              className="hero-slide-right mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              style={{ animationDelay: '280ms' }}
            >
              {profile?.shortBio || (
                <>
                  Computer Science and Technology undergraduate at{' '}
                  <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                    Uva Wellassa University
                  </strong>{' '}
                  (Expected 2027) with a strong interest in software engineering and full-stack web development. I enjoy building practical, user-focused applications and turning ideas into functional software.
                </>
              )}
            </p>

            {/* CTAs and Links */}
            <div
              className="hero-slide-right mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="flex-1 sm:flex-initial px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-brand-500" />
                <span>Contact Me</span>
              </a>

              {profile?.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-brand-500/40 hover:border-brand-500 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-brand-500" />
                  <span>View CV</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="flex-1 sm:flex-initial px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-brand-500/40 hover:border-brand-500 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-brand-500" />
                  <span>View CV</span>
                </button>
              )}

              <div className="flex items-center justify-center gap-2.5 w-full sm:w-auto sm:ml-2 pt-1 sm:pt-0">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 hover:text-brand-500 hover:-translate-y-1 text-slate-700 dark:text-slate-300 shadow-sm transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 hover:text-brand-500 hover:-translate-y-1 text-slate-700 dark:text-slate-300 shadow-sm transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick tags */}
            <div
              className="hero-slide-right mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-slate-600 dark:text-slate-400"
              style={{ animationDelay: '440ms' }}
            >
              <span className="text-slate-400">Focus:</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-brand-500/40 hover:-translate-y-0.5 transition-all">
                Software Engineering
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-brand-500/40 hover:-translate-y-0.5 transition-all">
                Full-Stack Development
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-brand-500/40 hover:-translate-y-0.5 transition-all">
                Backend & API Development
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-brand-500/40 hover:-translate-y-0.5 transition-all">
                Database Design
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-brand-500/40 hover:-translate-y-0.5 transition-all">
                Modern Web Technologies
              </span>
            </div>
          </div>

          {/* Right Column: Visual Developer Terminal Card with Orbital Rings & Float Animation */}
          <div
            ref={terminalParallaxRef}
            className="lg:col-span-5 flex justify-center relative py-4 will-change-transform"
          >
            {/* Rotating concentric geometric orbital rings behind terminal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="w-[270px] h-[270px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-brand-500/20 dark:border-brand-400/20 animate-spin-slow flex items-start justify-center">
                <span className="w-2.5 h-2.5 -mt-1.5 rounded-full bg-brand-400 shadow-[0_0_12px_#22d3ee]" />
              </div>
              <div className="absolute w-[210px] h-[210px] sm:w-[340px] sm:h-[340px] rounded-full border border-accent-purple/20 dark:border-accent-purple/25 animate-spin-reverse-slow flex items-end justify-center">
                <span className="w-2 h-2 -mb-1 rounded-full bg-accent-purple shadow-[0_0_12px_#8b5cf6]" />
              </div>
            </div>

            <div
              className="hero-slide-left relative w-full max-w-md group"
              style={{ animationDelay: '260ms' }}
            >
              <div className="animate-float">
                {/* Decorative gradient glow ring */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500 to-accent-purple opacity-35 blur-xl group-hover:opacity-75 transition duration-700 animate-pulse-slow"></div>

                {/* Developer Terminal Box */}
                <div className="relative rounded-2xl bg-white/95 dark:bg-[#0E1526]/95 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-2xl backdrop-blur-xl transition-transform duration-300 group-hover:scale-[1.015]">
                  {/* Window header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Terminal className="w-3.5 h-3.5 text-brand-500" />
                      <span>nsr@nusara:~</span>
                    </div>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  </div>

                  {/* Profile snippet content */}
                  <div className="mt-4 sm:mt-5 space-y-3.5 sm:space-y-4 font-mono text-[11px] sm:text-sm">
                    <div className="text-slate-600 dark:text-slate-400 flex items-center">
                      <span>
                        <span className="text-brand-500 font-bold">$</span> cat developer.config.ts
                      </span>
                      <span className="inline-block w-2 h-4 ml-1.5 bg-brand-400 animate-blink" />
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200/80 dark:border-slate-800/80 space-y-1.5 sm:space-y-2 text-slate-700 dark:text-slate-300 break-words">
                      <p><span className="text-accent-purple font-semibold">name</span>: <span className="text-emerald-500">'Nusara Nuwanupul'</span>,</p>
                      <p><span className="text-accent-purple font-semibold">targetRole</span>: <span className="text-brand-400">'Software Engineer (Intern / Junior)'</span>,</p>
                      <p><span className="text-accent-purple font-semibold">university</span>: <span className="text-emerald-500">'Uva Wellassa University'</span>,</p>
                      <p><span className="text-accent-purple font-semibold">degree</span>: <span className="text-emerald-500">'BSc in Computer Science & Technology'</span>,</p>
                      <p><span className="text-accent-purple font-semibold">gradYear</span>: <span className="text-amber-400">2027</span>,</p>
                      <p><span className="text-accent-purple font-semibold">location</span>: <span className="text-emerald-500">'Matara, Sri Lanka'</span>,</p>
                      {/*<p><span className="text-accent-purple font-semibold">coreStack</span>: [
                        <span className="text-brand-400">'React'</span>,{' '}
                        <span className="text-brand-400">'Next.js'</span>,{' '}
                        <span className="text-brand-400">'Node'</span>,{' '}
                        <span className="text-brand-400">'TS'</span>
                      ],</p>{*/}
                      <p><span className="text-accent-purple font-semibold">status</span>: <span className="text-emerald-400">'Open for Software Engineering Roles'</span></p>
                    </div>

                    <div className="flex items-center justify-between pt-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Database Engine Online
                      </span>
                      <span className="font-mono text-brand-500">v1.0.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll down mouse-wheel indicator */}
        <div
          className={`mt-12 flex justify-center transition-all duration-500 ${scrolledPastHeroTop ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
            }`}
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-brand-500 transition-colors group"
          >
            <span className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 group-hover:border-brand-500 flex justify-center pt-1.5 transition-colors">
              <span className="w-1 h-1.5 rounded-full bg-brand-500 animate-scroll-wheel" />
            </span>
            <span className="text-[10px] tracking-widest uppercase">Scroll to explore</span>
          </a>
        </div>
      </div>

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </section>
  );
};
