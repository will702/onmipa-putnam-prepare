# ONMIPA Matematika & College Math Olympiad Studio

An interactive **English + Bahasa Indonesia** study web app for **ONMIPA-PT / KNMIPA Bidang Matematika** and stepping-stone college-level math olympiads (**VTRMC, SEEMOUS, VJIMC, Simon Marais, IMC, Putnam A1–B2**), tailored for a **February–April 2027** preparation cycle.

## What Is Inside

- **Overview & Difficulty Ladder**: Selection pipeline (Kampus → Wilayah → Nasional → IMC), competition comparison table, target exam countdown, and a First 7 Days Quick-Start checklist.
- **Feb–Apr 2027 Roadmap**: 16-week structured plan (Dec 2026 → Apr 2027) plus the *Prove-Before-Peeking*, *30–45 Minute Struggle Rule*, and *Post-Mortem Lemma Extraction* playbooks.
- **5 Official ONMIPA Topics** (*Linear Algebra / Aljabar Linear*, *Real Analysis / Analisis Real*, *Abstract Algebra / Struktur Aljabar*, *Complex Analysis / Analisis Kompleks*, *Combinatorics / Kombinatorika*):
  - Bilingual syllabus checklists
  - High-yield theorems & classic traps
  - **30 graded worked problems** (6 per domain across Tier 1–3) with spoiler-free hints, full KaTeX-rendered proofs, and pattern takeaways
- **Sources & Sites**: Verified links to Indonesian & international archives (`Mathcyber1997`, `Puspresnas/BPTI`, `SEEMOUS`, `VTRMC`, `VJIMC`, `Simon Marais`, `Putnam Archive`, `IMC`), textbook read/skip guides, and free courses.
- **Tricks & Counterexamples**: 20 cross-topic trigger patterns and 20 classic counterexamples with a built-in Flashcard Quiz mode.
- **Practice & Log**: Curated "First 30" external problem ladder, built-in Struggle Timer, personal problem-solving log, and JSON progress export/import.

## Run Locally

```bash
npm install
npm run dev
```

Verify all LaTeX formulas and build for production:

```bash
npm run verify:math
npm run build
```
