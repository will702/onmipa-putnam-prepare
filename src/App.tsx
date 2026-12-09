import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  Compass,
  FileSpreadsheet,
  Globe,
  Layers,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { OverviewView } from './components/OverviewView';
import { RoadmapView } from './components/RoadmapView';
import { TopicsView } from './components/TopicsView';
import { SourcesView } from './components/SourcesView';
import { ToolkitView } from './components/ToolkitView';
import { PracticeView } from './components/PracticeView';
import { StruggleTimer } from './components/StruggleTimer';
import { EXTERNAL_LADDER } from './data/practiceLadder';
import type { NavTab, PracticeLogEntry, ProblemStatus, TopicId } from './types';
import { cn } from './utils/cn';
import { STORAGE_PREFIX, useLocalStorage } from './utils/storage';

const NAV_ITEMS: { id: NavTab; label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', sub: 'Pipeline & progress', icon: Compass },
  { id: 'roadmap', label: 'Feb–Apr Roadmap', sub: '16-week study plan', icon: Layers },
  { id: 'topics', label: '5 ONMIPA Topics', sub: '30 worked proofs', icon: BookMarked },
  { id: 'sources', label: 'Sources & Sites', sub: 'Archives & books', icon: Globe },
  { id: 'toolkit', label: 'Tricks & Traps', sub: 'Patterns & flashcards', icon: Sparkles },
  { id: 'practice', label: 'Practice & Log', sub: 'First 30 & logbook', icon: FileSpreadsheet },
];

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedTopic, setSelectedTopic] = useState<TopicId>('linear-algebra');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useLocalStorage<boolean>(`${STORAGE_PREFIX}dark`, false);
  const [targetDate, setTargetDate] = useLocalStorage<string>(`${STORAGE_PREFIX}target_date`, '2027-03-15');
  const [quickStartChecked, setQuickStartChecked] = useLocalStorage<Record<string, boolean>>(
    `${STORAGE_PREFIX}quickstart`,
    {}
  );
  const [roadmapChecked, setRoadmapChecked] = useLocalStorage<Record<string, boolean>>(
    `${STORAGE_PREFIX}roadmap`,
    {}
  );
  const [syllabusChecked, setSyllabusChecked] = useLocalStorage<Record<string, boolean>>(
    `${STORAGE_PREFIX}syllabus`,
    {}
  );
  const [problemStatuses, setProblemStatuses] = useLocalStorage<Record<string, ProblemStatus>>(
    `${STORAGE_PREFIX}problems`,
    {}
  );
  const [ladderChecked, setLadderChecked] = useLocalStorage<Record<string, boolean>>(
    `${STORAGE_PREFIX}ladder`,
    {}
  );
  const [logEntries, setLogEntries] = useLocalStorage<PracticeLogEntry[]>(
    `${STORAGE_PREFIX}log`,
    []
  );

  // Sync dark class onto <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleNavigateTab = (tab: NavTab, topicId?: TopicId) => {
    setActiveTab(tab);
    if (topicId) setSelectedTopic(topicId);
    setMobileMenuOpen(false);
  };

  const ladderCompletedCount = EXTERNAL_LADDER.filter((i) => ladderChecked[i.id]).length;

  return (
    <div className="flex h-dvh flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Top Bar */}
      <header className="z-20 flex h-14 shrink-0 items-center justify-between border-b border-stone-200 bg-white px-4 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100 lg:hidden dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="inline-flex size-7 items-center justify-center rounded-lg bg-indigo-700 text-xs font-bold text-white dark:bg-indigo-600">
              Σ
            </span>
            <div>
              <div className="text-sm font-semibold leading-tight text-stone-900 dark:text-stone-50">
                ONMIPA Prep Studio
              </div>
              <div className="hidden text-[11px] text-stone-500 sm:block dark:text-stone-400">
                ONMIPA • SEEMOUS • VTRMC • Simon Marais • Putnam A1–B2
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StruggleTimer />
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition-colors duration-150 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-stone-200 bg-white p-3 lg:flex dark:border-stone-800 dark:bg-stone-900">
          <nav aria-label="Primary navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-150',
                    active
                      ? 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'
                  )}
                >
                  <Icon
                    className={cn(
                      'size-4 shrink-0',
                      active
                        ? 'text-indigo-700 dark:text-indigo-400'
                        : 'text-stone-400 dark:text-stone-500'
                    )}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{item.label}</div>
                    <div className="truncate text-[11px] text-stone-500 dark:text-stone-400">
                      {item.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-[11px] text-stone-600 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
            <div className="font-semibold text-stone-800 dark:text-stone-200">
              Feb–Apr 2027 Focus
            </div>
            <p className="mt-1 text-pretty leading-relaxed">
              Struggle 30m before hints. Extract 1 reusable lemma after every missed proof.
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-14 z-30 flex lg:hidden">
            <div className="w-64 border-r border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900">
              <nav aria-label="Mobile navigation" className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigateTab(item.id)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold',
                        active
                          ? 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              aria-label="Close menu backdrop"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 bg-stone-950/40"
            />
          </div>
        )}

        {/* Scrollable Content Pane */}
        <main className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl pb-12">
            {activeTab === 'overview' && (
              <OverviewView
                problemStatuses={problemStatuses}
                syllabusChecked={syllabusChecked}
                quickStartChecked={quickStartChecked}
                onToggleQuickStart={(id) =>
                  setQuickStartChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                targetDate={targetDate}
                onTargetDateChange={setTargetDate}
                onNavigateTab={handleNavigateTab}
                ladderCompletedCount={ladderCompletedCount}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapView
                roadmapChecked={roadmapChecked}
                onToggleTask={(id) =>
                  setRoadmapChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
              />
            )}

            {activeTab === 'topics' && (
              <TopicsView
                selectedTopic={selectedTopic}
                onSelectTopic={setSelectedTopic}
                syllabusChecked={syllabusChecked}
                onToggleSyllabus={(id) =>
                  setSyllabusChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                problemStatuses={problemStatuses}
                onProblemStatusChange={(problemId, status) =>
                  setProblemStatuses((prev) => ({ ...prev, [problemId]: status }))
                }
              />
            )}

            {activeTab === 'sources' && <SourcesView />}

            {activeTab === 'toolkit' && <ToolkitView />}

            {activeTab === 'practice' && (
              <PracticeView
                ladderChecked={ladderChecked}
                onToggleLadder={(id) =>
                  setLadderChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                logEntries={logEntries}
                onAddLogEntry={(entry) =>
                  setLogEntries((prev) => [
                    { ...entry, id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
                    ...prev,
                  ])
                }
                onDeleteLogEntry={(id) =>
                  setLogEntries((prev) => prev.filter((item) => item.id !== id))
                }
                onAfterImportOrReset={() => window.location.reload()}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
