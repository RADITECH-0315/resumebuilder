const STOP = new Set([
  // Core function words
  "a","an","the","and","or","to","of","in","on","for","with","by","as","at","is","are","be","from","this","that","it",
  "you","your","we","our","they","their","i","me","my","us","them","their",
  // JD boilerplate
  "experience","responsibilities","requirements","skills","preferred","must","will","ability",
  "etc","using","use","about","have","has","had","highly","plus","nice","bonus","minimum","years",
  "work","working","knowledge","proficiency","including","such","per","within","across","ensure",
  "support","drive","deliver","build","develop","design","team","teams","environment",
]);

/** Common tech synonyms → canonical form. Extend as you like. */
const SYNONYMS = {
  "js": "javascript",
  "javascript": "javascript",
  "reactjs": "react",
  "react.js": "react",
  "react": "react",
  "node": "node.js",
  "nodejs": "node.js",
  "node.js": "node.js",
  "ts": "typescript",
  "typescript": "typescript",
  "py": "python",
  "python": "python",
  "aws": "aws",
  "amazon web services": "aws",
  "gcp": "google cloud",
  "google cloud platform": "google cloud",
  "k8s": "kubernetes",
  "kubernetes": "kubernetes",
  "postgres": "postgresql",
  "postgresql": "postgresql",
  "mongo": "mongodb",
  "mongodb": "mongodb",
  "ci/cd": "ci cd",
  "ci": "ci",
  "cd": "cd",
};

/** ---------- helpers ---------- */

export function normalizeText(s = "") {
  // lower, strip diacritics, collapse whitespace
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove diacritics
    .replace(/[^\w+.#\s-]/g, " ") // keep a-z0-9, + . # and hyphens
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(s = "") {
  const t = normalizeText(s);
  return t.split(" ").filter(Boolean);
}

export function ngrams(tokens, n) {
  const out = [];
  for (let i = 0; i <= tokens.length - n; i++) {
    const window = tokens.slice(i, i + n);
    // skip if all are stop or any are empty
    if (window.every(w => STOP.has(w))) continue;
    out.push(window.join(" "));
  }
  return out;
}

export function makeRegexSafe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function canonical(w = "") {
  return SYNONYMS[w] || w;
}

function weightOf(term) {
  // phrases weigh higher than single words
  const spaces = (term.match(/\s/g) || []).length;
  return spaces >= 2 ? 3 : spaces === 1 ? 2 : 1;
}

/** ---------- main API ---------- */

/**
 * Extract unique keywords (unigrams + bigrams + trigrams) from a JD.
 * - Filters stopwords
 * - Canonicalizes synonyms
 * - Ranks by frequency, then phrase-length, then alphabetically
 */
export function extractKeywords(text = "") {
  const tokens = tokenize(text)
    .map(canonical)
    .filter(w => w && !STOP.has(w) && w.length > 2);

  const uni = tokens;
  const bi = ngrams(tokens, 2).filter(p => !p.split(" ").every(w => STOP.has(w)));
  const tri = ngrams(tokens, 3).filter(p => !p.split(" ").every(w => STOP.has(w)));

  const counts = new Map();
  const bump = (k) => counts.set(k, (counts.get(k) || 0) + 1);

  [...uni, ...bi, ...tri].forEach(bump);

  // Build unique list, prefer higher frequency & longer phrases
  const uniq = Array.from(counts.entries())
    .filter(([k]) => k.trim().length > 2) // keep meaningful
    .sort((a, b) => {
      // sort by: weight (phrase > word), then count desc, then length desc, then alpha
      const [ka, va] = a, [kb, vb] = b;
      const wa = weightOf(ka), wb = weightOf(kb);
      if (wa !== wb) return wb - wa;
      if (va !== vb) return vb - va;
      if (ka.length !== kb.length) return kb.length - ka.length;
      return ka.localeCompare(kb);
    })
    .map(([k]) => k);

  return uniq;
}

/**
 * Score extracted keywords against resume text.
 * - Accepts keywords array (strings)
 * - Returns { score, matched, missing, coverage, details }
 *   - score: 0..100 weighted by phrase vs word
 *   - matched/missing: arrays (canonicalized)
 *   - coverage: { total, found, weightedTotal, weightedFound }
 *   - details: [{ term, canonical, occurrences, weight, found }]
 */
export function scoreKeywords(keywords, resumeText) {
  const resume = normalizeText(resumeText || "");

  // Prepare set of canonicalized keywords (also keep original for details)
  const items = (keywords || [])
    .map(k => normalizeText(k))
    .filter(Boolean)
    .map(k => ({ term: k, canonical: canonical(k), weight: weightOf(k) }));

  // de-duplicate by canonical + original phrase
  const keyed = new Map();
  for (const it of items) {
    const key = `${it.canonical}__${it.term}`;
    if (!keyed.has(key)) keyed.set(key, it);
  }
  const uniq = Array.from(keyed.values());
  if (uniq.length === 0) {
    return { score: 100, matched: [], missing: [], coverage: { total: 0, found: 0, weightedTotal: 0, weightedFound: 0 }, details: [] };
  }

  let found = 0, weightedFound = 0;
  let total = uniq.length, weightedTotal = 0;

  const details = uniq.map(({ term, canonical: can, weight }) => {
    weightedTotal += weight;
    const re = new RegExp(`\\b${makeRegexSafe(term)}\\b`, "i");
    const ok = re.test(resume);
    const occurrences = ok ? (resume.match(new RegExp(`\\b${makeRegexSafe(term)}\\b`, "gi")) || []).length : 0;
    if (ok) { found += 1; weightedFound += weight; }
    return { term, canonical: can, occurrences, weight, found: ok };
  });

  const matched = details.filter(d => d.found).map(d => d.term);
  const missing = details.filter(d => !d.found).map(d => d.term);

  const score = Math.round((weightedFound / Math.max(1, weightedTotal)) * 100);

  return {
    score,
    matched,
    missing,
    coverage: { total, found, weightedTotal, weightedFound },
    details,
  };
}

/** Convenience: expand a JD into a ready-to-score keyword list. */
export function keywordsFromJD(jd = "") {
  return extractKeywords(jd);
}