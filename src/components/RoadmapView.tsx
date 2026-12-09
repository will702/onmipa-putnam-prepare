import React from 'react';
import { CheckSquare, Square, Zap } from 'lucide-react';
import { LEARN_FASTER_PLAYBOOK, ROADMAP_PHASES } from '../data/roadmap';
import { MathText } from './MathText';
import { cn } from '../utils/cn';

interface RoadmapViewProps {
  roadmapChecked: Record<string, boolean>;
  onToggleTask: (id: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ roadmapChecked, onToggleTask }) => {
  const totalTasks = ROADMAP_PHASES.reduce((acc, ph) => acc + ph.tasks.length, 0);
  const completedTasks = ROADMAP_PHASES.reduce(
    (acc, ph) => acc + ph.tasks.filter((t) => roadmapChecked[t.id]).length,
    0
  );

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-balance text-stone-900 dark:text-stone-50">
              Feb–Apr 2027 Preparation Roadmap
            </h1>
            <p className="mt-1 text-sm text-pretty text-stone-600 dark:text-stone-300">
              16-week structured timeline from December 2026 through April 2027 — built for ONMIPA
              Kampus → Wilayah → Nasional plus stepping-stone contests.
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-2 text-right dark:border-stone-700 dark:bg-stone-950">
            <div className="text-xs text-stone-500 dark:text-stone-400">Roadmap Progress</div>
            <div className="text-lg font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
              {completedTasks} / {totalTasks} tasks
            </div>
          </div>
        </div>
      </section>

      {/* Learn Faster Playbook */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Zap className="size-4 text-indigo-700 dark:text-indigo-400" />
          <h2 className="text-xl font-semibold text-balance text-stone-900 dark:text-stone-50">
            How to Learn Faster (Metode Belajar Cepat &amp; Efektif)
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LEARN_FASTER_PLAYBOOK.map((rule) => (
            <article
              key={rule.id}
              className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
            >
              <h3 className="text-base font-semibold text-stone-900 dark:text-stone-50">
                {rule.title}
              </h3>
              <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                {rule.titleId}
              </p>
              <p className="mt-2 text-xs text-pretty text-stone-600 dark:text-stone-300">
                {rule.summary}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-stone-700 dark:text-stone-300">
                {rule.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 font-mono-code text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <MathText text={step} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 4 Phases Timeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-balance text-stone-900 dark:text-stone-50">
          16-Week Execution Timeline (Dec 2026 – Apr 2027)
        </h2>
        <div className="space-y-4">
          {ROADMAP_PHASES.map((phase) => {
            const doneCount = phase.tasks.filter((t) => roadmapChecked[t.id]).length;
            return (
              <article
                key={phase.id}
                className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {phase.phaseLabel}
                      </span>
                      <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                        {phase.dateRange}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-stone-900 dark:text-stone-50">
                      {phase.title}{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — {phase.titleId}
                      </span>
                    </h3>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-stone-600 dark:text-stone-300">
                    {doneCount}/{phase.tasks.length} done
                  </span>
                </div>

                <p className="mt-2 text-sm text-pretty text-stone-600 dark:text-stone-300">
                  {phase.focusSummary}
                </p>

                <div className="mt-3 rounded-lg border border-stone-100 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300">
                  {phase.milestone}
                </div>

                <ul className="mt-4 space-y-2">
                  {phase.tasks.map((task) => {
                    const checked = !!roadmapChecked[task.id];
                    return (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => onToggleTask(task.id)}
                          className={cn(
                            'flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left text-sm transition-colors duration-150',
                            checked
                              ? 'border-emerald-200 bg-emerald-50/50 text-stone-500 line-through dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-stone-400'
                              : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-200 dark:hover:bg-stone-800'
                          )}
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Square className="mt-0.5 size-4 shrink-0 text-stone-400" />
                          )}
                          <span className="text-pretty">{task.text}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
