import type { PlaybookRule, RoadmapPhase } from '../types';

export const LEARN_FASTER_PLAYBOOK: PlaybookRule[] = [
  {
    id: 'prove-before-peeking',
    title: '1. The Prove-Before-Peeking Textbook Loop',
    titleId: 'Baca Aktif: Buktikan Sebelum Mengintip',
    summary:
      'Reading Bartle, Axler, or Gallian cover-to-cover passively is the slowest way to prepare. Treat every theorem as a mini-problem first.',
    steps: [
      'Read the theorem statement and pause for 3–5 minutes: ask "Why should this be true?" and "Which hypothesis fails if I drop it?"',
      'Try to sketch the proof yourself before reading the textbook proof. Even a failed 3-minute attempt primes your brain to notice the exact key step.',
      'Only read the textbook proof to spot the 1–2 non-obvious steps, then close the book and rewrite the proof from memory.',
    ],
  },
  {
    id: 'struggle-rule',
    title: '2. The 30–45 Minute Struggle Rule',
    titleId: 'Aturan Berjuang 30–45 Menit',
    summary:
      'Checking solutions after 5 minutes creates an illusion of competence ("oh, that makes sense") without building search instincts.',
    steps: [
      'Start the 30-minute Struggle Timer. During that window: test small cases ($n=1,2,3$), check extreme matrices ($I_n$, rank-1, nilpotent), or draw pictures.',
      'If stuck at 30 minutes, open ONLY the spoiler-free Hint and spend another 15 minutes.',
      'If still stuck at 45 minutes, read the Full Proof — then wait 48 hours and re-solve the same problem cold on blank paper.',
    ],
  },
  {
    id: 'lemma-extraction',
    title: '3. Post-Mortem Lemma Extraction',
    titleId: 'Ekstraksi Teknik Setelah Pembahasan',
    summary:
      'Never finish a problem by just saying "I understand the solution." Extract the reusable trigger into your Practice Log.',
    steps: [
      String.raw`Write a 1-sentence trigger: "When I see [X], I should try [Y]" (e.g., "$AB - BA = I \implies$ take trace", "$\int f = 0 \implies$ multiply by $e^{\lambda x}$").`,
      'Ask: what was the single step I could NOT have guessed? That step goes into your spaced-repetition revisit queue (Day +3, Day +10, Day +28).',
    ],
  },
  {
    id: 'exam-execution',
    title: '4. ONMIPA Proof & Partial-Credit Strategy',
    titleId: 'Strategi Penulisan Bukti & Nilai Parsial',
    summary:
      'ONMIPA grades both short answers (isian singkat) and full essays (uraian). Clean structure turns half-ideas into real points.',
    steps: [
      'Start every essay proof by stating what you will prove, listing boundary checks ($n=1$, $z=0$, empty set), and naming classic theorems clearly (e.g., "By Bolzano–Weierstrass / Teorema Bolzano–Weierstrass...").',
      String.raw`For short answers, double-check with $n=2$ or $2 \times 2$ diagonal/nilpotent matrices before committing.`,
      'Never leave a proof blank: write true special cases ($n=2$, diagonalizable case, continuous case) cleanly — graders reward genuine progress.',
    ],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    phaseLabel: 'Phase 1 • Weeks 1–5',
    dateRange: 'Dec 9 – Mid Jan 2027',
    title: 'Core Foundations & Campus Selection Speed',
    titleId: 'Fondasi Utama & Persiapan Seleksi Kampus',
    focusSummary:
      'Prioritize the 3 highest-ROI ONMIPA fields first: Linear Algebra (Aljabar Linear), Real Analysis (Analisis Real), and Combinatorics (Kombinatorika).',
    milestone: 'Target: Top finish in Seleksi Kampus (Jan/Feb) + complete all 12 Tier-1/Tier-2 problems in these 3 domains.',
    tasks: [
      {
        id: 'p1-t1',
        text: 'Linear Algebra: Master rank-nullity, trace cyclic invariance, eigenvalues, Cayley–Hamilton, and 2x2/rank-1 determinant tricks.',
        topicHint: 'linear-algebra',
      },
      {
        id: 'p1-t2',
        text: 'Real Analysis: Drill epsilon-N limits, Monotone Convergence, Stolz–Cesaro, Rolle/MVT auxiliary functions, and Riemann integral bounds.',
        topicHint: 'real-analysis',
      },
      {
        id: 'p1-t3',
        text: 'Combinatorics: Practice Pigeonhole, Double Counting, Inclusion–Exclusion, linear recurrences, and basic graph degree/tree arguments.',
        topicHint: 'combinatorics',
      },
      {
        id: 'p1-t4',
        text: 'Solve 2 past ONMIPA Seleksi PT / Wilayah papers from Mathcyber1997 under timed conditions.',
        topicHint: 'mixed',
      },
      {
        id: 'p1-t5',
        text: 'Complete Problems #1–#10 in the "First 30" External Ladder (VTRMC & ONMIPA Wilayah tier).',
        topicHint: 'mixed',
      },
    ],
  },
  {
    id: 'phase-2',
    phaseLabel: 'Phase 2 • Weeks 6–10',
    dateRange: 'Late Jan – Feb 2027',
    title: 'Abstract & Complex Mastery + Wilayah Peak',
    titleId: 'Struktur Aljabar, Analisis Kompleks & Puncak Wilayah',
    focusSummary:
      'Add the two remaining ONMIPA domains — Abstract Algebra (Struktur Aljabar) and Complex Analysis (Analisis Kompleks) — which often separate Wilayah qualifiers from non-qualifiers.',
    milestone: 'Target: Peak readiness for Seleksi Wilayah (Feb/Mar) + finish SEEMOUS stepping-stone sets.',
    tasks: [
      {
        id: 'p2-t1',
        text: 'Abstract Algebra: Master Lagrange, First Isomorphism Theorem, group actions, Sylow basics, ideals, finite fields, and shifted Eisenstein.',
        topicHint: 'abstract-algebra',
      },
      {
        id: 'p2-t2',
        text: 'Complex Analysis: Master roots of unity, Cauchy–Riemann, Liouville, Cauchy Integral Formula, Residues, and Rouche zero-counting.',
        topicHint: 'complex-analysis',
      },
      {
        id: 'p2-t3',
        text: 'Finish all 30 internal worked problems across all 5 topic modules and mark weak ones "Revisit".',
        topicHint: 'mixed',
      },
      {
        id: 'p2-t4',
        text: 'Solve 2 full SEEMOUS papers (4 problems each) and Problems #11–#20 on the External Ladder.',
        topicHint: 'mixed',
      },
    ],
  },
  {
    id: 'phase-3',
    phaseLabel: 'Phase 3 • Weeks 11–14',
    dateRange: 'March 2027',
    title: 'ONMIPA Nasional & Upper-Tier Olympiad Bridge',
    titleId: 'Simulasi ONMIPA Nasional & Jembatan Simon Marais / Putnam',
    focusSummary:
      'Shift from single-topic study to cold, mixed-topic proof generation using Simon Marais (SMMC), Putnam A1–B2, IMC P1–P2, and past ONMIPA Nasional finals.',
    milestone: 'Target: Score consistently on mixed 4-hour sessions and handle unfamiliar cross-topic problems calmly.',
    tasks: [
      {
        id: 'p3-t1',
        text: 'Run two full 2-day ONMIPA Nasional mock exams (short answers + essays) using past BPTI/Mathcyber1997 finals.',
        topicHint: 'mixed',
      },
      {
        id: 'p3-t2',
        text: 'Work through Simon Marais Paper A1–A2 / B1–B2 and Putnam A1–B2 (Problems #21–#30 on the External Ladder).',
        topicHint: 'mixed',
      },
      {
        id: 'p3-t3',
        text: 'Drill the 20 Counterexample Flashcards until you can cite a counterexample in under 15 seconds for each false claim.',
        topicHint: 'mixed',
      },
      {
        id: 'p3-t4',
        text: 'Re-solve every problem tagged "Revisit" in your Practice Log completely from scratch without hints.',
        topicHint: 'mixed',
      },
    ],
  },
  {
    id: 'phase-4',
    phaseLabel: 'Phase 4 • Weeks 15–16',
    dateRange: 'April 2027',
    title: 'Sharpness, Weak-Spot Patching & Exam Execution',
    titleId: 'Pemantapan Akhir, Tambal Celah & Eksekusi Lomba',
    focusSummary:
      'No cramming massive new textbooks. Focus on speed, theorem recall, edge-case hygiene, and clean write-ups ahead of April finals.',
    milestone: 'Target: Peak mental clarity, zero careless boundary mistakes, and confident proof structure.',
    tasks: [
      {
        id: 'p4-t1',
        text: 'Audit all 5 Syllabus Checklists and patch any unchecked medium-priority theorem (e.g., uniform convergence vs. Sylow vs. Rouche).',
        topicHint: 'mixed',
      },
      {
        id: 'p4-t2',
        text: 'Do one final light 3-hour mixed warm-up (1 easy + 1 medium problem per domain) focused purely on clean presentation.',
        topicHint: 'mixed',
      },
      {
        id: 'p4-t3',
        text: 'Review the 20 Signature Tricks sheet and sleep well 48 hours before exam day.',
        topicHint: 'mixed',
      },
    ],
  },
];
