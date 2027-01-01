import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Education } from '../../types/portfolio';

interface EducationSectionProps {
  educations: Education[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ educations }) => {
  return (
    <section id="education" className="py-16 sm:py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="ACADEMIC FOUNDATION"
          title="Education"
          subtitle="Formal academic studies in Computer Science and Technology."
        />

        <div className="max-w-3xl mx-auto space-y-6">
          {educations.map((edu, idx) => (
            <Reveal key={edu.id} direction={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 90}>
              <div
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500 border border-brand-500/20 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 self-start sm:self-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    Expected Graduation: <strong className="text-brand-500">{edu.expectedGraduation || '2027'}</strong>
                  </span>
                </div>
              </div>

              {edu.location && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4 pl-0 sm:pl-12">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{edu.location}</span>
                  {edu.fieldOfStudy && (
                    <>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span>Field: {edu.fieldOfStudy}</span>
                    </>
                  )}
                </div>
              )}

              {edu.description && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed sm:pl-12">
                  {edu.description}
                </p>
              )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
