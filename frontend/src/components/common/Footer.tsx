import React from 'react';
import { Github, Linkedin, Mail, MapPin, Heart, Shield } from 'lucide-react';
import { Logo } from './Logo';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { profile } = usePortfolio();
  const githubUrl = profile?.githubUrl || 'https://github.com/TDNusara';
  const rawLinkedin = profile?.linkedinUrl || 'https://www.linkedin.com/in/nusara-nuwanupul';
  const linkedinUrl = rawLinkedin.startsWith('http') ? rawLinkedin : `https://${rawLinkedin}`;
  const email = profile?.email || 'nusarabiz@gmail.com';
  const location = profile?.location || 'Matara, Sri Lanka';

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070A12] text-slate-600 dark:text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand info */}
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Aspiring Software Engineer & Computer Science Undergraduate at Uva Wellassa University.
              Actively seeking Software Engineering internships and junior engineering opportunities.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs font-mono text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              <span>{location}</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-brand-500 transition-colors">About Me</a></li>
              <li><a href="#projects" className="hover:text-brand-500 transition-colors">Featured Projects</a></li>
              <li><a href="#skills" className="hover:text-brand-500 transition-colors">Technical Skills</a></li>
              <li><a href="#experience" className="hover:text-brand-500 transition-colors">Experience & Education</a></li>
              <li><a href="#achievements" className="hover:text-brand-500 transition-colors">Achievements</a></li>
            </ul>
          </div>

          {/* Connect & Admin */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Connect
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-500 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-500 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${email}`}
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-500 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Admin Portal Gateway */}
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-500 dark:text-slate-500 dark:hover:text-brand-400 transition-colors group"
            >
              <Shield className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
              <span>Admin Management Portal</span>
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Nusara Nuwanupul (NSR). All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Node.js & PostgreSQL <Heart className="w-3 h-3 text-red-500 inline fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
