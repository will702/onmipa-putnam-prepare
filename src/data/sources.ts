import type { SourceItem } from '../types';

export const SOURCES_LIST: SourceItem[] = [
  // Websites & Archives
  {
    id: 'mathcyber1997',
    title: 'Mathcyber1997 — Arsip Soal & Pembahasan ONMIPA/KNMIPA',
    authorOrOrg: 'Mathcyber1997 (Indonesia)',
    category: 'websites',
    tier: 1,
    domains: ['all'],
    url: 'https://mathcyber1997.com/',
    language: 'ID',
    whyUse:
      'The single best Indonesian archive for ONMIPA-PT / KNMIPA Matematika past papers (Seleksi PT, Wilayah, and Nasional) with clean LaTeX solutions.',
    readSkipGuide:
      'Navigate to Olimpiade -> ON MIPA-PT Bidang Matematika. Filter by recent years first (2018–2024), then drill older Wilayah sets for speed.',
    freeAccess: true,
  },
  {
    id: 'puspresnas-bpti',
    title: 'Puspresnas / BPTI Official Portal',
    authorOrOrg: 'Kemendiktisaintek / Kemendikdasmen RI',
    category: 'websites',
    tier: 1,
    domains: ['all'],
    url: 'https://pusatprestasinasional.kemdikbud.go.id/',
    language: 'ID',
    whyUse:
      'Official Indonesian organizer for ONMIPA-PT / KNMIPA schedules, Pedoman (official rulebook & syllabus updates), and registration announcements.',
    readSkipGuide:
      'Always check the current year Pedoman PDF before February to confirm any exam format or syllabus adjustments.',
    freeAccess: true,
  },
  {
    id: 'seemous',
    title: 'SEEMOUS Official Archive (South Eastern European Math Olympiad)',
    authorOrOrg: 'MASSEE',
    category: 'websites',
    tier: 2,
    domains: ['linear-algebra', 'real-analysis', 'combinatorics'],
    url: 'https://massee-org.eu/index.php/competitions/seemous',
    language: 'EN',
    whyUse:
      'Targeted at 1st and 2nd year university students — easier and less trick-obsessed than Putnam, making it the closest difficulty match to ONMIPA Nasional.',
    readSkipGuide:
      'Download past problem & solution PDFs from 2015–present. Prioritize Problems 1–3 on each paper first.',
    freeAccess: true,
  },
  {
    id: 'vtrmc-exams',
    title: 'VTRMC — Virginia Tech Regional Mathematics Contest Archive',
    authorOrOrg: 'Virginia Tech Department of Mathematics',
    category: 'websites',
    tier: 1,
    domains: ['all'],
    url: 'https://math.vt.edu/undergrad-math/vtrmc/exams.html',
    language: 'EN',
    whyUse:
      'Classic undergraduate warmup contest (1979–2022). Problems 1–4 are markedly friendlier than Putnam while building real olympiad instincts.',
    readSkipGuide:
      'Pair with the separate Solutions page (math.vt.edu/undergrad-math/vtrmc/solutions.html). Use Problems 1–3 for 30-minute drills.',
    freeAccess: true,
  },
  {
    id: 'vtrmc-solutions',
    title: 'VTRMC Official Solutions Archive',
    authorOrOrg: 'Virginia Tech Department of Mathematics',
    category: 'websites',
    tier: 1,
    domains: ['all'],
    url: 'https://math.vt.edu/undergrad-math/vtrmc/solutions.html',
    language: 'EN',
    whyUse:
      'Clean official writeups for VTRMC exams dating back to 1987 — great models for concise English proof style.',
    readSkipGuide:
      'Only open after hitting the 30–45 minute Struggle Rule on VTRMC problems.',
    freeAccess: true,
  },
  {
    id: 'vjimc',
    title: 'VJIMC — Vojtěch Jarník International Math Competition',
    authorOrOrg: 'University of Ostrava',
    category: 'websites',
    tier: 2,
    domains: ['linear-algebra', 'real-analysis', 'abstract-algebra', 'combinatorics'],
    url: 'https://vjimc.osu.cz/',
    language: 'EN',
    whyUse:
      'Features Category I (1st–2nd year) and Category II (3rd–4th year). Category I is pure gold for ONMIPA Nasional prep.',
    readSkipGuide:
      'Start with Category I Problems 1–3; attempt Category II only after Phase 2.',
    freeAccess: true,
  },
  {
    id: 'simon-marais',
    title: 'Simon Marais Mathematics Competition (SMMC) Past Papers',
    authorOrOrg: 'Simon Marais Mathematics Competition',
    category: 'websites',
    tier: 3,
    domains: ['all'],
    url: 'https://www.simonmarais.org/',
    language: 'EN',
    whyUse:
      'Asia-Pacific university olympiad with full Paper A & Paper B archives and wonderfully detailed official solutions.',
    readSkipGuide:
      'Start with A1, A2, B1, B2 from 2017–2024. Treat A3/B3/A4/B4 as stretch challenges.',
    freeAccess: true,
  },
  {
    id: 'putnam-archive',
    title: 'The Putnam Archive (Kiran Kedlaya)',
    authorOrOrg: 'Kiran Kedlaya / MAA',
    category: 'websites',
    tier: 3,
    domains: ['all'],
    url: 'https://kskedlaya.org/putnam-archive/',
    language: 'EN',
    whyUse:
      'The definitive online repository of Putnam exams (1985–present) with multiple clean solutions and commentary.',
    readSkipGuide:
      'Do NOT start from A6! Filter strictly to A1, B1, A2, B2 first — those match ONMIPA Nasional Gold / IMC difficulty.',
    freeAccess: true,
  },
  {
    id: 'imc-archive',
    title: 'IMC — International Mathematics Competition for University Students',
    authorOrOrg: 'University College London / IMC',
    category: 'websites',
    tier: 3,
    domains: ['all'],
    url: 'https://www.imc-math.org.uk/',
    language: 'EN',
    whyUse:
      'Official archive of IMC papers & solutions. Indonesia selects its IMC team directly from ONMIPA Nasional medalists.',
    readSkipGuide:
      'Focus on Day 1 Problem 1–2 and Day 2 Problem 1–2. Notice how heavily IMC tests Linear Algebra + Real Analysis + Polynomials.',
    freeAccess: true,
  },
  {
    id: 'aops-contests',
    title: 'AoPS Community — College Math Contest Collections',
    authorOrOrg: 'Art of Problem Solving',
    category: 'websites',
    tier: 'all',
    domains: ['all'],
    url: 'https://artofproblemsolving.com/community/c13_contests',
    language: 'EN',
    whyUse:
      'Community threads with multiple alternative proofs for Putnam, IMC, SEEMOUS, Simon Marais, and national college contests.',
    readSkipGuide:
      'Search specific contest years to compare multiple solution paths after solving a problem yourself.',
    freeAccess: true,
  },

  // Problem-Solving Bridge Books
  {
    id: 'putnam-and-beyond',
    title: 'Putnam and Beyond',
    authorOrOrg: 'Răzvan Gelca & Titu Andreescu',
    category: 'problem-books',
    tier: 2,
    domains: ['linear-algebra', 'real-analysis', 'abstract-algebra', 'combinatorics'],
    language: 'EN',
    whyUse:
      'The #1 bridge textbook from standard undergraduate lectures to university math olympiads, organized by proof technique.',
    readSkipGuide:
      'Read Ch. 1 (Proofs), Ch. 2 (Algebra/Linear Algebra), Ch. 3 (Real Analysis), Ch. 6 (Combinatorics). Skip geometry-heavy Euclidean sections for ONMIPA.',
    freeAccess: false,
  },
  {
    id: 'kaczor-nowak',
    title: 'Problems in Mathematical Analysis (Vols. I, II, III)',
    authorOrOrg: 'W. J. Kaczor & M. T. Nowak',
    category: 'problem-books',
    tier: 2,
    domains: ['real-analysis'],
    language: 'EN',
    whyUse:
      'Massive, graded real-analysis problem bank with complete proofs — practically a secret weapon for ONMIPA Analisis Real.',
    readSkipGuide:
      'Vol. I (Sequences & Series), Vol. II (Continuity & Differentiation), Vol. III (Integration). Solve odd-numbered problems in each section.',
    freeAccess: false,
  },
  {
    id: 'prasolov-linalg',
    title: 'Problems and Theorems in Linear Algebra',
    authorOrOrg: 'Viktor V. Prasolov',
    category: 'problem-books',
    tier: 2,
    domains: ['linear-algebra'],
    language: 'EN',
    whyUse:
      'Rich collection of matrix tricks, rank inequalities, determinants, and eigenvalue lemmas with concise solutions.',
    readSkipGuide:
      'Focus on Ch. 1 (Determinants), Ch. 2 (Linear Spaces), Ch. 3 (Linear Operators & Eigenvalues). Skip advanced multilinear tensors.',
    freeAccess: false,
  },
  {
    id: 'engel-strategies',
    title: 'Problem-Solving Strategies',
    authorOrOrg: 'Arthur Engel',
    category: 'problem-books',
    tier: 2,
    domains: ['combinatorics'],
    language: 'EN',
    whyUse:
      'Unbeatable for invariants, extremal principle, pigeonhole, and olympiad combinatorics intuition.',
    readSkipGuide:
      'Read Ch. 1 (Invariance), Ch. 3 (Extremal Principle), Ch. 4 (Box Principle), Ch. 5 (Enumerative Combinatorics).',
    freeAccess: false,
  },
  {
    id: 'kedlaya-putnam-books',
    title: 'The William Lowell Putnam Mathematical Competition (1985–2000 & 2001–2016)',
    authorOrOrg: 'Kiran Kedlaya, Bjorn Poonen, Ravi Vakil',
    category: 'problem-books',
    tier: 3,
    domains: ['all'],
    language: 'EN',
    whyUse:
      'Features insightful commentary explaining *how someone would think of the proof* rather than just terse answers.',
    readSkipGuide:
      'Read the commentary on A1/B1/A2/B2 problems across 10–15 years.',
    freeAccess: false,
  },

  // Core Textbooks
  {
    id: 'bartle-sherbert',
    title: 'Introduction to Real Analysis (4th ed.)',
    authorOrOrg: 'Robert G. Bartle & Donald R. Sherbert',
    category: 'textbooks',
    tier: 1,
    domains: ['real-analysis'],
    language: 'EN',
    whyUse:
      'Standard Indonesian campus textbook (ITB/UGM/UI) directly aligned with ONMIPA Analisis Real definitions and theorem phrasing.',
    readSkipGuide:
      'Read Ch. 2–8 thoroughly (Completeness, Sequences, Limits, Continuity, Differentiation, Riemann Integral).',
    freeAccess: false,
  },
  {
    id: 'abbott-analysis',
    title: 'Understanding Analysis',
    authorOrOrg: 'Stephen Abbott',
    category: 'textbooks',
    tier: 1,
    domains: ['real-analysis'],
    language: 'EN',
    whyUse:
      'Best intuitive introduction to rigorous analysis, counterexamples, and uniform convergence.',
    readSkipGuide:
      'Do not skip the "Project" sections or Ch. 6 (Sequences and Series of Functions).',
    freeAccess: false,
  },
  {
    id: 'axler-ladr',
    title: 'Linear Algebra Done Right (4th ed., Open Access)',
    authorOrOrg: 'Sheldon Axler',
    category: 'textbooks',
    tier: 2,
    domains: ['linear-algebra'],
    url: 'https://linear.axler.net/',
    language: 'EN',
    whyUse:
      'Freely available legally from the author! Builds deep conceptual mastery of operators, minimal polynomials, and spectral theory.',
    readSkipGuide:
      'Pair with Anton/Friedberg for determinant computations, since Axler delays determinants until late in the book.',
    freeAccess: true,
  },
  {
    id: 'gallian-algebra',
    title: 'Contemporary Abstract Algebra',
    authorOrOrg: 'Joseph A. Gallian',
    category: 'textbooks',
    tier: 1,
    domains: ['abstract-algebra'],
    language: 'EN',
    whyUse:
      'Friendly, example-packed guide to groups, cyclic/dihedral structure, homomorphisms, rings, ideals, and polynomial irreducibility.',
    readSkipGuide:
      'Read Ch. 1–17 + Ch. 24 (Sylow Theorems). Skip Galois theory Ch. 32+ unless aiming for stretch problems.',
    freeAccess: false,
  },
  {
    id: 'brown-churchill',
    title: 'Complex Variables and Applications',
    authorOrOrg: 'James Ward Brown & Ruel V. Churchill',
    category: 'textbooks',
    tier: 1,
    domains: ['complex-analysis'],
    language: 'EN',
    whyUse:
      'Classic Indonesian university reference for ONMIPA Analisis Kompleks: Cauchy–Riemann, Laurent series, and residue integration.',
    readSkipGuide:
      'Read Ch. 1–7 (up to Residues & Poles). Skim conformal mapping details unless time permits.',
    freeAccess: false,
  },
  {
    id: 'brualdi-combinatorics',
    title: 'Introductory Combinatorics',
    authorOrOrg: 'Richard A. Brualdi',
    category: 'textbooks',
    tier: 1,
    domains: ['combinatorics'],
    language: 'EN',
    whyUse:
      'Widely cited in UGM/ITB ONMIPA training syllabi for Pigeonhole, Inclusion–Exclusion, Generating Functions, and Graph Theory.',
    readSkipGuide:
      'Focus on Ch. 3, 5, 6, 7, 11–12. Skip specialized design theory chapters.',
    freeAccess: false,
  },

  // Free Courses & Videos
  {
    id: 'mit-ocw',
    title: 'MIT OpenCourseWare (18.06, 18.100A, 18.701, 18.A34 Putnam Seminar)',
    authorOrOrg: 'MIT Mathematics',
    category: 'courses-videos',
    tier: 'all',
    domains: ['all'],
    url: 'https://ocw.mit.edu/',
    language: 'EN',
    whyUse:
      'Free lecture notes, problem sets, and exams — especially 18.A34 (Putnam Seminar) for contest tactics and 18.06 (Gilbert Strang) for matrix intuition.',
    readSkipGuide:
      'Search "18.A34" on OCW for themed handouts (Polynomials, Inequalities, Generating Functions, Matrices).',
    freeAccess: true,
  },
  {
    id: 'evan-chen-napkin',
    title: 'An Infinitely Large Napkin & OTIS Excerpts',
    authorOrOrg: 'Evan Chen',
    category: 'courses-videos',
    tier: 2,
    domains: ['abstract-algebra', 'real-analysis', 'complex-analysis', 'linear-algebra'],
    url: 'https://web.evanchen.cc/napkin.html',
    language: 'EN',
    whyUse:
      'Free, crystal-clear book explaining undergraduate/graduate math concepts (Groups, Rings, Linear Algebra, Complex Analysis) without fluff.',
    readSkipGuide:
      'Read Part I (Groups), Part II (Metric Spaces & Continuity), Part IV (Linear Algebra), and Complex Analysis chapters.',
    freeAccess: true,
  },
  {
    id: 'michael-penn',
    title: 'Michael Penn — Putnam & Math Olympiad Walkthroughs',
    authorOrOrg: 'Michael Penn (YouTube)',
    category: 'courses-videos',
    tier: 2,
    domains: ['all'],
    url: 'https://www.youtube.com/@MichaelPennMath',
    language: 'EN',
    whyUse:
      'Hundreds of short 10-minute videos solving Putnam A1–B2, IMC, VTRMC, and slick analysis/algebra problems.',
    readSkipGuide:
      'Pause the video immediately after he writes the problem statement and try it for 20 minutes first!',
    freeAccess: true,
  },
  {
    id: '3blue1brown',
    title: '3Blue1Brown — Essence of Linear Algebra & Calculus',
    authorOrOrg: 'Grant Sanderson',
    category: 'courses-videos',
    tier: 1,
    domains: ['linear-algebra', 'real-analysis', 'complex-analysis'],
    url: 'https://www.3blue1brown.com/',
    language: 'EN',
    whyUse:
      'Builds geometric intuition for determinants, rank, change of basis, and eigenvalues in 2 hours total.',
    readSkipGuide:
      'Watch "Essence of Linear Algebra" early in Phase 1 before memorizing matrix proofs.',
    freeAccess: true,
  },
];
