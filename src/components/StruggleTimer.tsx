import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { cn } from '../utils/cn';

const PRESETS = [
  { label: '15m', seconds: 15 * 60 },
  { label: '30m', seconds: 30 * 60 },
  { label: '45m', seconds: 45 * 60 },
  { label: '180m', seconds: 180 * 60 },
];

export const StruggleTimer: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [presetSeconds, setPresetSeconds] = useState(30 * 60);
  const [remaining, setRemaining] = useState(30 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectPreset = (sec: number) => {
    setRunning(false);
    setPresetSeconds(sec);
    setRemaining(sec);
  };

  const hours = Math.floor(remaining / 3600);
  const mins = Math.floor((remaining % 3600) / 60);
  const secs = remaining % 60;
  const formatted =
    hours > 0
      ? `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150',
          running
            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
        )}
        aria-expanded={open}
        aria-label="Toggle Struggle Timer"
      >
        <Timer className="size-3.5" />
        <span className="font-mono-code tabular-nums">{formatted}</span>
        <span className="hidden sm:inline text-stone-500 dark:text-stone-400">
          {running ? 'Active' : 'Struggle Timer'}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-64 rounded-xl border border-stone-200 bg-white p-3.5 shadow-lg dark:border-stone-700 dark:bg-stone-900">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-800 dark:text-stone-100">
              Struggle Rule Timer
            </span>
            <span className="font-mono-code text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
              {formatted}
            </span>
          </div>
          <p className="mb-3 text-xs text-pretty text-stone-500 dark:text-stone-400">
            Stay on a problem for 30m before opening the Hint, 45m before Full Proof.
          </p>
          <div className="mb-3 grid grid-cols-4 gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => selectPreset(p.seconds)}
                className={cn(
                  'rounded-md border px-2 py-1 text-xs font-medium tabular-nums transition-colors duration-150',
                  presetSeconds === p.seconds
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (remaining === 0) setRemaining(presetSeconds);
                setRunning((r) => !r);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              {running ? 'Pause' : remaining === 0 ? 'Restart' : 'Start'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setRemaining(presetSeconds);
              }}
              className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-1.5 text-stone-600 transition-colors duration-150 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
              aria-label="Reset timer"
            >
              <RotateCcw className="size-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
