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
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="GET TO KNOW ME"
          title={`About ${firstName}`}
          subtitle="Focused on software engineering, full-stack web development, clean system architecture, and building practical software solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main narrative */}
          <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-base">
            {bioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {/* Leadership & Community Highlight */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-brand-500" />
                Leadership & Community Involvement
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Serving as a <strong className="text-slate-800 dark:text-slate-200 font-semibold">School Head Prefect</strong> strengthened my leadership, teamwork, and communication skills, while my role as <strong className="text-slate-800 dark:text-slate-200 font-semibold">Webmaster of the IEEE Robotics and Automation Society (IEEE RAS)</strong> at the IEEE Uva Wellassa University Student Branch has given me opportunities to contribute to technical and collaborative initiatives.
              </p>
            </div>

            {/* Dual Identity Highlight */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-amber-500" />
                The Karate Mindset in Software Engineering
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Beyond technology, I am an active <strong className="text-slate-800 dark:text-slate-200 font-semibold">Karate player</strong> and avid <strong className="text-slate-800 dark:text-slate-200 font-semibold">traveler</strong>. The rigorous discipline, focus under pressure, and adaptability learned through martial arts and travel directly shape my approach to writing clean, resilient code.
              </p>
            </div>
          </Reveal>

          {/* Quick Info Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Reveal direction="left" delay={100}>
              <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                <GraduationCap className="w-6 h-6 text-brand-500 mb-3 group-hover:scale-110 transition-transform" />
                <h5 className="font-bold text-sm text-slate-900 dark:text-white">Education</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Uva Wellassa University</p>
                <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mt-1">BSc Computer Science (2027)</p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={180}>
              <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-accent-purple/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                <MapPin className="w-6 h-6 text-accent-purple mb-3 group-hover:scale-110 transition-transform" />
                <h5 className="font-bold text-sm text-slate-900 dark:text-white">Location</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{profile?.location || 'Matara, Sri Lanka'}</p>
                <p className="text-xs font-mono text-slate-400 mt-1">Open to remote & onsite</p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={260}>
              <div className="h-full p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
                <Target className="w-6 h-6 text-emerald-500 mb-3 group-hover:scale-110 transition-transform" />
                <h5 className="font-bold text-sm text-slate-900 dark:text-white">Target Roles</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Full-Stack Developer & Software Engineer (Intern / Junior)
                </p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={340}>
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
    </section>
  );
};
