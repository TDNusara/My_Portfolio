import React, { useState } from 'react';
import { Trophy, Calendar, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Achievement } from '../../types/portfolio';

interface AchievementsSectionProps {
  achievements: Achievement[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Karate', 'Sports', 'Academic', 'Leadership', 'Competitions', 'Awards'];

  // Only display categories that exist
  const activeCategories = categories.filter(
    (c) => c === 'All' || achievements.some((a) => a.category.toLowerCase() === c.toLowerCase())
  );

  const filtered =
    filterCategory === 'All'
      ? achievements
      : achievements.filter((a) => a.category.toLowerCase() === filterCategory.toLowerCase());

  return (
    <section id="achievements" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="HONORS & MILESTONES"
          title="Achievements & Honors"
          subtitle="Martial arts competitive excellence, academic merits, and leadership recognitions."
        />

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-12">
          {activeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filterCategory === cat
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                  : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat === 'Karate' ? '🥋 Karate' : cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 max-w-md mx-auto text-sm text-slate-500">
            No achievements recorded under this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 80, 320)} className="flex">
                <div
                  className="w-full p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      <Trophy className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium text-brand-600 dark:text-brand-400 bg-brand-500/10 border border-brand-500/20">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(item.dateAchieved).toLocaleDateString(undefined, {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  {item.evidenceUrl && (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-brand-500 hover:text-brand-600 font-semibold"
                    >
                      <span>Verification</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
