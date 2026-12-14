import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Code2, FolderGit2, Milestone, Search, X } from 'lucide-react';
import { CREDENTIALS, MILESTONES, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onSelectResult }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, [isOpen]);

  const items = useMemo(() => {
    const all = [
      ...PROJECTS.map((p) => ({
        id: p.id,
        kind: 'projects',
        label: p.title,
        subtitle: p.subtitle,
        icon: FolderGit2,
      })),
      ...CREDENTIALS.map((c) => ({
        id: c.id,
        kind: 'credentials',
        label: c.title,
        subtitle: c.issuer,
        icon: Award,
      })),
      ...SKILL_GROUPS.map((s) => ({
        id: s.id,
        kind: 'skills',
        label: s.category,
        subtitle: s.items.map((item) => item.name).join(' · '),
        icon: Code2,
      })),
      ...MILESTONES.map((m) => ({
        id: m.id,
        kind: 'milestones',
        label: m.title,
        subtitle: m.tag,
        icon: Milestone,
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 12);
    return all
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#06040e]/75 px-4 pt-20 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#f4a896]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, certifications, skills, milestones..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-white/50 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-white/45">
              No matching records found.
            </div>
          ) : (
            items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.kind}-${item.id}`}
                  type="button"
                  onClick={() => {
                    onSelectResult(item.kind, item.id);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/10 transition-colors"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#f4a896]" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-white">
                      {item.label}
                    </div>
                    <div className="truncate text-xs text-white/55">{item.subtitle}</div>
                  </div>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase text-white/65">
                    {item.kind}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
