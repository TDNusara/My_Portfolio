import React, { useEffect, useState } from 'react';
import { Award, Calendar, ExternalLink, Eye, FileText, Globe, X } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { PdfThumbnail, getCertificationPdfEndpoint, getCertificationThumbnailEndpoint } from '../common/PdfThumbnail';
import { Certification } from '../../types/portfolio';
import { getCertificateUrlInfo } from '../../utils/certificateUrl';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [pdfModalError, setPdfModalError] = useState(false);

  const previewInfo = previewCert ? getCertificateUrlInfo(previewCert.certificateUrl) : null;

  useEffect(() => {
    const isPdfOrDrive = previewInfo?.kind === 'pdf' || previewInfo?.kind === 'google-drive';
    if (!previewCert || !isPdfOrDrive) {
      setPdfBlobUrl(null);
      setPdfModalError(false);
      return;
    }

    let objectUrl: string | null = null;
    let cancelled = false;
    const controller = new AbortController();

    setPdfBlobUrl(null);
    setPdfModalError(false);

    fetch(getCertificationPdfEndpoint(previewCert.id), { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setPdfBlobUrl(objectUrl);
      })
      .catch((err) => {
        if (!cancelled && err?.name !== 'AbortError') {
          setPdfModalError(true);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [previewCert?.id, previewInfo?.kind]);

  if (certifications.length === 0) return null;

  const markThumbFailed = (id: string) => {
    setFailedThumbs((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-[#070A12]/50 border-y border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="VALIDATED CREDENTIALS"
          title="Certifications"
          subtitle="Accredited technical courses, industry certifications, and professional development credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => {
            const urlInfo = getCertificateUrlInfo(cert.certificateUrl);
            const showThumb = Boolean(urlInfo?.thumbnailUrl && !failedThumbs[cert.id]);
            const canPreviewModal = Boolean(
              urlInfo &&
                (urlInfo.previewEmbedUrl || (urlInfo.kind === 'image' && !failedThumbs[cert.id]))
            );

            return (
              <Reveal key={cert.id} delay={Math.min(idx * 80, 320)} className="flex">
                <div className="w-full rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden">
                  <div>
                    {/* Certificate Preview Banner */}
                    {urlInfo && (
                      canPreviewModal ? (
                        <div
                          onClick={() => setPreviewCert(cert)}
                          className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer group border-b border-slate-100 dark:border-slate-800"
                        >
                          {urlInfo.kind === 'pdf' ? (
                            <PdfThumbnail
                              certId={cert.id}
                              certificateUrl={cert.certificateUrl}
                              alt={cert.name}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              fallback={
                                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-500/10 via-slate-100 to-emerald-500/10 dark:from-brand-500/15 dark:via-slate-900 dark:to-emerald-500/10 px-4 text-center">
                                  <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-800/80 text-brand-500 shadow-sm">
                                    <FileText className="w-6 h-6" />
                                  </div>
                                  <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                                    PDF Certificate
                                  </span>
                                </div>
                              }
                            />
                          ) : urlInfo.kind === 'google-drive' ? (
                            !failedThumbs[cert.id] ? (
                              <img
                                src={getCertificationThumbnailEndpoint(cert.id)}
                                alt={cert.name}
                                onError={() => markThumbFailed(cert.id)}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <PdfThumbnail
                                certId={cert.id}
                                certificateUrl={cert.certificateUrl}
                                alt={cert.name}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                fallback={
                                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-500/10 via-slate-100 to-emerald-500/10 dark:from-brand-500/15 dark:via-slate-900 dark:to-emerald-500/10 px-4 text-center">
                                    <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-800/80 text-brand-500 shadow-sm">
                                      <FileText className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                                      Google Drive Certificate
                                    </span>
                                  </div>
                                }
                              />
                            )
                          ) : showThumb && urlInfo.thumbnailUrl ? (
                            <img
                              src={urlInfo.thumbnailUrl}
                              alt={cert.name}
                              referrerPolicy="no-referrer"
                              onError={() => markThumbFailed(cert.id)}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-500/10 via-slate-100 to-emerald-500/10 dark:from-brand-500/15 dark:via-slate-900 dark:to-emerald-500/10 px-4 text-center">
                              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-800/80 text-brand-500 shadow-sm">
                                <FileText className="w-6 h-6" />
                              </div>
                              <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                                Certificate Preview
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-black/70 text-white backdrop-blur-sm">
                              <Eye className="w-3.5 h-3.5" />
                              View Certificate
                            </span>
                          </div>
                        </div>
                      ) : (
                        <a
                          href={urlInfo.openUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-brand-500/10 via-slate-100 to-emerald-500/10 dark:from-brand-500/15 dark:via-slate-900 dark:to-emerald-500/10 flex flex-col items-center justify-center gap-2 border-b border-slate-100 dark:border-slate-800 px-4 text-center group"
                        >
                          <div className="p-3 rounded-2xl bg-white/85 dark:bg-slate-800/85 text-brand-500 shadow-sm group-hover:scale-105 transition-transform">
                            <Globe className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                            Online Certificate
                          </span>
                          {urlInfo.hostname && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-brand-600 dark:text-brand-400">
                              <span>{urlInfo.hostname}</span>
                              <ExternalLink className="w-3 h-3" />
                            </span>
                          )}
                        </a>
                      )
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
                      {urlInfo &&
                        (canPreviewModal ? (
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="inline-flex items-center gap-1 text-emerald-500 hover:text-emerald-600 font-semibold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                        ) : (
                          <a
                            href={urlInfo.openUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-500 hover:text-emerald-600 font-semibold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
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
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox / Drive Embed Modal */}
      {previewCert && previewInfo && (
        <div
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full my-4 sm:my-0 bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl animate-scale-in"
          >
            <div className="flex items-center justify-between gap-2 sm:gap-4 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {previewCert.name}
                </h3>
                <p className="text-xs text-brand-500 truncate">{previewCert.issuingOrg}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewInfo.openUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-xl text-xs font-semibold bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 transition-colors"
                >
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <span className="sm:hidden">Open</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-300"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-slate-100 dark:bg-[#070A12] flex flex-col items-center justify-center">
              {previewInfo.kind === 'pdf' || (previewInfo.kind === 'google-drive' && !pdfModalError) ? (
                pdfBlobUrl ? (
                  <iframe
                    src={pdfBlobUrl}
                    title={previewCert.name}
                    className="w-full h-[62vh] sm:h-[72vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                ) : pdfModalError ? (
                  <div className="w-full h-56 sm:h-64 flex flex-col items-center justify-center gap-3 text-center px-4">
                    <FileText className="w-8 h-8 text-slate-400" />
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Unable to embed this PDF directly. Click below to open it in a new tab.
                    </p>
                    <a
                      href={previewInfo.openUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white"
                    >
                      <span>Open Certificate PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="w-full h-[62vh] sm:h-[72vh] flex items-center justify-center text-xs font-mono text-slate-500">
                    Loading certificate preview...
                  </div>
                )
              ) : previewInfo.previewEmbedUrl ? (
                <iframe
                  src={previewInfo.previewEmbedUrl}
                  title={previewCert.name}
                  className="w-full h-[62vh] sm:h-[72vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  allow="autoplay"
                />
              ) : (
                <img
                  src={previewInfo.openUrl}
                  alt={previewCert.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto rounded-xl object-contain"
                />
              )}
              {previewInfo.isGoogleDrive && (
                <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  If the Google Drive preview looks blank, make sure the file sharing permission is set to &ldquo;Anyone with the link&rdquo;, or click &ldquo;Open in New Tab&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
