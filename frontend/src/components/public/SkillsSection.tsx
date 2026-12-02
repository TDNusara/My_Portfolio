import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Skill } from '../../types/portfolio';
import { Code, Database, Server, Cloud, Wrench, Heart } from 'lucide-react';

interface SkillsSectionProps {
  skills: Skill[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const categories = [
    { key: 'All', label: 'All Skills', icon: Code },
    { key: 'Frontend', label: 'Frontend', icon: Code },
    { key: 'Backend', label: 'Backend', icon: Server },
    { key: 'Databases', label: 'Databases', icon: Database },
    { key: 'DevOps & Cloud', label: 'DevOps / Cloud', icon: Cloud },
    { key: 'Tools', label: 'Tools', icon: Wrench },
    { key: 'Soft Skills', label: 'Soft Skills', icon: Heart },
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="skills" className="py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TECHNICAL CAPABILITIES"
          title="Skills & Expertise"
          subtitle="Proficiency across frontend, backend architectures, databases, and engineering workflows."
        />

        {/* Category switcher pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                    : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSkills.map((skill, idx) => (
            <Reveal key={skill.id || skill.name} delay={Math.min(idx * 40, 320)} duration={480}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:shadow-lg hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-brand-600 dark:text-brand-400">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Category tag */}
                <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mb-3">
                  {skill.category}
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-purple skill-bar-shimmer transition-all duration-700 ease-out"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
