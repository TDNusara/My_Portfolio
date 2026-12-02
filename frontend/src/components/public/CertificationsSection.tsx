import React from 'react';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Certification } from '../../types/portfolio';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="VALIDATED CREDENTIALS"
          title="Certifications"
          subtitle="Accredited technical assessments and professional development certificates."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={Math.min(idx * 80, 320)} className="flex">
              <div
                className="w-full p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500 border border-brand-500/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">
                      {cert.issuingOrg}
                    </p>
                  </div>
                </div>

                {cert.credentialId && (
                  <p className="text-xs font-mono text-slate-500 mb-2">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {new Date(cert.issueDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  </span>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-brand-500 hover:text-brand-600 font-semibold"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
