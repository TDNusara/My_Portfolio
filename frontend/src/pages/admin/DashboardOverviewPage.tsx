import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  Mail,
  ArrowUpRight,
  PlusCircle,
  Eye,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { AdminAPI } from '../../services/api';

export const DashboardOverviewPage: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await AdminAPI.getStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const counts = stats?.counts || {
    projects: 2,
    featuredProjects: 2,
    skills: 27,
    experiences: 1,
    educations: 1,
    certifications: 0,
    achievements: 2,
    unreadMessages: 0,
    totalMessages: 0,
  };

  const statCards = [
    { title: 'Total Projects', value: counts.projects, path: '/admin/projects', icon: FolderGit2, color: 'text-brand-500', bg: 'bg-brand-500/10 border-brand-500/20' },
    { title: 'Featured Projects', value: counts.featuredProjects, path: '/admin/projects', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
    { title: 'Skills Catalog', value: counts.skills, path: '/admin/skills', icon: Cpu, color: 'text-accent-purple', bg: 'bg-accent-purple/10 border-accent-purple/20' },
    { title: 'Experience Records', value: counts.experiences, path: '/admin/experience', icon: Briefcase, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { title: 'Education Milestones', value: counts.educations, path: '/admin/education', icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' },
    { title: 'Achievements & Karate', value: counts.achievements, path: '/admin/achievements', icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/20' },
    { title: 'Certifications', value: counts.certifications, path: '/admin/certifications', icon: Award, color: 'text-rose-500', bg: 'bg-rose-500/10 border-rose-500/20' },
    { title: 'Unread Messages', value: counts.unreadMessages, path: '/admin/messages', icon: Mail, color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/20', highlight: counts.unreadMessages > 0 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-500/10 via-accent-purple/10 to-transparent border border-brand-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-semibold text-brand-500">
            ADMINISTRATOR CONSOLE
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Welcome back, Nusara!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage your developer portfolio, projects, skills, and visitor messages dynamically.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Project</span>
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium bg-white dark:bg-[#0E1526] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>Preview Site</span>
          </a>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div>
        <h2 className="text-sm font-mono uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300 mb-4">
          Content Metrics Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.path}
                className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl border ${card.bg} ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div>
                  <div className="text-3xl font-black text-slate-900 dark:text-white">
                    {loading ? '-' : card.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                    {card.title}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Access Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/profile"
          className="p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition-all group"
        >
          <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
            Update Profile & Bio
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Modify your headline, location, contact email, social media links, and about narrative without changing source code.
          </p>
        </Link>

        <Link
          to="/admin/skills"
          className="p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition-all group"
        >
          <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
            Manage Skill Catalog
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Add new frameworks, databases, DevOps tools, or soft skills. Adjust proficiency sliders and category assignments.
          </p>
        </Link>

        <Link
          to="/admin/messages"
          className="p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition-all group"
        >
          <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
            Visitor Messages Inbox
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Review inquiries submitted through your public portfolio contact form. Mark as read or archive with one click.
          </p>
        </Link>
      </div>
    </div>
  );
};
