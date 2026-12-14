import React from 'react';
import { Award, Command, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'work', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'collab', label: 'Credentials' },
  { id: 'inquiry', label: 'Contact' },
];

export default function TopNav({ activeSection, onScrollTo, onOpenDrawer, onOpenPalette }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 sm:px-8 py-4 pointer-events-none">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4">
        {/* Brand mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('hero');
          }}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-2 text-sm font-semibold tracking-wide text-white"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#f4a896] to-[#8b74ff] text-[11px] font-bold text-[#070511] shadow-sm">
            R
          </span>
          <span className="font-display tracking-[0.1em] uppercase text-xs sm:text-sm">
            ROSHNA PARVEEN
          </span>
        </a>

        {/* Center nav */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full glass-pill px-2 py-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo(link.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Quick profile drawers & links */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDrawer('skills')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-2 text-xs font-medium text-white/85"
          >
            <FileText className="h-3.5 w-3.5 text-[#f4a896]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('credentials')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-2 text-xs font-medium text-white/85"
          >
            <Award className="h-3.5 w-3.5 text-[#8b74ff]" />
            <span>Certs</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden lg:inline-flex items-center justify-center rounded-full glass-pill p-2 text-white/80 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="hidden lg:inline-flex items-center justify-center rounded-full glass-pill p-2 text-white/80 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-2 text-xs font-mono text-white/80"
          >
            <Command className="h-3.5 w-3.5 text-[#f4a896]" />
            <span className="hidden sm:inline">⌘K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
