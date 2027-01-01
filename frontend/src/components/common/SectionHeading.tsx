import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  centered = true,
}) => {
  return (
    <Reveal direction="up" duration={550}>
      <div className={`mb-8 sm:mb-12 ${centered ? 'text-center mx-auto max-w-2xl' : 'text-left'}`}>
        {badge && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium text-brand-600 dark:text-brand-400 bg-brand-500/10 border border-brand-500/20 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></span>
            {badge}
          </div>
        )}
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        <div
          aria-hidden="true"
          className={`relative mt-3 h-[2px] w-24 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden heading-beam ${
            centered ? 'mx-auto' : ''
          }`}
        />
        {subtitle && (
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
};
