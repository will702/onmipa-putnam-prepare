import katex from 'katex';
import esbuild from 'esbuild';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();

async function loadBundle(entryRelativePath) {
  const result = await esbuild.build({
    entryPoints: [path.join(ROOT, entryRelativePath)],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', code);
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

function parseMathSegments(input) {
  const exprs = [];
  let i = 0;
  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (input[i] === '$' && input[i + 1] === '$') {
      let end = i + 2;
      let found = false;
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (input[end] === '$' && input[end + 1] === '$') {
          found = true;
          break;
        }
        end += 1;
      }
      if (found) {
        exprs.push({ displayMode: true, expr: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      let end = i + 1;
      let found = false;
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (input[end] === '$') {
          found = true;
          break;
        }
        if (input[end] === '\n') break;
        end += 1;
      }
      if (found && end > i + 1) {
        exprs.push({ displayMode: false, expr: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    i += 1;
  }
  return exprs;
}

let totalExprs = 0;
let errors = 0;

function checkString(str, contextLabel, isRawFormula = false) {
  if (typeof str !== 'string') return;
  if (/[\f\v\b\t]/.test(str)) {
    console.error(`Control character found in ${contextLabel}: ${JSON.stringify(str.slice(0, 80))}`);
    errors += 1;
  }
  if (isRawFormula) {
    totalExprs += 1;
    try {
      katex.renderToString(str, { displayMode: true, throwOnError: true, strict: false });
    } catch (err) {
      console.error(`KaTeX formula error in ${contextLabel}: ${str}\n  -> ${err.message}`);
      errors += 1;
    }
    return;
  }

  // Check for unbalanced $ signs
  const stripped = str.replace(/\\\$/g, '').replace(/\$\$[\s\S]*?\$\$/g, '');
  const singleCount = (stripped.match(/\$/g) || []).length;
  if (singleCount % 2 !== 0) {
    console.error(`Unbalanced $ delimiters in ${contextLabel}: ${str.slice(0, 120)}`);
    errors += 1;
  }

  const segs = parseMathSegments(str);
  for (const s of segs) {
    totalExprs += 1;
    try {
      katex.renderToString(s.expr, {
        displayMode: s.displayMode,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      console.error(
        `KaTeX error in ${contextLabel} (${s.displayMode ? 'display' : 'inline'}): ${s.expr}\n  -> ${err.message}`
      );
      errors += 1;
    }
  }
}

const topicsData = await loadBundle('src/data/topics/index.ts');
const toolkitData = await loadBundle('src/data/toolkit.ts');
const roadmapData = await loadBundle('src/data/roadmap.ts');
const sourcesData = await loadBundle('src/data/sources.ts');
const ladderData = await loadBundle('src/data/practiceLadder.ts');

// Verify topics & problems
const modules = topicsData.TOPIC_MODULES || [];
if (modules.length !== 5) {
  console.error(`Expected 5 topic modules, got ${modules.length}`);
  errors += 1;
}

let totalProblems = 0;
for (const mod of modules) {
  if (!mod.problems || mod.problems.length !== 6) {
    console.error(`Expected 6 problems in ${mod.id}, got ${mod.problems?.length}`);
    errors += 1;
  }
  for (const thm of mod.theorems || []) {
    checkString(thm.formula, `${mod.id} theorem "${thm.title}" formula`, true);
    checkString(thm.note, `${mod.id} theorem "${thm.title}" note`);
  }
  for (const trap of mod.traps || []) {
    checkString(trap.misconception, `${mod.id} trap "${trap.title}" misconception`);
    checkString(trap.counterexample, `${mod.id} trap "${trap.title}" counterexample`);
  }
  for (const prob of mod.problems || []) {
    totalProblems += 1;
    if (!prob.hint?.trim() || !prob.solution?.trim() || !prob.takeaway?.trim()) {
      console.error(`Missing hint/solution/takeaway in ${prob.id}`);
      errors += 1;
    }
    checkString(prob.statement, `${prob.id} statement`);
    checkString(prob.hint, `${prob.id} hint`);
    checkString(prob.solution, `${prob.id} solution`);
    checkString(prob.takeaway, `${prob.id} takeaway`);
  }
}

for (const trick of toolkitData.SIGNATURE_TRICKS || []) {
  checkString(trick.signal, `toolkit ${trick.id} signal`);
  checkString(trick.technique, `toolkit ${trick.id} technique`);
  checkString(trick.formula, `toolkit ${trick.id} formula`, true);
  checkString(trick.exampleNote, `toolkit ${trick.id} exampleNote`);
}

for (const ce of toolkitData.COUNTEREXAMPLES_LIST || []) {
  checkString(ce.falseClaim, `toolkit ${ce.id} falseClaim`);
  checkString(ce.counterexample, `toolkit ${ce.id} counterexample`);
  checkString(ce.whyItFails, `toolkit ${ce.id} whyItFails`);
}

for (const rule of roadmapData.LEARN_FASTER_PLAYBOOK || []) {
  for (const step of rule.steps || []) {
    checkString(step, `roadmap ${rule.id} step`);
  }
}

for (const src of sourcesData.SOURCES_LIST || []) {
  if (src.url && !src.url.startsWith('https://')) {
    console.error(`Invalid source URL in ${src.id}: ${src.url}`);
    errors += 1;
  }
}

for (const item of ladderData.EXTERNAL_LADDER || []) {
  if (!item.url.startsWith('https://')) {
    console.error(`Invalid ladder URL in ${item.id}: ${item.url}`);
    errors += 1;
  }
}

// Keep vm referenced only if needed; check unused import cleanly
void vm;

console.log(
  `Verified ${modules.length} ONMIPA modules, ${totalProblems} worked problems, and ${totalExprs} KaTeX expressions with ${errors} errors.`
);

if (errors > 0) {
  process.exit(1);
}
