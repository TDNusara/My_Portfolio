import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-purple p-[1.5px] shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-all duration-300">
        <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center">
          <span className="font-mono font-extrabold text-sm tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-accent-purple">
            NSR
          </span>
        </div>
      </div>
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
            Nusara Nuwanupul
          </span>
          <span className="text-[10px] font-mono tracking-wider text-slate-500 dark:text-slate-400">
            SOFTWARE & FULL-STACK
          </span>
        </div>
      )}
    </Link>
  );
};
