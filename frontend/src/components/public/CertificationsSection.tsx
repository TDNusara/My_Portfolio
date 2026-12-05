import React, { useState } from 'react';
import { Award, Calendar, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { Certification } from '../../types/portfolio';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);

  if (certifications.length === 0) return null;

  const isPdf = (url?: string | null) => !!url && url.toLowerCase().endsWith('.pdf');

  return (
    <section
      id="certifications"
      className="py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="VALIDATED CREDENTIALS"
          title="Certifications"
          subtitle="Accredited technical courses, industry certifications, and professional development credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={Math.min(idx * 80, 320)} className="flex">
              <div className="w-full rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div>
                  {/* Certificate Image Preview Banner (when uploaded as image) */}
                  {cert.certificateUrl && !isPdf(cert.certificateUrl) && (
                    <div
                      onClick={() => setPreviewCert(cert)}
                      className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer group border-b border-slate-100 dark:border-slate-800"
                    >
                      <img
                        src={cert.certificateUrl}
                        alt={cert.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-black/70 text-white backdrop-blur-sm">
                          <Eye className="w-3.5 h-3.5" />
                          View Certificate
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 pb-2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500 border border-brand-500/20 shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {cert.name}
                        </h3>
                        <p className="text-xs text-brand-600 dark:text-brand-400 font-medium mt-0.5">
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
                </div>

                <div className="px-6 pb-6 pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {new Date(cert.issueDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {cert.certificateUrl &&
                      (isPdf(cert.certificateUrl) ? (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-500 hover:text-emerald-600 font-semibold"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Certificate</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="inline-flex items-center gap-1 text-emerald-500 hover:text-emerald-600 font-semibold"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      ))}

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
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox Modal */}
      {previewCert && previewCert.certificateUrl && (
        <div
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl animate-scale-in"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {previewCert.name}
                </h3>
                <p className="text-xs text-brand-500">{previewCert.issuingOrg}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-300"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-slate-100 dark:bg-[#070A12] flex justify-center">
              <img
                src={previewCert.certificateUrl}
                alt={previewCert.name}
                className="max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
