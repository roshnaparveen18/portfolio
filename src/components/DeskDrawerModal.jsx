import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Milestone,
  Search,
  X,
} from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills & Resume', icon: Code2 },
  { id: 'credentials', label: 'Certifications', icon: Award },
  { id: 'milestones', label: 'Milestones', icon: Milestone },
];

export default function DeskDrawerModal({
  isOpen,
  activeTab,
  setActiveTab,
  focusItemId,
  onClose,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
  }, [isOpen, activeTab, focusItemId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  const filteredCredentials = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CREDENTIALS;
    return CREDENTIALS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.detail.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredSkillGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SKILL_GROUPS;
    return SKILL_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.level.toLowerCase().includes(q) ||
          group.category.toLowerCase().includes(q)
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040e]/80 p-3 sm:p-6 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setQuery('');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#070511] font-semibold'
                      : 'bg-white/[0.06] text-white/70 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {activeTab !== 'milestones' && (
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter..."
                  className="w-40 sm:w-56 rounded-full border border-white/15 bg-[#070511]/60 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-[#f4a896] focus:outline-none"
                />
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="rounded-full border border-white/15 bg-white/[0.06] p-2 text-white/75 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {activeTab === 'projects' && (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredProjects.map((project) => {
                const isFocused = focusItemId === project.id;
                return (
                  <article
                    key={project.id}
                    className={`rounded-2xl border p-5 space-y-4 transition-colors ${
                      isFocused
                        ? 'border-[#f4a896]/70 bg-white/[0.08]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4a896]">
                          {project.badge}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="text-xs text-white/60">{project.subtitle}</p>
                      </div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-12 w-16 rounded-lg border border-white/10 bg-[#070511]/60 p-1 object-contain"
                      />
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-white/75">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 border-t border-white/10 pt-3">
                      {project.highlights.map((hl) => (
                        <li key={hl} className="text-xs text-white/70 flex gap-2">
                          <span className="text-[#f4a896]">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-[11px] text-white/45">
                        {project.statusNote}
                      </span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#f4a896] hover:underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/roshna-photo.jpg"
                    alt={PROFILE.name}
                    className="h-14 w-14 rounded-xl object-cover border border-white/20"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </h3>
                    <p className="font-mono text-xs text-[#f4a896]">
                      {PROFILE.role} · {PROFILE.cgpa}
                    </p>
                    <p className="text-xs text-white/60">{PROFILE.college}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-white/85"
                  >
                    <Github className="h-3.5 w-3.5 text-[#f4a896]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-white/85"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-[#8b74ff]" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {filteredSkillGroups.map((group) => (
                  <div
                    key={group.id}
                    className={`rounded-2xl border p-5 space-y-3 ${
                      focusItemId === group.id
                        ? 'border-[#f4a896]/70 bg-white/[0.08]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#f4a896]">
                      {group.category}
                    </h4>
                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <div key={item.name} className="border-t border-white/10 pt-2.5 first:border-t-0 first:pt-0">
                          <div className="text-sm font-semibold text-white">{item.name}</div>
                          <div className="mt-0.5 text-xs text-white/65">{item.level}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#8b74ff]">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Record</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="rounded-xl border border-white/10 bg-[#070511]/50 p-3.5">
                      <div className="font-mono text-[11px] text-[#f4a896]">{edu.period}</div>
                      <div className="mt-1 text-sm font-semibold text-white">{edu.degree}</div>
                      <div className="mt-0.5 text-xs text-white/60">{edu.school}</div>
                      <div className="mt-1.5 font-mono text-xs text-[#ffd6c9]">{edu.score}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCredentials.map((cred) => (
                <article
                  key={cred.id}
                  className={`rounded-2xl border p-5 space-y-2.5 ${
                    focusItemId === cred.id
                      ? 'border-[#8b74ff] bg-white/[0.08]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <p className="font-mono text-[11px] text-[#f4a896]">{cred.issuer}</p>
                  <h3 className="font-display text-lg font-semibold text-white">{cred.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-white/70">{cred.detail}</p>
                  {cred.verifyUrl && (
                    <a
                      href={cred.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-[#8b74ff] hover:text-[#f4a896]"
                    >
                      <span>Verify Certificate Online</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#f4a896]">
                Academic & Engineering Milestones
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {MILESTONES.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-2xl border p-5 space-y-2.5 ${
                      focusItemId === item.id
                        ? 'border-[#64d2ff] bg-white/[0.08]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#64d2ff]">{item.tag}</span>
                      <span className="text-white/45">{item.date}</span>
                    </div>
                    <div className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#f4a896]">
                      {item.badge}
                    </div>
                    <h4 className="font-display text-lg font-semibold text-white">{item.title}</h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-white/75">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
