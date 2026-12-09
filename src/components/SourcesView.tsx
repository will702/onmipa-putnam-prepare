import React, { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { SOURCES_LIST } from '../data/sources';
import type { DifficultyTier, SourceCategory } from '../types';
import { cn } from '../utils/cn';

const CATEGORY_TABS: { value: 'all' | SourceCategory; label: string }[] = [
  { value: 'all', label: 'All Sources' },
  { value: 'websites', label: 'Websites & Past Papers' },
  { value: 'problem-books', label: 'Problem Books' },
  { value: 'textbooks', label: 'Core Textbooks' },
  { value: 'courses-videos', label: 'Courses & Videos' },
];

export const SourcesView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | SourceCategory>('all');
  const [tier, setTier] = useState<'all' | DifficultyTier>('all');

  const query = search.trim().toLowerCase();
  const filtered = SOURCES_LIST.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (tier !== 'all' && item.tier !== 'all' && item.tier !== tier) return false;
    if (!query) return true;
    return (
      item.title.toLowerCase().includes(query) ||
      item.authorOrOrg.toLowerCase().includes(query) ||
      item.whyUse.toLowerCase().includes(query) ||
      item.readSkipGuide.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <h1 className="text-2xl font-semibold text-balance text-stone-900 dark:text-stone-50">
          Curated Sources, Websites &amp; Problem Banks
        </h1>
        <p className="mt-1 text-sm text-pretty text-stone-600 dark:text-stone-300">
          Verified ONMIPA Indonesian archives, easier stepping-stone contests (VTRMC, SEEMOUS,
          VJIMC, Simon Marais), core textbooks, and what chapters to read vs. skip.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sources, e.g. Mathcyber1997, SEEMOUS, Bartle, Putnam..."
              aria-label="Search sources"
              className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: 'all', label: 'All Tiers' },
                { value: 1, label: 'Tier 1' },
                { value: 2, label: 'Tier 2' },
                { value: 3, label: 'Tier 3' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setTier(opt.value)}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150',
                  tier === opt.value
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setCategory(tab.value)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                category === tab.value
                  ? 'border-indigo-600 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-600'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300 dark:hover:bg-stone-800'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
          <p className="text-sm text-stone-600 dark:text-stone-300">
            No sources matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('all');
              setTier('all');
            }}
            className="mt-3 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                    {item.authorOrOrg}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                      {item.language}
                    </span>
                    {item.freeAccess && (
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        Free Online
                      </span>
                    )}
                    {item.tier !== 'all' && (
                      <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                        Tier {item.tier}
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="mt-1.5 text-base font-semibold text-balance text-stone-900 dark:text-stone-50">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs text-pretty leading-relaxed text-stone-600 dark:text-stone-300">
                  {item.whyUse}
                </p>

                <div className="mt-3 rounded-lg border border-stone-100 bg-stone-50 p-3 text-xs dark:border-stone-800 dark:bg-stone-950/60">
                  <span className="font-semibold text-stone-800 dark:text-stone-200">
                    What to Read / Skip:{' '}
                  </span>
                  <span className="text-stone-600 dark:text-stone-400">{item.readSkipGuide}</span>
                </div>
              </div>

              {item.url && (
                <div className="mt-4 pt-2">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    Visit Archive / Resource <ExternalLink className="size-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
