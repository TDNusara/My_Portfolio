import React from 'react';
import { Award, BookOpen, Compass, GraduationCap, MapPin, Target, User } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Profile } from '../../types/portfolio';

interface AboutSectionProps {
  profile?: Profile | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="GET TO KNOW ME"
          title="About Nusara Nuwanupul"
          subtitle="A blend of analytical computer science engineering, disciplined martial arts, and global curiosity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-base">
            <p>
              I am a Computer Science undergraduate currently pursuing my{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">
                BSc in Computer Science and Technology at Uva Wellassa University
              </strong>
              , with expected graduation in 2027. Based in{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Matara, Sri Lanka</strong>,
              my journey is driven by an unyielding desire to master software development from foundational algorithms to full-stack distributed systems.
            </p>

            <p>
              My technical focus spans robust modern frontend engineering with React & TypeScript to scalable, reliable backend REST API architectures using Node.js, Express, Java, Python, and relational/NoSQL databases like PostgreSQL and MongoDB.
            </p>

            {/* Dual Identity Highlight */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-amber-500" />
                The Karate Mindset in Software Engineering
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Beyond technology, I am an active <strong className="text-slate-800 dark:text-slate-200 font-semibold">Karate player</strong>. The rigorous discipline, focus under pressure, and relentless pursuit of continuous self-improvement learned on the dojo floor directly inform my work ethic as a developer: write clean code, solve complex bugs methodically, and never stop iterating.
              </p>
            </div>

            <p>
              When I step away from code and training, I am an avid <strong className="text-slate-900 dark:text-white font-semibold">traveler</strong>. Exploring new landscapes across Sri Lanka and beyond expands my perspective, sharpens my adaptability, and inspires creative problem-solving.
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800">
              <GraduationCap className="w-6 h-6 text-brand-500 mb-3" />
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Education</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Uva Wellassa University</p>
              <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mt-1">BSc Computer Science (2027)</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800">
              <MapPin className="w-6 h-6 text-accent-purple mb-3" />
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Location</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Matara, Sri Lanka</p>
              <p className="text-xs font-mono text-slate-400 mt-1">Open to remote & onsite</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800">
              <Target className="w-6 h-6 text-emerald-500 mb-3" />
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Career Goal</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Full-Stack Software Engineer building scalable enterprise products.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800">
              <Compass className="w-6 h-6 text-amber-500 mb-3" />
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Personal Passions</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Karate Player 🥋 • Global Traveler ✈️ • Tech Enthusiast 💻
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
