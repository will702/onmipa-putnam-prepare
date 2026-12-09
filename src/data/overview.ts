import type { CompetitionRow } from '../types';

export const ONMIPA_PIPELINE = [
  {
    stage: '1. Seleksi Perguruan Tinggi (Kampus)',
    window: 'Jan – Feb',
    format: 'Internal campus test (short answers + essays)',
    goal: 'Finish top 5–7 at your university to earn a regional slot (Seleksi Wilayah / LLDIKTI).',
  },
  {
    stage: '2. Seleksi Tingkat Wilayah',
    window: 'Feb – Mar',
    format: 'Regional paper covering all 5 ONMIPA domains',
    goal: 'Qualify among top regional performers + national wildcards to enter ONMIPA Nasional.',
  },
  {
    stage: '3. ONMIPA-PT / KNMIPA Nasional',
    window: 'Mar – May (varies by BPTI calendar)',
    format: '2-day written proof & short-answer exam across 5 core fields',
    goal: 'Win Gold / Silver / Bronze / Honorable Mention medals & qualify for IMC national selection.',
  },
  {
    stage: '4. Pelatnas IMC (International Mathematics Competition)',
    window: 'Summer (Post-ONMIPA)',
    format: '2 days × 5 proof problems (international university olympiad)',
    goal: 'Top ONMIPA medalists are invited to represent Indonesia at IMC.',
  },
];

export const COMPETITION_COMPARISON: CompetitionRow[] = [
  {
    name: 'ONMIPA Kampus / Wilayah',
    tierLabel: 'Tier 1 (Foundation)',
    difficulty: 'Accessible → Moderate',
    style: 'Syllabus-driven (calculus, linear algebra, basic proofs, counting)',
    onmipaRelevance: 'Direct entry gate — high-ROI speed & zero careless errors.',
  },
  {
    name: 'VTRMC (Virginia Tech Regional)',
    tierLabel: 'Tier 1 (Warmup)',
    difficulty: 'Easier than Putnam A1–A3',
    style: '7 problems in 2.5 hrs; clean calculus, linear algebra, combinatorics',
    onmipaRelevance: 'Best timed warmup before Wilayah and SEEMOUS.',
  },
  {
    name: 'SEEMOUS',
    tierLabel: 'Tier 2 (Core Bridge)',
    difficulty: 'Easier than Putnam; matches ONMIPA Nasional',
    style: '4 proof problems in 5 hrs; 1st–2nd year Analysis & Linear Algebra',
    onmipaRelevance: 'Closest international difficulty twin to ONMIPA Nasional.',
  },
  {
    name: 'VJIMC (Vojtěch Jarník Cat. I)',
    tierLabel: 'Tier 2 (Core Bridge)',
    difficulty: 'Moderate–Challenging',
    style: '4 proof problems in 4 hrs; clean theoretical undergraduate math',
    onmipaRelevance: 'Sharpens rigorous proof writing in Real Analysis & Algebra.',
  },
  {
    name: 'ONMIPA Nasional',
    tierLabel: 'Tier 2 (Target Exam)',
    difficulty: 'Challenging (Syllabus-focused)',
    style: '2 days: short-answer (isian singkat) + full proofs (uraian) across 5 fields',
    onmipaRelevance: 'Your primary target — rewards broad mastery across all 5 subjects.',
  },
  {
    name: 'Simon Marais (SMMC)',
    tierLabel: 'Tier 3 (Upper Bridge)',
    difficulty: 'Between SEEMOUS & Putnam',
    style: 'Paper A + Paper B (4 problems each); Asia-Pacific undergraduate olympiad',
    onmipaRelevance: 'Paper A1–A2 / B1–B2 train the exact creativity needed for ONMIPA Gold.',
  },
  {
    name: 'Putnam (A1–B2) & IMC (P1–P2)',
    tierLabel: 'Tier 3 (Upper Bridge)',
    difficulty: 'Hard (Putnam median is 0–2/120)',
    style: 'Trick-heavy creative proofs; IMC has explicit undergraduate syllabus',
    onmipaRelevance: 'Do A1–B2 & IMC P1–P2 only; skip A5–B6 unless aiming for Gold/IMC.',
  },
  {
    name: 'Miklós Schweitzer',
    tierLabel: 'Stretch Reference',
    difficulty: 'Research / Grad level (10 days open-book)',
    style: 'Deep active-research problems from Hungarian professors',
    onmipaRelevance: 'Not needed for ONMIPA — read only out of mathematical curiosity.',
  },
];

export const FIRST_7_DAYS = [
  {
    id: 'day-1',
    text: 'Day 1: Bookmark Mathcyber1997 + SEEMOUS + VTRMC archives in the Sources tab and download 2 recent ONMIPA Wilayah papers.',
  },
  {
    id: 'day-2',
    text: 'Day 2: Take a 90-minute diagnostic on 1 ONMIPA Wilayah paper (no notes!) to spot which of the 5 fields is weakest.',
  },
  {
    id: 'day-3',
    text: 'Day 3: Solve the 2 Tier-1 Linear Algebra problems in Topics using the 30-minute Struggle Timer before opening hints.',
  },
  {
    id: 'day-4',
    text: 'Day 4: Solve the 2 Tier-1 Real Analysis problems and review the Epsilon-Delta / MVT theorem sheet.',
  },
  {
    id: 'day-5',
    text: 'Day 5: Drill the 2 Tier-1 Combinatorics problems (Pigeonhole & Double Counting) and log your mistakes in Practice & Log.',
  },
  {
    id: 'day-6',
    text: 'Day 6: Read the "Prove-Before-Peeking" rule in Feb–Apr Roadmap and test 10 flashcards in Tricks & Counterexamples.',
  },
  {
    id: 'day-7',
    text: 'Day 7: Do 2 VTRMC early problems (P1–P2) and write full clean proofs — not scratch notes!',
  },
];
