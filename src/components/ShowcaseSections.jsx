import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Milestone,
} from 'lucide-react';
import {
  CAPABILITIES_3D,
  COLLAB_MODES,
  FEATURED_WORK_3D,
  INQUIRY_SCOPES,
  INQUIRY_TOPICS,
  PROCESS_STEPS,
} from '../data/showcaseData';
import {
  CREDENTIALS,
  EDUCATION,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export default function ShowcaseSections({
  activeCapabilityIndex,
  setActiveCapabilityIndex,
  activeWorkIndex,
  setActiveWorkIndex,
  activeProcessStep,
  setActiveProcessStep,
  selectedTopics,
  setSelectedTopics,
  onOpenDrawer,
  onScrollTo,
}) {
  const [activeCollabIdx, setActiveCollabIdx] = useState(0);
  const [selectedScope, setSelectedScope] = useState(INQUIRY_SCOPES[0]);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeCap = CAPABILITIES_3D[activeCapabilityIndex] || CAPABILITIES_3D[0];
  const activeWork = FEATURED_WORK_3D[activeWorkIndex] || FEATURED_WORK_3D[0];
  const activeStep = PROCESS_STEPS[activeProcessStep] || PROCESS_STEPS[0];
  const activeCollab = COLLAB_MODES[activeCollabIdx] || COLLAB_MODES[0];

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry (${selectedScope}): ${selectedTopics.join(', ') || 'General'}`
    );
    const body = encodeURIComponent(
      `Hi Roshna,\n\nInterests: ${selectedTopics.join(', ') || 'Not specified'}\nScope: ${selectedScope}\n\n${inquiryMessage || 'Let us connect about collaborating or an engineering opportunity.'}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [selectedTopics, selectedScope, inquiryMessage]);

  const handleCopyBrief = async () => {
    const summary = `To: ${PROFILE.email}\nScope: ${selectedScope}\nTopics: ${selectedTopics.join(', ') || 'General'}\nNote: ${inquiryMessage || 'Interested in connecting!'}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCollabAction = (action) => {
    if (action === 'projects') onOpenDrawer('projects');
    else if (action === 'resume') onOpenDrawer('skills');
    else {
      const el = document.getElementById('credentials-grid');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="relative z-10">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        data-section="hero"
        className="mx-auto flex min-h-screen max-w-[1380px] flex-col justify-end px-5 pb-14 pt-28 sm:px-10 sm:pb-20"
      >
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full glass-pill px-4 py-1.5 text-xs font-mono tracking-[0.14em] uppercase text-white/85">
            <span className="h-2 w-2 rounded-full bg-[#f4a896] orb-pulse" />
            <span>{PROFILE.name} · {PROFILE.yearLabel} · JJCET</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.03em] leading-[1.03] text-white">
            Thoughtful code.
            <span className="block bg-gradient-to-r from-[#ffd6c9] via-[#f4a896] to-[#a78bfa] bg-clip-text text-transparent">
              Practical systems.
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onScrollTo('capabilities')}
              className="btn-press inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#070511] shadow-[0_12px_36px_rgba(244,168,150,0.28)] hover:bg-[#ffe8e0]"
            >
              <span>Explore Capabilities</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenDrawer('projects')}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white"
            >
              <FolderGit2 className="h-4 w-4 text-[#f4a896]" />
              <span>All {PROJECTS.length} Projects</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white/85"
            >
              <Github className="h-4 w-4 text-[#f4a896]" />
              <span>@{PROFILE.handle}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white/85"
            >
              <Linkedin className="h-4 w-4 text-[#8b74ff]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="pt-6 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-white/45">
            <span className="inline-block h-px w-8 bg-white/30" />
            <span>Scroll to interact with the 3D stage</span>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES SECTION */}
      <section
        id="capabilities"
        data-section="capabilities"
        className="relative lg:min-h-[220vh]"
      >
        <div className="mx-auto flex min-h-screen max-w-[1380px] flex-col justify-between px-5 py-24 sm:px-10 lg:sticky lg:top-0 lg:h-screen">
          <div className="my-auto max-w-xl rounded-3xl glass-panel p-6 sm:p-8 lg:bg-transparent lg:border-transparent lg:backdrop-blur-none lg:shadow-none lg:p-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4a896]">
              {activeCap.kicker}
            </p>

            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white">
              {activeCap.title}
            </h2>

            <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-white/75">
              {activeCap.subtitle}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
              {activeCap.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-white/85"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#f4a896]/50 bg-[#f4a896]/15 text-[#f4a896]">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-white/10 pt-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                  Highlight
                </div>
                <div className="mt-1 font-display text-xl font-semibold text-white">
                  {activeCap.timeline}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                  Core Stack
                </div>
                <div className="mt-1 font-display text-xl font-semibold text-[#ffd6c9]">
                  {activeCap.metric}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Scrubber Bar */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {CAPABILITIES_3D.map((cap, idx) => {
              const active = idx === activeCapabilityIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveCapabilityIndex(idx)}
                  className={`group text-left rounded-2xl px-4 py-3 transition-all duration-200 border ${
                    active
                      ? 'border-[#f4a896]/60 bg-white/12 shadow-[0_10px_30px_rgba(244,168,150,0.14)]'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={active ? 'text-[#f4a896]' : 'text-white/45'}>
                      0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                        active ? 'bg-[#f4a896] opacity-100' : 'bg-white/30 opacity-40'
                      }`}
                    />
                  </div>
                  <div
                    className={`mt-1.5 text-xs sm:text-sm font-medium truncate ${
                      active ? 'text-white' : 'text-white/65'
                    }`}
                  >
                    {cap.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WORK SECTION */}
      <section
        id="work"
        data-section="work"
        className="mx-auto flex min-h-screen max-w-[1380px] items-center justify-end px-5 py-24 sm:px-10"
      >
        <div className="w-full lg:w-[54%] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4a896]">
                Selected Shipped Work
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
                Projects built to learn & ship.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenDrawer('projects')}
              className="glass-pill rounded-full px-4 py-2 text-xs font-medium text-white/85"
            >
              View all {PROJECTS.length} builds →
            </button>
          </div>

          {/* Project Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {FEATURED_WORK_3D.map((item, idx) => {
              const active = idx === activeWorkIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveWorkIndex(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-mono transition-all border ${
                    active
                      ? 'bg-white text-[#070511] border-white font-semibold'
                      : 'bg-white/[0.05] text-white/70 border-white/12 hover:bg-white/10'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          {/* Active Showcase Card */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f4a896]">
                  {activeWork.badge}
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {activeWork.title}
                </h3>
                <p className="text-sm text-white/65">{activeWork.subtitle}</p>
              </div>

              <div className="h-14 w-20 overflow-hidden rounded-xl border border-white/15 bg-[#070511]/60 p-1.5">
                <img
                  src={activeWork.image}
                  alt={activeWork.title}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="flex items-baseline gap-3 border-y border-white/10 py-4">
              <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#ffd6c9] bg-clip-text text-transparent">
                {activeWork.metricValue}
              </span>
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-white/60">
                {activeWork.metricUnit}
              </span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-white/75">
              {activeWork.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {activeWork.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-mono text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={activeWork.github}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#070511]"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onOpenDrawer('projects', activeWork.id)}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white"
              >
                <span>Architecture & Highlights</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROCESS SECTION */}
      <section
        id="process"
        data-section="process"
        className="relative lg:min-h-[220vh]"
      >
        <div className="mx-auto flex min-h-screen max-w-[1380px] items-center px-5 py-24 sm:px-10 lg:sticky lg:top-0 lg:h-screen">
          <div className="max-w-xl space-y-8 rounded-3xl glass-panel p-6 sm:p-8 lg:bg-transparent lg:border-transparent lg:backdrop-blur-none lg:shadow-none lg:p-0">
            <div>
              <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
                Four steps.
                <span className="block text-white/60">Count them.</span>
              </h2>
            </div>

            <div className="space-y-3 min-h-[148px]">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4a896]">
                {activeStep.kicker}
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-semibold text-white">
                {activeStep.title}
              </h3>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/75">
                {activeStep.description}
              </p>
            </div>

            <div className="flex items-end gap-5 sm:gap-8 pt-2">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeProcessStep;
                return (
                  <button
                    key={step.code}
                    type="button"
                    onClick={() => setActiveProcessStep(idx)}
                    className="group relative flex flex-col items-center text-left focus:outline-none"
                  >
                    <span
                      className={`font-display text-5xl sm:text-7xl font-light transition-all duration-300 ${
                        active
                          ? 'text-white step-num-glow scale-105'
                          : 'text-white/25 hover:text-white/55'
                      }`}
                    >
                      {step.number}
                    </span>

                    <span
                      className={`mt-1 h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-12 bg-gradient-to-r from-[#f4a896] via-[#ffe6dd] to-[#8b74ff] shadow-[0_0_20px_rgba(244,168,150,0.9)]'
                          : 'w-4 bg-white/10'
                      }`}
                    />

                    <span
                      className={`mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] ${
                        active ? 'text-[#ffd6c9]' : 'text-white/40'
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COLLABORATION & CREDENTIALS SECTION */}
      <section
        id="collab"
        data-section="collab"
        className="mx-auto max-w-[1380px] px-5 py-24 sm:px-10 space-y-20"
      >
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4a896]">
              Collaborate & Explore
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
              How we can work together.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 space-y-3">
              {COLLAB_MODES.map((mode, idx) => {
                const active = idx === activeCollabIdx;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveCollabIdx(idx)}
                    className={`w-full text-left rounded-2xl p-5 transition-all border ${
                      active
                        ? 'glass-panel border-[#f4a896]/55 shadow-[0_16px_45px_rgba(244,168,150,0.16)]'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg font-semibold text-white">
                        {mode.title}
                      </span>
                      <span className="font-mono text-xs text-[#f4a896]">
                        {mode.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/60">{mode.tag}</p>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block lg:col-span-4 h-72" aria-hidden="true" />

            <div className="lg:col-span-4 glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#f4a896]">
                  {activeCollab.tag}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-white/80">
                  {activeCollab.metric}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeCollab.summary}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {activeCollab.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-white/10 pt-4">
                {activeCollab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-white/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f4a896]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleCollabAction(activeCollab.action)}
                className="btn-press w-full rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#070511] hover:bg-[#ffe8e0]"
              >
                {activeCollab.ctaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Profile, Education, Verified Certifications & Quick Drawers */}
        <div id="credentials-grid" className="grid gap-6 lg:grid-cols-12">
          {/* Profile + Education Card */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/roshna-photo.jpg"
                alt={PROFILE.name}
                className="h-16 w-16 rounded-2xl object-cover border border-white/20 shadow-md"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {PROFILE.name}
                </h3>
                <p className="text-xs text-[#f4a896] font-mono">{PROFILE.role}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/60">
                  <MapPin className="h-3 w-3" />
                  <span>{PROFILE.location}</span>
                </p>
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
                <span>github.com/{PROFILE.handle}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-white/85"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#8b74ff]" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                <GraduationCap className="h-4 w-4 text-[#f4a896]" />
                <span>Education</span>
              </div>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{edu.degree}</span>
                    <span className="font-mono text-[11px] text-[#f4a896] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-white/65">{edu.school}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#ffd6c9]">{edu.score}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications + Quick Drawer Launchers */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/60">
                  <Award className="h-4 w-4 text-[#f4a896]" />
                  <span>Verified Certifications</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDrawer('credentials')}
                  className="font-mono text-xs text-[#f4a896] hover:underline"
                >
                  All {CREDENTIALS.length} Credentials →
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {CREDENTIALS.slice(0, 6).map((cred) => (
                  <div
                    key={cred.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-white">{cred.title}</h4>
                      <p className="mt-1 font-mono text-[11px] text-[#f4a896]">
                        {cred.issuer}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                        {cred.detail}
                      </p>
                    </div>
                    {cred.verifyUrl && (
                      <a
                        href={cred.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8b74ff] hover:text-[#f4a896] pt-1"
                      >
                        <span>Verify Badge</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Drawer Launchers */}
            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => onOpenDrawer('skills')}
                className="glass-panel rounded-2xl p-4 text-left hover:border-[#f4a896]/50 transition-colors"
              >
                <Code2 className="h-5 w-5 text-[#f4a896]" />
                <div className="mt-3 font-display text-base font-semibold text-white">
                  Skills & Resume
                </div>
                <div className="mt-0.5 font-mono text-xs text-white/55">
                  {SKILL_GROUPS.length} Skill Tracks →
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenDrawer('credentials')}
                className="glass-panel rounded-2xl p-4 text-left hover:border-[#8b74ff]/50 transition-colors"
              >
                <Award className="h-5 w-5 text-[#8b74ff]" />
                <div className="mt-3 font-display text-base font-semibold text-white">
                  Certifications
                </div>
                <div className="mt-0.5 font-mono text-xs text-white/55">
                  {CREDENTIALS.length} Verified Badges →
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenDrawer('milestones')}
                className="glass-panel rounded-2xl p-4 text-left hover:border-[#64d2ff]/50 transition-colors"
              >
                <Milestone className="h-5 w-5 text-[#64d2ff]" />
                <div className="mt-3 font-display text-base font-semibold text-white">
                  Milestones
                </div>
                <div className="mt-0.5 font-mono text-xs text-white/55">
                  {MILESTONES.length} Highlights →
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INQUIRY & CONSTELLATION SECTION */}
      <section
        id="inquiry"
        data-section="inquiry"
        className="mx-auto flex min-h-screen max-w-[1380px] items-center px-5 py-24 sm:px-10"
      >
        <div className="w-full lg:w-[54%] glass-panel rounded-3xl p-6 sm:p-9 space-y-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f4a896]">
              Direct Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
              Let’s build together.
            </h2>
          </div>

          <div className="space-y-3">
            <label className="block font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              Topics of Interest
            </label>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_TOPICS.map((topic) => {
                const selected = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all border ${
                      selected
                        ? 'border-[#f4a896] bg-[#f4a896]/20 text-[#ffe8e0]'
                        : 'border-white/12 bg-white/[0.04] text-white/75 hover:bg-white/[0.09]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              Engagement Scope
            </label>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_SCOPES.map((scope) => {
                const active = selectedScope === scope;
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setSelectedScope(scope)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-all border ${
                      active
                        ? 'border-white bg-white text-[#070511] font-semibold'
                        : 'border-white/12 bg-white/[0.04] text-white/70 hover:bg-white/[0.08]'
                    }`}
                  >
                    {scope}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="inquiry-note"
              className="block font-mono text-xs uppercase tracking-[0.16em] text-white/55"
            >
              Brief or Role Details
            </label>
            <textarea
              id="inquiry-note"
              rows={3}
              value={inquiryMessage}
              onChange={(e) => setInquiryMessage(e.target.value)}
              placeholder="Share an internship role, project collaboration, or hackathon idea..."
              className="w-full rounded-2xl border border-white/15 bg-[#070511]/60 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#f4a896] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="btn-press inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#070511]"
            >
              <span>Compose Email</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white"
            >
              {copiedBrief ? (
                <>
                  <Check className="h-4 w-4 text-[#7ee787]" />
                  <span>Brief Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#f4a896]" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white/85"
            >
              <Linkedin className="h-4 w-4 text-[#8b74ff]" />
              <span>Message on LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. CLOSING ARCHITECTURAL WORDMARK FOOTER */}
      <footer
        id="footer"
        data-section="footer"
        className="mx-auto max-w-[1380px] px-5 pb-12 pt-20 sm:px-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-10">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
              Open to build
              <span className="block text-white/75">&amp; collaborate.</span>
            </h2>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-[#f4a896] hover:underline"
            >
              <span>{PROFILE.email}</span>
              {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-mono text-white/60">
            <div>
              <div className="uppercase tracking-[0.16em] text-white/40">GitHub</div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-white/85 hover:text-[#f4a896]"
              >
                github.com/{PROFILE.handle}
              </a>
            </div>
            <div>
              <div className="uppercase tracking-[0.16em] text-white/40">LinkedIn</div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-white/85 hover:text-[#f4a896]"
              >
                in/roshna-parveen-s
              </a>
            </div>
            <div>
              <div className="uppercase tracking-[0.16em] text-white/40">College</div>
              <div className="mt-1 text-white/85">JJCET · {PROFILE.cgpa}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden select-none">
          <div className="font-display text-[11vw] sm:text-[10vw] lg:text-[9.2vw] font-bold leading-[0.88] tracking-[-0.05em] text-white/90 text-center whitespace-nowrap">
            {PROFILE.shortName}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs font-mono text-white/45">
          <span>© 2026 {PROFILE.name} · {PROFILE.college}</span>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onOpenDrawer('projects')} className="hover:text-white">
              Projects
            </button>
            <button type="button" onClick={() => onOpenDrawer('skills')} className="hover:text-white">
              Skills
            </button>
            <button type="button" onClick={() => onOpenDrawer('credentials')} className="hover:text-white">
              Certifications
            </button>
            <button type="button" onClick={() => onOpenDrawer('milestones')} className="hover:text-white">
              Milestones
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
