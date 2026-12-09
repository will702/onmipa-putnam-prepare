import React, { useState } from 'react';
import { AlertTriangle, BookOpen, CheckSquare, Square, Target } from 'lucide-react';
import { TOPIC_BY_ID, TOPIC_MODULES } from '../data/topics';
import type { DifficultyTier, ProblemStatus, TopicId } from '../types';
import { MathText } from './MathText';
import { ProblemCard } from './ProblemCard';
import { cn } from '../utils/cn';

interface TopicsViewProps {
  selectedTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  syllabusChecked: Record<string, boolean>;
  onToggleSyllabus: (id: string) => void;
  problemStatuses: Record<string, ProblemStatus>;
  onProblemStatusChange: (problemId: string, status: ProblemStatus) => void;
}

export const TopicsView: React.FC<TopicsViewProps> = ({
  selectedTopic,
  onSelectTopic,
  syllabusChecked,
  onToggleSyllabus,
  problemStatuses,
  onProblemStatusChange,
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');
  const mod = TOPIC_BY_ID[selectedTopic];

  const solvedCount = mod.problems.filter((p) => problemStatuses[p.id] === 'solved').length;
  const sylCount = mod.syllabus.filter((s) => syllabusChecked[s.id]).length;
  const filteredProblems =
    tierFilter === 'all' ? mod.problems : mod.problems.filter((p) => p.tier === tierFilter);

  return (
    <div className="space-y-6">
      {/* Domain Tabs */}
      <div className="flex flex-wrap gap-2">
        {TOPIC_MODULES.map((m) => {
          const active = m.id === selectedTopic;
          const mSolved = m.problems.filter((p) => problemStatuses[p.id] === 'solved').length;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectTopic(m.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors duration-150',
                active
                  ? 'border-indigo-600 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              )}
            >
              <div>
                <div className="font-semibold">{m.nameEn}</div>
                <div className={cn('text-[11px]', active ? 'text-indigo-100' : 'text-stone-500 dark:text-stone-400')}>
                  {m.nameId}
                </div>
              </div>
              <span
                className={cn(
                  'rounded-md px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums',
                  active
                    ? 'bg-indigo-800 text-indigo-100 dark:bg-indigo-700'
                    : 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                )}
              >
                {mSolved}/{m.problems.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Domain Header */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {mod.examWeight}
              </span>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {mod.nameId}
              </span>
            </div>
            <h1 className="mt-1.5 text-2xl font-semibold text-balance text-stone-900 dark:text-stone-50">
              {mod.nameEn} ({mod.nameId})
            </h1>
            <p className="mt-1.5 text-sm text-pretty text-stone-600 dark:text-stone-300">
              {mod.description}
            </p>
          </div>
          <div className="flex gap-3 text-xs tabular-nums">
            <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-700 dark:bg-stone-950">
              <div className="text-stone-500 dark:text-stone-400">Syllabus</div>
              <div className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">
                {sylCount}/{mod.syllabus.length}
              </div>
            </div>
            <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-700 dark:bg-stone-950">
              <div className="text-stone-500 dark:text-stone-400">Proofs</div>
              <div className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">
                {solvedCount}/{mod.problems.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus Checklist + Theorems */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-stone-200 bg-white p-5 lg:col-span-5 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center gap-2">
            <Target className="size-4 text-indigo-700 dark:text-indigo-400" />
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              ONMIPA Syllabus Checklist
            </h2>
          </div>
          <ul className="mt-3 space-y-2">
            {mod.syllabus.map((item) => {
              const checked = !!syllabusChecked[item.id];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleSyllabus(item.id)}
                    className={cn(
                      'flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left text-xs transition-colors duration-150',
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50 text-stone-500 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-stone-400'
                        : 'border-stone-100 bg-stone-50/60 text-stone-800 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-950/50 dark:text-stone-200 dark:hover:bg-stone-800'
                    )}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="mt-0.5 size-4 shrink-0 text-stone-400" />
                    )}
                    <div className="flex-1">
                      <div className={cn('font-medium', checked && 'line-through')}>
                        {item.en}
                      </div>
                      <div className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                        {item.idLabel} •{' '}
                        <span
                          className={cn(
                            'font-medium',
                            item.priority === 'high'
                              ? 'text-indigo-700 dark:text-indigo-400'
                              : 'text-stone-500 dark:text-stone-400'
                          )}
                        >
                          {item.priority === 'high' ? 'High Priority' : 'Medium'}
                        </span>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-indigo-700 dark:text-indigo-400" />
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
                High-Yield Theorems &amp; Identities
              </h2>
            </div>
            <div className="mt-3 space-y-3">
              {mod.theorems.map((thm) => (
                <div
                  key={thm.title}
                  className="rounded-lg border border-stone-100 bg-stone-50/70 p-3.5 dark:border-stone-800 dark:bg-stone-950/50"
                >
                  <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                    {thm.title}
                  </div>
                  <div className="mt-1.5 text-sm text-stone-800 dark:text-stone-200">
                    <MathText text={`$$${thm.formula}$$`} />
                  </div>
                  <div className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                    <MathText text={thm.note} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center gap-2">
              <AlertTriangle className="size-4 text-amber-600 dark:text-amber-400" />
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
                Classic Traps &amp; Counterexamples
              </h2>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {mod.traps.map((trap) => (
                <div
                  key={trap.title}
                  className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-3 text-xs dark:border-amber-900/50 dark:bg-amber-950/20"
                >
                  <div className="font-semibold text-stone-900 dark:text-stone-100">
                    {trap.title}
                  </div>
                  <p className="mt-1 text-stone-600 dark:text-stone-400">{trap.misconception}</p>
                  <div className="mt-2 border-t border-amber-200/60 pt-1.5 text-stone-800 dark:border-amber-900/40 dark:text-stone-200">
                    <MathText text={trap.counterexample} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Worked Example Problems */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-balance text-stone-900 dark:text-stone-50">
              Graded Worked Example Problems ({mod.problems.length})
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Try with the Struggle Timer first before opening the Hint or Full Proof.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: 'all', label: 'All Tiers' },
                { value: 1, label: 'Tier 1 (Wilayah)' },
                { value: 2, label: 'Tier 2 (Nasional / SEEMOUS)' },
                { value: 3, label: 'Tier 3 (SMMC / Putnam)' },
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
        </div>

        <div className="space-y-4">
          {filteredProblems.map((prob) => (
            <ProblemCard
              key={prob.id}
              problem={prob}
              status={problemStatuses[prob.id] ?? 'unsolved'}
              onStatusChange={(s) => onProblemStatusChange(prob.id, s)}
            />
          ))}
        </div>
      </section>

      {/* Recommended Next Practice */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <h2 className="text-base font-semibold text-stone-900 dark:text-stone-50">
          Recommended Next Practice for {mod.nameEn}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {mod.nextPractice.map((np) => (
            <div
              key={np.label}
              className="rounded-lg border border-stone-100 bg-stone-50/70 p-3 text-xs dark:border-stone-800 dark:bg-stone-950/50"
            >
              <div className="font-semibold text-indigo-700 dark:text-indigo-400">{np.label}</div>
              <p className="mt-1 text-stone-600 dark:text-stone-300">{np.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
