import React from 'react';
import { Calendar, CheckSquare, Square, ArrowRight, Trophy } from 'lucide-react';
import { COMPETITION_COMPARISON, FIRST_7_DAYS, ONMIPA_PIPELINE } from '../data/overview';
import { TOPIC_MODULES } from '../data/topics';
import type { NavTab, ProblemStatus, TopicId } from '../types';
import { cn } from '../utils/cn';

interface OverviewViewProps {
  problemStatuses: Record<string, ProblemStatus>;
  syllabusChecked: Record<string, boolean>;
  quickStartChecked: Record<string, boolean>;
  onToggleQuickStart: (id: string) => void;
  targetDate: string;
  onTargetDateChange: (date: string) => void;
  onNavigateTab: (tab: NavTab, topicId?: TopicId) => void;
  ladderCompletedCount: number;
}

const TARGET_PRESETS = [
  { label: 'Feb 2027 (Kampus/Wilayah)', date: '2027-02-15' },
  { label: 'Mar 2027 (Wilayah/Nasional)', date: '2027-03-15' },
  { label: 'Apr 2027 (Nasional Finals)', date: '2027-04-15' },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  problemStatuses,
  syllabusChecked,
  quickStartChecked,
  onToggleQuickStart,
  targetDate,
  onTargetDateChange,
  onNavigateTab,
  ladderCompletedCount,
}) => {
  const totalWorked = TOPIC_MODULES.reduce((acc, m) => acc + m.problems.length, 0);
  const solvedWorked = TOPIC_MODULES.reduce(
    (acc, m) => acc + m.problems.filter((p) => problemStatuses[p.id] === 'solved').length,
    0
  );
  const totalSyllabus = TOPIC_MODULES.reduce((acc, m) => acc + m.syllabus.length, 0);
  const doneSyllabus = TOPIC_MODULES.reduce(
    (acc, m) => acc + m.syllabus.filter((s) => syllabusChecked[s.id]).length,
    0
  );

  const today = new Date();
  const parsedTarget = new Date(`${targetDate}T00:00:00`);
  const diffDays = Math.max(
    0,
    Math.ceil((parsedTarget.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Trophy className="size-3.5" />
              ONMIPA-PT / KNMIPA &amp; Peer University Olympiads
            </div>
            <h1 className="text-2xl font-semibold text-balance text-stone-900 sm:text-3xl dark:text-stone-50">
              ONMIPA Matematika Preparation Studio
            </h1>
            <p className="text-sm text-pretty text-stone-600 dark:text-stone-300">
              Your complete bilingual (English + Indonesia) compilation for{' '}
              <strong>ONMIPA-PT Bidang Matematika</strong> and stepping-stone college contests easier
              than Putnam (<strong>VTRMC, SEEMOUS, VJIMC, Simon Marais</strong>) — built for your{' '}
              <strong>Feb–Apr 2027</strong> competition window.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-700 dark:bg-stone-950">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-500 dark:text-stone-400">
              <Calendar className="size-3.5" />
              Target Contest Date
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
                {diffDays}
              </span>
              <span className="text-xs text-stone-600 dark:text-stone-300">days remaining</span>
            </div>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => onTargetDateChange(e.target.value)}
              aria-label="Target contest date"
              className="mt-2 w-full rounded-md border border-stone-200 bg-white px-2 py-1 text-xs text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {TARGET_PRESETS.map((preset) => (
                <button
                  key={preset.date}
                  type="button"
                  onClick={() => onTargetDateChange(preset.date)}
                  className={cn(
                    'rounded border px-1.5 py-0.5 text-[11px] transition-colors duration-150',
                    targetDate === preset.date
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800'
                  )}
                >
                  {preset.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-stone-200 bg-stone-50/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs text-stone-500 dark:text-stone-400">Worked Proofs Solved</div>
            <div className="mt-1 text-xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {solvedWorked} / {totalWorked}
            </div>
            <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              6 graded problems per ONMIPA domain
            </div>
          </div>

          <div className="rounded-lg border border-stone-200 bg-stone-50/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs text-stone-500 dark:text-stone-400">Syllabus Topics Mastered</div>
            <div className="mt-1 text-xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {doneSyllabus} / {totalSyllabus}
            </div>
            <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Official BPTI / Puspresnas 5-domain checklist
            </div>
          </div>

          <div className="rounded-lg border border-stone-200 bg-stone-50/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs text-stone-500 dark:text-stone-400">External Ladder ("First 30")</div>
            <div className="mt-1 text-xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {ladderCompletedCount} / 30
            </div>
            <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              VTRMC → SEEMOUS → Simon Marais → Putnam
            </div>
          </div>
        </div>
      </section>

      {/* 5 Domain Progress Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-balance text-stone-900 dark:text-stone-50">
            5 Official ONMIPA Fields (5 Bidang Matematika)
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('topics')}
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
          >
            Open Topics <ArrowRight className="size-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {TOPIC_MODULES.map((mod) => {
            const modSolved = mod.problems.filter((p) => problemStatuses[p.id] === 'solved').length;
            const modSyl = mod.syllabus.filter((s) => syllabusChecked[s.id]).length;
            const pct = Math.round((modSolved / mod.problems.length) * 100);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigateTab('topics', mod.id)}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 text-left transition-colors duration-150 hover:border-indigo-300 hover:bg-stone-50/70 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-indigo-700 dark:hover:bg-stone-800/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-50">
                      {mod.nameEn}
                    </span>
                    <span className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                      {mod.nameId}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-pretty text-stone-500 dark:text-stone-400">
                    {mod.examWeight}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs tabular-nums text-stone-600 dark:text-stone-300">
                    <span>
                      Proofs: {modSolved}/{mod.problems.length}
                    </span>
                    <span>
                      Syllabus: {modSyl}/{mod.syllabus.length}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                    <div
                      className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ONMIPA Pipeline & First 7 Days */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-lg font-semibold text-balance text-stone-900 dark:text-stone-50">
            ONMIPA-PT Selection Pipeline
          </h2>
          <p className="mt-1 text-xs text-pretty text-stone-500 dark:text-stone-400">
            How campus selection feeds into Wilayah, Nasional, and the Indonesian IMC team.
          </p>
          <div className="mt-4 space-y-3">
            {ONMIPA_PIPELINE.map((item) => (
              <div
                key={item.stage}
                className="rounded-lg border border-stone-100 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {item.stage}
                  </span>
                  <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {item.window}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">{item.format}</p>
                <p className="mt-1 text-xs font-medium text-stone-700 dark:text-stone-300">
                  {item.goal}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-lg font-semibold text-balance text-stone-900 dark:text-stone-50">
            First 7 Days Quick-Start
          </h2>
          <p className="mt-1 text-xs text-pretty text-stone-500 dark:text-stone-400">
            Do these 7 concrete actions this week to gain momentum immediately.
          </p>
          <ul className="mt-4 space-y-2">
            {FIRST_7_DAYS.map((item) => {
              const checked = !!quickStartChecked[item.id];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleQuickStart(item.id)}
                    className={cn(
                      'flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left text-xs transition-colors duration-150',
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50 text-stone-500 line-through dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-stone-400'
                        : 'border-stone-100 bg-stone-50/60 text-stone-800 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-200 dark:hover:bg-stone-800'
                    )}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="mt-0.5 size-4 shrink-0 text-stone-400" />
                    )}
                    <span className="text-pretty leading-relaxed">{item.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Competition Difficulty Ladder Table */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <h2 className="text-lg font-semibold text-balance text-stone-900 dark:text-stone-50">
          College Math Olympiad Difficulty Ladder (Easier → Putnam)
        </h2>
        <p className="mt-1 text-xs text-pretty text-stone-500 dark:text-stone-400">
          Use easier undergraduate contests first so you build speed and confidence before touching Putnam or IMC.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400">
                <th className="py-2 pr-4 font-semibold">Competition</th>
                <th className="py-2 pr-4 font-semibold">Tier</th>
                <th className="py-2 pr-4 font-semibold">Difficulty</th>
                <th className="py-2 pr-4 font-semibold">Format &amp; Style</th>
                <th className="py-2 font-semibold">Role in ONMIPA Prep</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {COMPETITION_COMPARISON.map((row) => (
                <tr key={row.name} className="align-top">
                  <td className="py-2.5 pr-4 font-semibold text-stone-900 dark:text-stone-100">
                    {row.name}
                  </td>
                  <td className="py-2.5 pr-4 text-indigo-700 dark:text-indigo-400">
                    {row.tierLabel}
                  </td>
                  <td className="py-2.5 pr-4 text-stone-700 dark:text-stone-300">
                    {row.difficulty}
                  </td>
                  <td className="py-2.5 pr-4 text-stone-600 dark:text-stone-400">{row.style}</td>
                  <td className="py-2.5 text-stone-700 dark:text-stone-300">
                    {row.onmipaRelevance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
