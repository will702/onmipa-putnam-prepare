import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Lightbulb, RotateCw, BookOpenCheck } from 'lucide-react';
import type { ProblemStatus, WorkedProblem } from '../types';
import { MathText } from './MathText';
import { cn } from '../utils/cn';

interface ProblemCardProps {
  problem: WorkedProblem;
  status: ProblemStatus;
  onStatusChange: (status: ProblemStatus) => void;
}

const TIER_META = {
  1: {
    label: 'Tier 1 • Wilayah / VTRMC',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  2: {
    label: 'Tier 2 • ONMIPA Nasional / SEEMOUS',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  },
  3: {
    label: 'Tier 3 • Simon Marais / Putnam A1–B2',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
  },
} as const;

export const ProblemCard: React.FC<ProblemCardProps> = ({ problem, status, onStatusChange }) => {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const tierInfo = TIER_META[problem.tier];

  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium',
                tierInfo.badgeClass
              )}
            >
              {tierInfo.label}
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400">{problem.sourceTag}</span>
          </div>
          <h3 className="text-base font-semibold text-balance text-stone-900 dark:text-stone-50">
            {problem.title}{' '}
            <span className="font-normal text-stone-500 dark:text-stone-400">
              — {problem.titleId}
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 p-0.5 dark:border-stone-700 dark:bg-stone-800">
          <button
            type="button"
            onClick={() => onStatusChange('unsolved')}
            className={cn(
              'rounded-md px-2 py-1 text-xs font-medium transition-colors duration-150',
              status === 'unsolved'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-900 dark:text-stone-100'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
            )}
          >
            Todo
          </button>
          <button
            type="button"
            onClick={() => onStatusChange('solved')}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors duration-150',
              status === 'solved'
                ? 'bg-emerald-600 text-white'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
            )}
          >
            <CheckCircle2 className="size-3" />
            Solved
          </button>
          <button
            type="button"
            onClick={() => onStatusChange('revisit')}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors duration-150',
              status === 'revisit'
                ? 'bg-amber-600 text-white'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
            )}
          >
            <RotateCw className="size-3" />
            Revisit
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {problem.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-stone-100 bg-stone-50/70 p-4 text-sm text-stone-800 dark:border-stone-800 dark:bg-stone-950/50 dark:text-stone-200">
        <MathText text={problem.statement} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors duration-150 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          aria-expanded={showHint}
        >
          <Lightbulb className="size-3.5 text-amber-600 dark:text-amber-400" />
          {showHint ? 'Hide Hint' : 'Show Spoiler-Free Hint'}
          {showHint ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150',
            showSolution
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
              : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
          )}
          aria-expanded={showSolution}
        >
          <BookOpenCheck className="size-3.5" />
          {showSolution ? 'Hide Full Proof' : 'Show Full Proof & Takeaway'}
          {showSolution ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
        </button>
      </div>

      {showHint && (
        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/60 p-3.5 text-sm text-stone-800 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-stone-200">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            Hint (Petunjuk)
          </div>
          <MathText text={problem.hint} />
        </div>
      )}

      {showSolution && (
        <div className="mt-3 space-y-3">
          <div className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
              Full Rigorous Proof (Pembahasan Lengkap)
            </div>
            <MathText text={problem.solution} />
          </div>

          <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-3.5 text-sm text-stone-800 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-stone-200">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
              Key Pattern / Takeaway (Pola Utama)
            </div>
            <MathText text={problem.takeaway} />
          </div>
        </div>
      )}
    </article>
  );
};
