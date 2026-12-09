import React, { useRef, useState } from 'react';
import {
  CheckSquare,
  Download,
  ExternalLink,
  Plus,
  Square,
  Trash2,
  Upload,
  AlertTriangle,
} from 'lucide-react';
import { EXTERNAL_LADDER } from '../data/practiceLadder';
import { TOPIC_BY_ID } from '../data/topics';
import type { DifficultyTier, PracticeLogEntry, TopicId } from '../types';
import { cn } from '../utils/cn';
import { clearAllProgress, exportAllProgress, importAllProgress } from '../utils/storage';

interface PracticeViewProps {
  ladderChecked: Record<string, boolean>;
  onToggleLadder: (id: string) => void;
  logEntries: PracticeLogEntry[];
  onAddLogEntry: (entry: Omit<PracticeLogEntry, 'id'>) => void;
  onDeleteLogEntry: (id: string) => void;
  onAfterImportOrReset: () => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  ladderChecked,
  onToggleLadder,
  logEntries,
  onAddLogEntry,
  onDeleteLogEntry,
  onAfterImportOrReset,
}) => {
  const [subTab, setSubTab] = useState<'ladder' | 'log'>('ladder');
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | TopicId>('all');

  // Form state for adding a log entry
  const [problemTitle, setProblemTitle] = useState('');
  const [source, setSource] = useState('');
  const [domain, setDomain] = useState<TopicId>('linear-algebra');
  const [minutesSpent, setMinutesSpent] = useState(35);
  const [outcome, setOutcome] = useState<PracticeLogEntry['outcome']>('solved-clean');
  const [keyTrick, setKeyTrick] = useState('');
  const [formError, setFormError] = useState('');

  // Confirm states for destructive actions
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [ioMessage, setIoMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredLadder = EXTERNAL_LADDER.filter((item) => {
    if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
    if (domainFilter !== 'all' && item.domain !== domainFilter) return false;
    return true;
  });

  const completedLadderCount = EXTERNAL_LADDER.filter((item) => ladderChecked[item.id]).length;

  const filteredLogs = logEntries.filter((e) => {
    if (domainFilter !== 'all' && e.domain !== domainFilter) return false;
    return true;
  });

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemTitle.trim() || !keyTrick.trim()) {
      setFormError('Please enter both a problem title and the key trick/lemma you learned.');
      return;
    }
    setFormError('');
    onAddLogEntry({
      date: new Date().toISOString().slice(0, 10),
      problemTitle: problemTitle.trim(),
      source: source.trim() || 'Self-Practice',
      domain,
      minutesSpent: Math.max(1, Number(minutesSpent) || 30),
      outcome,
      keyTrick: keyTrick.trim(),
    });
    setProblemTitle('');
    setSource('');
    setKeyTrick('');
  };

  const handleExport = () => {
    const json = exportAllProgress();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onmipa-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setIoMessage('Exported progress backup JSON.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importAllProgress(String(reader.result ?? ''));
      if (ok) {
        setIoMessage('Backup restored successfully.');
        onAfterImportOrReset();
      } else {
        setIoMessage('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-balance text-stone-900 dark:text-stone-50">
              Practice Ladder &amp; Problem-Solving Log
            </h1>
            <p className="mt-1 text-sm text-pretty text-stone-600 dark:text-stone-300">
              Follow the curated 30-problem ladder (VTRMC → ONMIPA → SEEMOUS → Simon Marais →
              Putnam A1–B2) and log every key lemma for spaced-repetition review.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-1 dark:border-stone-700 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => setSubTab('ladder')}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                subTab === 'ladder'
                  ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100'
              )}
            >
              "First 30" Ladder ({completedLadderCount}/30)
            </button>
            <button
              type="button"
              onClick={() => setSubTab('log')}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                subTab === 'log'
                  ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100'
              )}
            >
              Problem Log ({logEntries.length})
            </button>
          </div>
        </div>

        {/* Backup / Reset Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-stone-800">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: 'all', label: 'All Domains' },
                { value: 'linear-algebra', label: 'Linear Alg' },
                { value: 'real-analysis', label: 'Real Analysis' },
                { value: 'abstract-algebra', label: 'Abstract Alg' },
                { value: 'complex-analysis', label: 'Complex' },
                { value: 'combinatorics', label: 'Combo' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setDomainFilter(opt.value)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors duration-150',
                  domainFilter === opt.value
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <Download className="size-3.5" />
              Export Backup
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <Upload className="size-3.5" />
              Import Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setShowResetDialog(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
            >
              Reset Progress
            </button>
          </div>
        </div>
        {ioMessage && (
          <p className="mt-2 text-xs font-medium text-indigo-700 dark:text-indigo-400">
            {ioMessage}
          </p>
        )}
      </section>

      {subTab === 'ladder' ? (
        <section className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: 'all', label: 'All Tiers (1–30)' },
                { value: 1, label: 'Tier 1 (#1–10: VTRMC / Wilayah)' },
                { value: 2, label: 'Tier 2 (#11–20: SEEMOUS / Nasional)' },
                { value: 3, label: 'Tier 3 (#21–30: Simon Marais / Putnam)' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setTierFilter(opt.value)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors duration-150',
                  tierFilter === opt.value
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filteredLadder.map((item) => {
              const checked = !!ladderChecked[item.id];
              const mod = TOPIC_BY_ID[item.domain];
              return (
                <div
                  key={item.id}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors duration-150',
                    checked
                      ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                      : 'border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleLadder(item.id)}
                      aria-label={`Mark problem ${item.order} completed`}
                      className="mt-0.5 text-stone-500 hover:text-indigo-700 dark:text-stone-400"
                    >
                      {checked ? (
                        <CheckSquare className="size-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="size-4" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code text-xs font-semibold tabular-nums text-stone-400">
                          #{String(item.order).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'text-sm font-semibold text-stone-900 dark:text-stone-100',
                            checked && 'line-through text-stone-500 dark:text-stone-400'
                          )}
                        >
                          {item.title}
                        </span>
                        <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                          {mod.nameEn}
                        </span>
                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          Tier {item.tier}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {item.contest} — {item.focus}
                      </p>
                    </div>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-stone-100 dark:border-stone-700 dark:text-indigo-400 dark:hover:bg-stone-800"
                  >
                    Open Archive <ExternalLink className="size-3" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Add Log Form */}
          <form
            onSubmit={handleSubmitLog}
            className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
          >
            <h2 className="text-base font-semibold text-stone-900 dark:text-stone-50">
              Log a Solved or Attempted Problem
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              Record the single key trick or lemma so you remember it on exam day.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                value={problemTitle}
                onChange={(e) => setProblemTitle(e.target.value)}
                placeholder="Problem name (e.g. SEEMOUS 2019 P1)"
                className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              />
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Source (e.g. Mathcyber1997 / VTRMC)"
                className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              />
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as TopicId)}
                aria-label="Domain"
                className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              >
                <option value="linear-algebra">Linear Algebra</option>
                <option value="real-analysis">Real Analysis</option>
                <option value="abstract-algebra">Abstract Algebra</option>
                <option value="complex-analysis">Complex Analysis</option>
                <option value="combinatorics">Combinatorics</option>
              </select>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={minutesSpent}
                  onChange={(e) => setMinutesSpent(Number(e.target.value))}
                  aria-label="Minutes spent"
                  className="w-20 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs tabular-nums text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                />
                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value as PracticeLogEntry['outcome'])}
                  aria-label="Outcome"
                  className="flex-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                >
                  <option value="solved-clean">Solved Clean</option>
                  <option value="solved-hint">Used Hint</option>
                  <option value="revisit">Needs Revisit</option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={keyTrick}
                onChange={(e) => setKeyTrick(e.target.value)}
                placeholder="Key trick / lemma learned (e.g. Multiply by e^(lambda x) before Rolle's theorem)"
                className="flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <Plus className="size-3.5" />
                Add Log Entry
              </button>
            </div>
            {formError && (
              <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}
          </form>

          {/* Log Table */}
          {filteredLogs.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
              <p className="text-sm text-stone-600 dark:text-stone-300">
                No log entries yet for this filter. Add your first solved or attempted problem above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400">
                    <th className="p-3 font-semibold">Date</th>
                    <th className="p-3 font-semibold">Problem</th>
                    <th className="p-3 font-semibold">Domain</th>
                    <th className="p-3 font-semibold">Time</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold">Key Trick / Lemma</th>
                    <th className="p-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {filteredLogs.map((entry) => (
                    <tr key={entry.id} className="align-top">
                      <td className="p-3 font-mono-code tabular-nums text-stone-500 dark:text-stone-400">
                        {entry.date}
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-stone-900 dark:text-stone-100">
                          {entry.problemTitle}
                        </div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400">
                          {entry.source}
                        </div>
                      </td>
                      <td className="p-3 text-stone-700 dark:text-stone-300">
                        {TOPIC_BY_ID[entry.domain].nameEn}
                      </td>
                      <td className="p-3 tabular-nums text-stone-700 dark:text-stone-300">
                        {entry.minutesSpent}m
                      </td>
                      <td className="p-3">
                        <span
                          className={cn(
                            'rounded px-1.5 py-0.5 text-[11px] font-medium',
                            entry.outcome === 'solved-clean' &&
                              'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
                            entry.outcome === 'solved-hint' &&
                              'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
                            entry.outcome === 'revisit' &&
                              'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          )}
                        >
                          {entry.outcome === 'solved-clean'
                            ? 'Clean'
                            : entry.outcome === 'solved-hint'
                            ? 'Hint'
                            : 'Revisit'}
                        </span>
                      </td>
                      <td className="p-3 text-stone-700 dark:text-stone-300">{entry.keyTrick}</td>
                      <td className="p-3 text-right">
                        {confirmDeleteId === entry.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteLogEntry(entry.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded bg-rose-600 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-rose-700"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded border border-stone-200 px-2 py-0.5 text-[11px] text-stone-600 dark:border-stone-700 dark:text-stone-300"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(entry.id)}
                            aria-label={`Delete log entry ${entry.problemTitle}`}
                            className="inline-flex items-center justify-center rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-rose-600 dark:hover:bg-stone-800 dark:hover:text-rose-400"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* AlertDialog for Resetting All Progress */}
      {showResetDialog && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-700 dark:bg-stone-900">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="size-5" />
              <h2 id="reset-dialog-title" className="text-base font-semibold">
                Reset All Study Progress?
              </h2>
            </div>
            <p className="mt-2 text-sm text-pretty text-stone-600 dark:text-stone-300">
              This will clear all checked syllabus items, roadmap tasks, solved problem statuses,
              ladder progress, and personal log entries stored in this browser.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetDialog(false)}
                className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAllProgress();
                  setShowResetDialog(false);
                  onAfterImportOrReset();
                  setIoMessage('All study progress has been reset.');
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
              >
                Yes, Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
