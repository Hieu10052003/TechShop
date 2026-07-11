import type { Product } from "@/types";

/**
 * Smart search engine for products.
 *
 * Design goals:
 *  1. Respect word boundaries ("ip" matches "iPhone", "iPad" but NOT "laptop")
 *  2. Score by field importance: name > brand > category > description
 *  3. Exact match > prefix match > substring match
 *  4. Handle Vietnamese diacritics ("iphone" → "iPhone")
 *  5. Tolerate 1-character typos (Levenshtein distance)
 *  6. Optional synonym expansion ("mbp" → "macbook pro")
 */

export interface ScoredProduct {
  product: Product;
  score: number;
  highlights: string[];
}

const SYNONYMS: Record<string, string[]> = {
  iphone: ["ip", "apple phone", "ios"],
  ipad: ["apple tablet", "ios tablet"],
  macbook: ["mbp", "laptop apple", "mac"],
  airpods: ["tai nghe apple", "earbuds apple", "wireless earbuds"],
  samsung: ["galaxy", "ss"],
  galaxy: ["samsung"],
  laptop: ["may tinh xach tay"],
  "chuột": ["chuot", "mouse"],
  "tai nghe": ["headphone", "headset", "earphone"],
  "điện thoại": ["dien thoai", "phone", "smartphone", "dt"],
  "máy tính": ["may tinh", "computer", "pc"],
};

/* ─────────────────────────────────────────────────────
   Vietnamese normalization
───────────────────────────────────────────────────── */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip diacritics
    .replace(/[đĐ]/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* ─────────────────────────────────────────────────────
   Tokenization: split query into searchable tokens
   - Single chars are expanded via synonyms (e.g., "ip" → "iphone")
   - Single chars without synonym are dropped (no useless matches)
───────────────────────────────────────────────────── */
function expandSynonyms(token: string): string[] {
  const norm = normalize(token);
  const expanded = new Set<string>([norm]);
  for (const [key, aliases] of Object.entries(SYNONYMS)) {
    if (normalize(key) === norm || aliases.some((a) => normalize(a) === norm)) {
      expanded.add(normalize(key));
      aliases.forEach((a) => expanded.add(normalize(a)));
    }
  }
  // Add individual words from multi-word variants so we can match
  // "dien thoai" against either the full phrase OR each word.
  for (const v of Array.from(expanded)) {
    if (v.includes(" ")) {
      v.split(/\s+/).forEach((w) => expanded.add(w));
    }
  }
  return Array.from(expanded);
}

/* ─────────────────────────────────────────────────────
   Word boundary match
   Returns true if `needle` appears as a complete word/token in `haystack`
───────────────────────────────────────────────────── */
function wordMatch(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const hTokens = new Set(normalize(haystack).split(/\s+/));
  const n = normalize(needle);
  if (hTokens.has(n)) return true;
  // Prefix match: any token in haystack starts with needle
  for (const t of hTokens) {
    if (t.startsWith(n) && n.length >= 2) return true;
  }
  return false;
}

/* ─────────────────────────────────────────────────────
   Substring match (loose, lower priority)
───────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────
   Substring match (loose, lower priority)
   Returns true if `needle` appears anywhere in `haystack`
───────────────────────────────────────────────────── */
function substringMatch(haystack: string, needle: string): boolean {
  if (!needle) return false;
  return normalize(haystack).includes(normalize(needle));
}

/* ─────────────────────────────────────────────────────
   Levenshtein distance (for typo tolerance)
───────────────────────────────────────────────────── */
function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const m = a.length;
  const n = b.length;
  const prev = Array<number>(n + 1);
  const curr = Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        curr[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

/* ─────────────────────────────────────────────────────
   Per-field scoring
   - `strict`: only allow word-boundary / exact / prefix match
     (skip loose substring + typo tolerance). Used for description
     to avoid noise like "hieu" matching "hiệu" inside any word.
   - `loose`: same as non-strict, with normal scoring.
───────────────────────────────────────────────────── */
function scoreField(
  text: string | undefined,
  tokens: string[],
  expandedTokens: string[][],
  strict: boolean = false
): number {
  if (!text) return 0;
  const norm = normalize(text);
  let score = 0;
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const variants = expandedTokens[i];
    let bestForToken = 0;

    for (const variant of variants) {
      // Exact token match (highest) — full word equality
      if (norm.split(/\s+/).includes(variant)) {
        bestForToken = Math.max(bestForToken, 100);
      }
      // Word-boundary match — variant is a complete word or a prefix of one
      else if (wordMatch(norm, variant)) {
        bestForToken = Math.max(bestForToken, 80);
      }
      // Prefix match (variant >= 3 chars)
      else if (variant.length >= 3 && norm.split(/\s+/).some((t) => t.startsWith(variant))) {
        bestForToken = Math.max(bestForToken, 60);
      }
      // Substring (lowest) — only if NOT strict
      else if (!strict && substringMatch(norm, variant)) {
        // Lower weight if substring is in the MIDDLE of a word (likely noise)
        // vs. at the start of a word (more relevant).
        const idx = norm.indexOf(variant);
        const charBefore = idx > 0 ? norm[idx - 1] : " ";
        const startsWordBoundary = /\s/.test(charBefore);
        bestForToken = Math.max(
          bestForToken,
          startsWordBoundary ? 25 : 15
        );
      }
      // Typo tolerance — only if NOT strict and token >= 4 chars
      else if (!strict && variant.length >= 4) {
        const tokensInText = norm.split(/\s+/);
        for (const t of tokensInText) {
          if (t.length >= 4 && Math.abs(t.length - variant.length) <= 1) {
            const dist = levenshtein(t, variant);
            if (dist === 1) {
              bestForToken = Math.max(bestForToken, 25);
              break;
            }
          }
        }
      }
    }
    score += bestForToken;
  }
  return score;
}

/* ─────────────────────────────────────────────────────
   Highlights: mark matched parts in a string
───────────────────────────────────────────────────── */
function buildHighlights(
  product: Product,
  tokens: string[]
): string[] {
  const highlights: string[] = [];
  const allText = [
    product.name,
    product.brand.name,
    product.category.name,
  ];
  for (const text of allText) {
    for (const token of tokens) {
      const normText = normalize(text);
      const normToken = normalize(token);
      if (normText.split(/\s+/).includes(normToken)) {
        highlights.push(token);
      }
    }
  }
  return Array.from(new Set(highlights));
}

/* ─────────────────────────────────────────────────────
   Main search function
───────────────────────────────────────────────────── */
export function searchProducts(
  products: Product[],
  query: string,
  options: { limit?: number; minScore?: number } = {}
): ScoredProduct[] {
  const { limit, minScore = 60 } = options;

  const trimmed = query.trim();
  if (!trimmed) {
    return products.map((p) => ({ product: p, score: 0, highlights: [] }));
  }

  // Split query into tokens. Single-char tokens are expanded via synonyms.
  // Also split token-without-space (e.g. "iphone15" → "iphone" + "15").
  const rawTokens = trimmed.split(/\s+/).filter(Boolean);
  const tokens: string[] = [];
  const expandedTokens: string[][] = [];

  for (const raw of rawTokens) {
    // Split on camelCase/digit boundaries: "iphone15" → ["iphone", "15"]
    const splitRaw = raw
      .replace(/([a-z])([0-9])/gi, "$1 $2")
      .replace(/([0-9])([a-z])/gi, "$1 $2");

    for (const part of splitRaw.split(/\s+/).filter(Boolean)) {
      const expansions = expandSynonyms(part);
      tokens.push(normalize(part));
      expandedTokens.push(expansions);
    }
  }

  const scored: ScoredProduct[] = [];

  for (const product of products) {
    // IMPORTANT FIELDS (name/brand/category): full matching — exact, prefix, word-boundary, substring, typo
    // LOOSE FIELDS (shortDesc/description): strict matching — only exact/word-boundary/prefix
    //   Substring in loose fields would match noisy text (e.g., "hieu" in "hiệu năng"),
    //   and typo is too risky because descriptions have lots of words.
    const nameScore = scoreField(product.name, tokens, expandedTokens) * 4;
    const brandScore = scoreField(product.brand?.name, tokens, expandedTokens) * 3;
    const categoryScore = scoreField(product.category?.name, tokens, expandedTokens) * 2;
    const shortDescScore = scoreField(product.shortDescription, tokens, expandedTokens, true) * 1.5;
    const descScore = scoreField(product.description, tokens, expandedTokens, true) * 0.3;

    let total = nameScore + brandScore + categoryScore + shortDescScore + descScore;

    // Boost: stock availability (very small)
    if (total > 0 && product.stock > 0) total += 1;

    // Reject if NO field matched at all
    const anyMatch =
      nameScore > 0 ||
      brandScore > 0 ||
      categoryScore > 0 ||
      shortDescScore > 0 ||
      descScore > 0;
    if (!anyMatch) continue;

    if (total < minScore) continue;

    scored.push({
      product,
      score: total,
      highlights: buildHighlights(product, tokens),
    });
  }

  scored.sort((a, b) => b.score - a.score);

  return limit ? scored.slice(0, limit) : scored;
}

/* ─────────────────────────────────────────────────────
   Suggestion generator (for autocomplete)
───────────────────────────────────────────────────── */
export interface Suggestion {
  type: "product" | "brand" | "category";
  label: string;
  href: string;
  product?: Product;
}

export function buildSuggestions(
  products: Product[],
  query: string,
  limit = 6
): Suggestion[] {
  const scored = searchProducts(products, query, { limit: 20 });
  const suggestions: Suggestion[] = [];
  const seenLabels = new Set<string>();

  for (const { product } of scored) {
    if (suggestions.length >= limit) break;
    const key = `p:${product.id}`;
    if (seenLabels.has(key)) continue;
    seenLabels.add(key);
    suggestions.push({
      type: "product",
      label: product.name,
      href: `/products/${product.slug}`,
      product,
    });
  }

  // Add unique brand suggestions
  const brands = new Map<string, { name: string; slug: string }>();
  for (const { product } of scored) {
    if (!brands.has(product.brand.name) && suggestions.length < limit + 2) {
      brands.set(product.brand.name, product.brand);
    }
  }
  for (const { slug, name } of brands.values()) {
    if (suggestions.length >= limit + 2) break;
    const key = `b:${name}`;
    if (seenLabels.has(key)) continue;
    seenLabels.add(key);
    suggestions.push({
      type: "brand",
      label: name,
      href: `/brands/${slug}`,
    });
  }

  return suggestions.slice(0, limit);
}