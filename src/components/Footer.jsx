import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { personalInfo } from '../data/personal';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80 backdrop-blur-md pt-16 pb-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-display font-bold text-sm">
              PA
            </div>
            <span className="font-display font-bold text-lg text-white">
              {personalInfo.name}
            </span>
          </div>
          <p className="text-xs font-mono text-slate-400 max-w-sm">
            {personalInfo.tagline} | {personalInfo.subTitle}
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-xs font-mono text-slate-400">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
            data-cursor="hover"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            data-cursor="hover"
          >
            GitHub
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-cyan-400 transition-colors"
            data-cursor="hover"
          >
            Email
          </a>
        </div>

        {/* Back to top */}
        <MagneticButton>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all flex items-center gap-2 font-mono text-xs"
            aria-label="Scroll to top"
            data-cursor="hover"
          >
            <span>TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </MagneticButton>
      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-500">
        <div>
          © 2026 {personalInfo.name}. All rights reserved.
        </div>
        <div>
          Designed & Built with 3D Cybernetic Architecture.
        </div>
      </div>
    </footer>
  );
}
