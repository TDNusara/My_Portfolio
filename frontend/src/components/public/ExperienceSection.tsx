import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Experience } from '../../types/portfolio';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PROFESSIONAL BACKGROUND"
          title="Experience & Trajectory"
          subtitle="Hands-on engineering roles, software development engagements, and organizational contributions."
        />

        {experiences.length === 0 ? (
          <Reveal>
            <div className="text-center py-12 max-w-xl mx-auto rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 p-8">
              <Briefcase className="w-10 h-10 text-brand-500 mx-auto mb-3" />
              <h4 className="font-bold text-slate-800 dark:text-slate-200">Continuous Growth & Projects</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Active in collaborative university projects and full-stack system development. Experience records can be managed dynamically through the Admin Panel.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} direction={idx % 2 === 0 ? 'right' : 'left'} delay={idx * 90}>
                <div
                  className="relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 shadow-sm"
                >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.position}
                    </h3>
                    <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(exp.startDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                      {' - '}
                      {exp.isCurrent
                        ? 'Present'
                        : exp.endDate
                        ? new Date(exp.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })
                        : 'Present'}
                    </span>
                  </div>
                </div>

                {exp.location && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.location}</span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono">
                      {exp.employmentType}
                    </span>
                  </div>
                )}

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {exp.description}
                </p>

                {exp.responsibilities && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
                    <strong className="text-slate-700 dark:text-slate-300">Responsibilities:</strong>{' '}
                    {exp.responsibilities}
                  </div>
                )}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
