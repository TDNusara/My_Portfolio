import React from 'react';
import { X, ExternalLink, Github, Calendar, UserCheck, CheckCircle2, Tag } from 'lucide-react';
import { Project } from '../../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-4 sm:my-8 max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner / image */}
        {project.imageUrl && (
          <div className="relative h-44 sm:h-72 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0E1526] via-transparent to-black/30" />
          </div>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-medium text-brand-600 dark:text-brand-400 bg-brand-500/10 border border-brand-500/20">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {project.status || 'Completed'}
            </span>
            {project.isFeatured && (
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium text-amber-500 bg-amber-500/10 border border-amber-500/20">
                ★ Featured Project
              </span>
            )}
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-4">
              {project.projectRole && (
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-brand-500" />
                  Role: {project.projectRole}
                </span>
              )}
              {project.startDate && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {new Date(project.startDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}`}
                </span>
              )}
            </p>
          </div>

          {/* Full description */}
          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <p className="whitespace-pre-line">{project.fullDesc || project.shortDesc}</p>
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white mb-3">
                Key Features & Architecture
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat) => (
                  <li key={feat.id || feat.title} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-slate-900 dark:text-white font-medium">{feat.title}</strong>
                      {feat.description && `: ${feat.description}`}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t.id || t.name}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    <Tag className="w-3 h-3 text-brand-500" />
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Links */}
          <div className="pt-5 sm:pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 sm:gap-4">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/20 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demonstration</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
            <button
              onClick={onClose}
              type="button"
              className="w-full sm:w-auto sm:ml-auto py-2 text-xs font-mono text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-center"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
