import React from 'react';
import {
  X,
  Printer,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { profile, skills, experiences, educations, achievements, projects } = usePortfolio();

  if (!isOpen) return null;

  const fullName = profile?.fullName || 'Nusara Nuwanupul';
  const headline = profile?.headline || 'Software Engineer | CS Undergraduate';
  const email = profile?.email || 'nusarabiz@gmail.com';
  const location = profile?.location || 'Matara, Sri Lanka';
  const phone = profile?.phone || '+94771497641';
  const githubUrl = profile?.githubUrl || 'https://github.com/TDNusara';
  const rawLinkedin = profile?.linkedinUrl || 'https://www.linkedin.com/in/nusara-nuwanupul';
  const linkedinUrl = rawLinkedin.startsWith('http') ? rawLinkedin : `https://${rawLinkedin}`;

  const technicalSkills = skills.filter((s) => s.category !== 'Soft Skills');
  const softSkills = skills.filter((s) => s.category === 'Soft Skills');

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-4 sm:my-8 animate-scale-in"
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080C16]">
          <span className="font-mono text-[11px] sm:text-xs font-semibold text-brand-500 uppercase tracking-wider truncate">
            CV — {fullName}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CV Body */}
        <div className="p-4 sm:p-10 space-y-6 sm:space-y-8 max-h-[82vh] overflow-y-auto text-slate-700 dark:text-slate-300">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {fullName}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-brand-600 dark:text-brand-400 mt-1">
              {headline}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                {location}
              </span>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-brand-500">
                <Mail className="w-3.5 h-3.5 text-brand-500" />
                {email}
              </a>
              {phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-500" />
                  {phone}
                </span>
              )}
              <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-brand-500">
                <Github className="w-3.5 h-3.5 text-brand-500" />
                GitHub
              </a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-brand-500">
                <Linkedin className="w-3.5 h-3.5 text-brand-500" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
              Professional Summary
            </h3>
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {profile?.shortBio || profile?.fullBio}
            </p>
          </div>

          {/* Education */}
          {educations.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-brand-500" />
                Education
              </h3>
              <div className="space-y-3">
                {educations.map((edu) => (
                  <div key={edu.id} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">{edu.degree}</div>
                      <div className="text-xs text-brand-600 dark:text-brand-400">{edu.institution}</div>
                      {edu.description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{edu.description}</p>}
                    </div>
                    <span className="text-xs font-mono text-slate-500 shrink-0">
                      Expected {edu.expectedGraduation || '2027'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {experiences.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-brand-500" />
                Experience & Leadership
              </h3>
              <div className="space-y-3">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="font-bold text-sm text-slate-900 dark:text-white">{exp.position}</div>
                      <span className="text-xs font-mono text-slate-500">
                        {new Date(exp.startDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })} -{' '}
                        {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : 'Present'}
                      </span>
                    </div>
                    <div className="text-xs text-brand-600 dark:text-brand-400">{exp.organization}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical & Soft Skills */}
          {skills.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-brand-500" />
                Skills
              </h3>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">Technical: </span>
                  <span>{technicalSkills.map((s) => s.name).join(' • ')}</span>
                </div>
                {softSkills.length > 0 && (
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">Soft Skills: </span>
                    <span>{softSkills.map((s) => s.name).join(' • ')}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Featured Projects */}
          {projects.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                Key Projects
              </h3>
              <div className="space-y-3">
                {projects.slice(0, 4).map((proj) => (
                  <div key={proj.id}>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{proj.title}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{proj.shortDesc}</p>
                    {proj.technologies?.length > 0 && (
                      <div className="text-[11px] font-mono text-brand-600 dark:text-brand-400 mt-1">
                        Stack: {proj.technologies.map((t) => t.name).join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-500" />
                Achievements & Leadership
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                {achievements.map((a) => (
                  <li key={a.id}>
                    <strong className="text-slate-900 dark:text-white">{a.title}:</strong> {a.description}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
