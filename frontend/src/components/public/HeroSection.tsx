import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { Profile } from '../../types/portfolio';

interface HeroSectionProps {
  profile?: Profile | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  const fullName = profile?.fullName || 'Nusara Nuwanupul';
  const headline = profile?.headline || 'Full-Stack Developer & Software Engineer | CS Undergraduate';
  const location = profile?.location || 'Matara, Sri Lanka';
  const githubUrl = profile?.githubUrl || 'https://github.com/TDNusara';
  const rawLinkedin = profile?.linkedinUrl || 'https://www.linkedin.com/in/nusara-nuwanupul';
  const linkedinUrl = rawLinkedin.startsWith('http') ? rawLinkedin : `https://${rawLinkedin}`;

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 dark:bg-brand-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-accent-purple/10 dark:bg-accent-purple/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-brand-600 dark:text-brand-300 bg-brand-500/10 border border-brand-500/20 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Seeking Full-Stack & SWE Roles</span>
              <span className="text-slate-400 dark:text-slate-600">|</span>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <MapPin className="w-3 h-3 text-brand-500" />
                {location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I'm <span className="gradient-text">{fullName}</span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200">
              {headline}
            </p>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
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
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-brand-500" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2.5 ml-2">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 hover:text-brand-500 text-slate-700 dark:text-slate-300 shadow-sm transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 hover:text-brand-500 text-slate-700 dark:text-slate-300 shadow-sm transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick tags */}
            <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span className="text-slate-400">Focus:</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                Full-Stack Development
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                Software Engineering
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                REST APIs & Databases
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                IEEE RAS Webmaster
              </span>
            </div>
          </div>

          {/* Right Column: Visual Developer Terminal Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative gradient glow ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500 to-accent-purple opacity-30 blur-xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>

              {/* Developer Terminal Box */}
              <div className="relative rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl backdrop-blur-xl">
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
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </div>

                {/* Profile snippet content */}
                <div className="mt-5 space-y-4 font-mono text-xs sm:text-sm">
                  <div className="text-slate-600 dark:text-slate-400">
                    <span className="text-brand-500 font-bold">$</span> cat developer.config.ts
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200/80 dark:border-slate-800/80 space-y-2 text-slate-700 dark:text-slate-300">
                    <p><span className="text-accent-purple font-semibold">name</span>: <span className="text-emerald-500">'Nusara Nuwanupul'</span>,</p>
                    <p><span className="text-accent-purple font-semibold">targetRole</span>: <span className="text-brand-400">'Full-Stack / Software Engineer'</span>,</p>
                    <p><span className="text-accent-purple font-semibold">university</span>: <span className="text-emerald-500">'Uva Wellassa University'</span>,</p>
                    <p><span className="text-accent-purple font-semibold">degree</span>: <span className="text-emerald-500">'BSc in Computer Science & Technology'</span>,</p>
                    <p><span className="text-accent-purple font-semibold">gradYear</span>: <span className="text-amber-400">2027</span>,</p>
                    <p><span className="text-accent-purple font-semibold">location</span>: <span className="text-emerald-500">'Matara, Sri Lanka'</span>,</p>
                    <p><span className="text-accent-purple font-semibold">coreStack</span>: [
                      <span className="text-brand-400">'React'</span>,{' '}
                      <span className="text-brand-400">'Next.js'</span>,{' '}
                      <span className="text-brand-400">'Node'</span>,{' '}
                      <span className="text-brand-400">'TS'</span>
                    ],</p>
                    <p><span className="text-accent-purple font-semibold">status</span>: <span className="text-emerald-400">'Open for SWE & Full-Stack Roles'</span></p>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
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
    </section>
  );
};
