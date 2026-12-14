import React, { useEffect, useRef, useState } from 'react';
import ThreeStage from './components/ThreeStage';
import TopNav from './components/TopNav';
import ShowcaseSections from './components/ShowcaseSections';
import DeskDrawerModal from './components/DeskDrawerModal';
import CommandPalette from './components/CommandPalette';
import { CAPABILITIES_3D, PROCESS_STEPS } from './data/showcaseData';

class ThreeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 65% 42%, rgba(244,168,150,0.22) 0%, rgba(123,97,255,0.24) 32%, #070511 75%)',
          }}
        />
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeCapabilityIndex, setActiveCapabilityIndex] = useState(0);
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [selectedTopics, setSelectedTopics] = useState(['SWE Internship', 'Java & Spring Boot']);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('projects');
  const [drawerFocusId, setDrawerFocusId] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const lastCapBucketRef = useRef(-1);
  const lastProcBucketRef = useRef(-1);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-section]'));
    if (!sections.length) return undefined;

    const handleScroll = () => {
      const midY = window.innerHeight * 0.45;
      let current = 'hero';

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY * 0.5) {
          current = sec.getAttribute('data-section') || current;
        }
      }
      setActiveSection(current);

      if (window.innerWidth >= 1024) {
        const capEl = document.getElementById('capabilities');
        if (capEl) {
          const r = capEl.getBoundingClientRect();
          const scrollable = Math.max(1, capEl.offsetHeight - window.innerHeight);
          if (r.top <= 0 && r.bottom >= window.innerHeight * 0.4) {
            const p = Math.min(0.999, Math.max(0, -r.top / scrollable));
            const idx = Math.floor(p * CAPABILITIES_3D.length);
            if (idx !== lastCapBucketRef.current) {
              lastCapBucketRef.current = idx;
              setActiveCapabilityIndex(idx);
            }
          }
        }

        const procEl = document.getElementById('process');
        if (procEl) {
          const r = procEl.getBoundingClientRect();
          const scrollable = Math.max(1, procEl.offsetHeight - window.innerHeight);
          if (r.top <= 0 && r.bottom >= window.innerHeight * 0.4) {
            const p = Math.min(0.999, Math.max(0, -r.top / scrollable));
            const step = Math.floor(p * PROCESS_STEPS.length);
            if (step !== lastProcBucketRef.current) {
              lastProcBucketRef.current = step;
              setActiveProcessStep(step);
            }
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenDrawer = (tab, itemId = null) => {
    setDrawerTab(tab);
    setDrawerFocusId(itemId);
    setDrawerOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#070511] text-white">
      <ThreeErrorBoundary>
        <ThreeStage
          activeSection={activeSection}
          activeCapabilityIndex={activeCapabilityIndex}
          activeWorkIndex={activeWorkIndex}
          activeProcessStep={activeProcessStep}
          selectedTopicsCount={selectedTopics.length}
        />
      </ThreeErrorBoundary>

      <TopNav
        activeSection={activeSection}
        onScrollTo={handleScrollTo}
        onOpenDrawer={handleOpenDrawer}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <ShowcaseSections
          activeCapabilityIndex={activeCapabilityIndex}
          setActiveCapabilityIndex={setActiveCapabilityIndex}
          activeWorkIndex={activeWorkIndex}
          setActiveWorkIndex={setActiveWorkIndex}
          activeProcessStep={activeProcessStep}
          setActiveProcessStep={setActiveProcessStep}
          selectedTopics={selectedTopics}
          setSelectedTopics={setSelectedTopics}
          onOpenDrawer={handleOpenDrawer}
          onScrollTo={handleScrollTo}
        />
      </main>

      <DeskDrawerModal
        isOpen={drawerOpen}
        activeTab={drawerTab}
        setActiveTab={setDrawerTab}
        focusItemId={drawerFocusId}
        onClose={() => setDrawerOpen(false)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectResult={(kind, id) => handleOpenDrawer(kind, id)}
      />
    </div>
  );
}
