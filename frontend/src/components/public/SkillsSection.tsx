import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Skill } from '../../types/portfolio';
import { Code, Database, Server, Cloud, Wrench, Heart, Sparkles, Layers } from 'lucide-react';

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_META: Record<
  string,
  {
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    accentClass: string;
    iconBgClass: string;
  }
> = {
  Frontend: {
    label: 'Frontend Development',
    subtitle: 'Interactive, responsive & type-safe UI engineering',
    icon: Code,
    accentClass: 'text-brand-500',
    iconBgClass: 'bg-brand-500/10 border-brand-500/20 text-brand-500',
  },
  Backend: {
    label: 'Backend Engineering',
    subtitle: 'REST APIs, business logic & server-side services',
    icon: Server,
    accentClass: 'text-accent-purple',
    iconBgClass: 'bg-accent-purple/10 border-accent-purple/20 text-accent-purple',
  },
  Databases: {
    label: 'Databases & Data Modeling',
    subtitle: 'Relational & NoSQL schema design and querying',
    icon: Database,
    accentClass: 'text-emerald-500',
    iconBgClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
  },
  'DevOps & Cloud': {
    label: 'DevOps, APIs & Cloud',
    subtitle: 'Containerization, cloud hosting & integrations',
    icon: Cloud,
    accentClass: 'text-sky-500',
    iconBgClass: 'bg-sky-500/10 border-sky-500/20 text-sky-500',
  },
  Tools: {
    label: 'Developer Tools & Workflow',
    subtitle: 'Version control & collaborative engineering',
    icon: Wrench,
    accentClass: 'text-amber-500',
    iconBgClass: 'bg-amber-500/10 border-amber-500/20 text-amber-500',
  },
  'Soft Skills': {
    label: 'Leadership & Soft Skills',
    subtitle: 'Teamwork, communication & problem-solving mindset',
    icon: Heart,
    accentClass: 'text-rose-500',
    iconBgClass: 'bg-rose-500/10 border-rose-500/20 text-rose-500',
  },
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const categories = [
    { key: 'All', label: 'All Skills', icon: Layers },
    { key: 'Frontend', label: 'Frontend', icon: Code },
    { key: 'Backend', label: 'Backend', icon: Server },
    { key: 'Databases', label: 'Databases', icon: Database },
    { key: 'DevOps & Cloud', label: 'DevOps / Cloud', icon: Cloud },
    { key: 'Tools', label: 'Tools', icon: Wrench },
    { key: 'Soft Skills', label: 'Soft Skills', icon: Heart },
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  // Group skills by category preserving display order
  const groupedCategories = categories
    .filter((c) => c.key !== 'All')
    .filter((c) => activeCategory === 'All' || c.key.toLowerCase() === activeCategory.toLowerCase())
    .map((cat) => ({
      ...cat,
      items: skills.filter((s) => s.category.toLowerCase() === cat.key.toLowerCase()),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TECHNICAL CAPABILITIES"
          title="Skills & Expertise"
          subtitle="Technologies, frameworks, and engineering strengths across the full software development lifecycle."
        />

        {/* Category switcher pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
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

        {/* Categorized Tech Stack Cards (No Percentages) */}
        <div
          className={`grid gap-6 ${
            groupedCategories.length === 1
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {groupedCategories.map((group, idx) => {
            const meta = CATEGORY_META[group.key] || {
              label: group.label,
              subtitle: '',
              icon: group.icon,
              accentClass: 'text-brand-500',
              iconBgClass: 'bg-brand-500/10 border-brand-500/20 text-brand-500',
            };
            const Icon = meta.icon;

            return (
              <Reveal
                key={group.key}
                direction={idx % 2 === 0 ? 'right' : 'left'}
                delay={Math.min(idx * 80, 320)}
                className="flex"
              >
                <div className="w-full p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-2xl border ${meta.iconBgClass} group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {meta.label}
                          </h3>
                          {meta.subtitle && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {meta.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                        {group.items.length}
                      </span>
                    </div>

                    {/* Skill Badges / Pills */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill.id || skill.name}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all duration-200 hover:-translate-y-0.5 ${
                            skill.isFeatured
                              ? 'bg-brand-500/10 border-brand-500/30 text-brand-700 dark:text-brand-300 hover:border-brand-500'
                              : 'bg-slate-50 dark:bg-[#070A12] border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-brand-500/40'
                          }`}
                        >
                          {skill.isFeatured ? (
                            <Sparkles className="w-3 h-3 text-brand-500 shrink-0" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0" />
                          )}
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Subtle legend */}
        <div className="mt-8 flex items-center justify-center gap-6 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-brand-500" />
            Core Stack / Highlighted
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
            Experienced
          </span>
        </div>
      </div>
    </section>
  );
};
