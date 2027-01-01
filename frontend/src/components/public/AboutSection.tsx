import React from 'react';
import { Award, Compass, GraduationCap, MapPin, Shield, Target } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Profile } from '../../types/portfolio';

interface AboutSectionProps {
  profile?: Profile | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  const firstName = (profile?.fullName || 'Nusara').split(' ')[0];
  const bioParagraphs = profile?.fullBio
    ? profile.fullBio.split(/\n\s*\n/).filter(Boolean)
    : [
      'I’m a Computer Science and Technology undergraduate at Uva Wellassa University (Expected Graduation: 2027), based in Matara, Sri Lanka, with a strong interest in software engineering and full-stack web development. I enjoy building practical, user-focused applications and turning ideas into functional software.',
      'Through university and personal projects, I have gained hands-on experience across the full development stack — working with React, Next.js, TypeScript, JavaScript, Tailwind CSS, Node.js, PHP, Java, Python, MongoDB, PostgreSQL, and MySQL, alongside REST APIs, Git/GitHub, Docker, AWS, and Firebase.',
      'I’m passionate about continuous learning, software development, and building technology that solves real-world problems. I’m always interested in connecting with developers, engineers, and technology communities to learn, collaborate, and grow.',
    ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="GET TO KNOW ME"
          title={`About ${firstName}`}
          subtitle="Focused on software engineering, clean system architecture, full-stack development, and building practical software solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Main narrative */}
          <Reveal
            direction="right"
            delay={80}
            className="lg:col-span-7 h-full flex flex-col justify-between gap-6 text-slate-600 dark:text-slate-300 leading-relaxed text-base"
          >
            <div className="space-y-5">
              {bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-4">
              {/* Leadership & Community Highlight */}
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-brand-500 shrink-0" />
                  Leadership & Community Involvement
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Serving as a <strong className="text-slate-800 dark:text-slate-200 font-semibold">School Head Prefect</strong> strengthened my leadership, teamwork, and communication skills, while my role as <strong className="text-slate-800 dark:text-slate-200 font-semibold">Webmaster of the IEEE Robotics and Automation Society (IEEE RAS)</strong> at the IEEE Uva Wellassa University Student Branch has given me opportunities to contribute to technical and collaborative initiatives.
                </p>
              </div>

              {/* Dual Identity Highlight */}
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-amber-500 shrink-0" />
                  The Karate Mindset in Software Engineering
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Beyond technology, I am an active <strong className="text-slate-800 dark:text-slate-200 font-semibold">Karate player</strong> and avid <strong className="text-slate-800 dark:text-slate-200 font-semibold">traveler</strong>. The rigorous discipline, focus under pressure, and adaptability learned through martial arts and travel directly shape my approach to writing clean, resilient code.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Portrait + Quick Info Grid */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between gap-5">
            <Reveal direction="left" delay={60} className="flex-1 flex">
              <div className="w-full flex flex-col justify-between relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-500/15 via-white to-accent-purple/15 dark:from-brand-500/20 dark:via-[#0E1526] dark:to-accent-purple/20 border border-slate-200 dark:border-slate-800 shadow-lg hover:border-brand-500/50 transition-all duration-300 group">
                {/* Ambient glow behind cutout */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-accent-purple/20 blur-3xl" />

                <div className="relative flex-1 pt-3 px-4 sm:px-6 flex justify-center items-end min-h-[220px] sm:min-h-[260px] max-h-[340px]">
                  <img
                    src="/My%20pic.png"
                    alt={profile?.fullName || 'Nusara Nuwanupul'}
                    className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(15,23,42,0.18)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)] group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                {/* Subtle identity footer bar */}
                <div className="relative px-5 py-3.5 bg-white/80 dark:bg-[#0B1020]/85 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {profile?.fullName || 'Nusara Nuwanupul'}
                    </p>
                    <p className="text-[11px] font-mono text-brand-600 dark:text-brand-400 leading-snug mt-0.5">
                      CS Undergraduate
                    </p>
                  </div>
                  {profile?.openForWork !== false && (
                    <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Open to work
                    </span>
                  )}
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Reveal direction="left" delay={100} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                  <GraduationCap className="w-6 h-6 text-brand-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Education</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Uva Wellassa University</p>
                  <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mt-1">BSc Computer Science (2027)</p>
                </div>
              </Reveal>

              <Reveal direction="left" delay={180} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-accent-purple/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                  <MapPin className="w-6 h-6 text-accent-purple mb-3 group-hover:scale-110 transition-transform" />
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Location</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{profile?.location || 'Matara, Sri Lanka'}</p>
                  <p className="text-xs font-mono text-slate-400 mt-1">Open to remote & onsite</p>
                </div>
              </Reveal>

              <Reveal direction="left" delay={260} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                  <Target className="w-6 h-6 text-emerald-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Target Roles</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Software Engineer (Intern / Associate / Junior)
                  </p>
                </div>
              </Reveal>

              <Reveal direction="left" delay={340} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                  <Compass className="w-6 h-6 text-amber-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">Leadership & Interests</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    IEEE RAS Webmaster • Head Prefect • Karate 🥋 • Travel ✈️
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
