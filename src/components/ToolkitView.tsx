import React, { useState } from 'react';
import { Eye, EyeOff, Search, Sparkles } from 'lucide-react';
import { COUNTEREXAMPLES_LIST, SIGNATURE_TRICKS } from '../data/toolkit';
import type { TopicId } from '../types';
import { MathText } from './MathText';
import { cn } from '../utils/cn';

const DOMAIN_OPTIONS: { value: 'all' | TopicId; label: string }[] = [
  { value: 'all', label: 'All Fields' },
  { value: 'linear-algebra', label: 'Linear Algebra' },
  { value: 'real-analysis', label: 'Real Analysis' },
  { value: 'abstract-algebra', label: 'Abstract Algebra' },
  { value: 'complex-analysis', label: 'Complex Analysis' },
  { value: 'combinatorics', label: 'Combinatorics' },
];

export const ToolkitView: React.FC = () => {
  const [subTab, setSubTab] = useState<'tricks' | 'counterexamples'>('tricks');
  const [domainFilter, setDomainFilter] = useState<'all' | TopicId>('all');
  const [query, setQuery] = useState('');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const q = query.trim().toLowerCase();

  const filteredTricks = SIGNATURE_TRICKS.filter((t) => {
    if (domainFilter !== 'all' && t.domain !== domainFilter && t.domain !== 'cross-topic') {
      return false;
    }
    if (!q) return true;
    return (
      t.signal.toLowerCase().includes(q) ||
      t.technique.toLowerCase().includes(q) ||
      t.exampleNote.toLowerCase().includes(q)
    );
  });

  const filteredCounterexamples = COUNTEREXAMPLES_LIST.filter((ce) => {
    if (domainFilter !== 'all' && ce.domain !== domainFilter) return false;
    if (!q) return true;
    return (
      ce.falseClaim.toLowerCase().includes(q) ||
      ce.counterexample.toLowerCase().includes(q) ||
      ce.whyItFails.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-balance text-stone-900 dark:text-stone-50">
              Tricks &amp; Counterexample Hall of Fame
            </h1>
            <p className="mt-1 text-sm text-pretty text-stone-600 dark:text-stone-300">
              Rapid-recall triggers ("When stuck on X → try Y") and 20 classic counterexamples that
              instantly kill false conjectures on ONMIPA short-answer &amp; proof exams.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-1 dark:border-stone-700 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => setSubTab('tricks')}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                subTab === 'tricks'
                  ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100'
              )}
            >
              20 Signature Tricks
            </button>
            <button
              type="button"
              onClick={() => setSubTab('counterexamples')}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                subTab === 'counterexamples'
                  ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100'
              )}
            >
              20 Counterexamples
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                subTab === 'tricks'
                  ? 'Search triggers, e.g. trace, Stolz, Rouche, invariant...'
                  : 'Search false claims, e.g. diagonalizable, uniform, A_4, planar...'
              }
              aria-label="Search toolkit"
              className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-indigo-500"
            />
          </div>

          {subTab === 'counterexamples' && (
            <button
              type="button"
              onClick={() => {
                setFlashcardMode((v) => !v);
                setRevealedIds({});
              }}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-150',
                flashcardMode
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              )}
            >
              <Sparkles className="size-3.5" />
              {flashcardMode ? 'Flashcard Quiz: ON' : 'Flashcard Quiz Mode'}
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {DOMAIN_OPTIONS.map((opt) => (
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
      </section>

      {subTab === 'tricks' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTricks.map((t) => (
            <article
              key={t.id}
              className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                {t.domain.replace('-', ' ')}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
                <MathText text={t.signal} />
              </div>
              <div className="mt-2 text-xs text-stone-700 dark:text-stone-300">
                <MathText text={t.technique} />
              </div>
              <div className="mt-3 rounded-lg border border-stone-100 bg-stone-50 p-2.5 text-sm dark:border-stone-800 dark:bg-stone-950">
                <MathText text={`$$${t.formula}$$`} />
              </div>
              <div className="mt-2.5 text-xs text-stone-500 dark:text-stone-400">
                <MathText text={t.exampleNote} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredCounterexamples.map((ce) => {
            const isRevealed = !flashcardMode || !!revealedIds[ce.id];
            return (
              <article
                key={ce.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                      False Claim • {ce.domain.replace('-', ' ')}
                    </span>
                    {flashcardMode && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({ ...prev, [ce.id]: !prev[ce.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="size-3.5" /> Hide
                          </>
                        ) : (
                          <>
                            <Eye className="size-3.5" /> Reveal Counterexample
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-2 text-sm font-medium text-stone-900 dark:text-stone-100">
                    <MathText text={ce.falseClaim} />
                  </div>
                </div>

                {isRevealed ? (
                  <div className="mt-3 space-y-2 rounded-lg border border-stone-100 bg-stone-50 p-3 text-xs dark:border-stone-800 dark:bg-stone-950">
                    <div className="font-semibold text-indigo-700 dark:text-indigo-400">
                      Counterexample:
                    </div>
                    <div className="text-stone-900 dark:text-stone-100">
                      <MathText text={ce.counterexample} />
                    </div>
                    <div className="border-t border-stone-200 pt-2 text-stone-600 dark:border-stone-800 dark:text-stone-400">
                      <MathText text={ce.whyItFails} />
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 rounded-lg border border-dashed border-stone-300 bg-stone-50/50 p-4 text-center text-xs text-stone-500 dark:border-stone-700 dark:bg-stone-950/40 dark:text-stone-400">
                    Think of a counterexample in 15 seconds, then click Reveal.
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
