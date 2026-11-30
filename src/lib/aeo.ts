const SENTENCE_END = /(?<=[.!?])\s+(?=[A-Z*"'])/;

const TOC_SKIP_SLUGS = new Set([
  'quick-answer',
  'key-takeaways',
  'solution-cta',
  'related-comparisons',
  'related-guides',
  'related-reading',
  'sources',
]);

export function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function trimToSentenceTeaser(text: string, maxSentences = 3): string {
  const plain = stripMarkdown(text);
  if (!plain) return '';

  const sentences = plain.split(SENTENCE_END).filter(Boolean);
  if (sentences.length <= maxSentences) {
    return plain;
  }

  return sentences.slice(0, maxSentences).join(' ').trim();
}

/** One-sentence hook under the H1 — not a second verdict box. */
export function oneSentenceHook(text: string): string {
  return trimToSentenceTeaser(text, 1);
}

/**
 * 3–5 facts for the quick-answer box that are not already in the sentences.
 * Returns an empty list when every fact repeats the body (no empty leftover box).
 */
export function pickQuickAnswerFacts(body: string, facts: string[], max = 5): string[] {
  const bodyPlain = stripMarkdown(body).toLowerCase();
  const unique = facts.filter((fact) => {
    const plain = stripMarkdown(fact);
    if (!plain) return false;
    const needle = plain.slice(0, Math.min(48, plain.length)).toLowerCase();
    return !bodyPlain.includes(needle);
  });

  return unique.slice(0, Math.min(Math.max(unique.length, 0), max));
}

export function isArticleTocSlug(slug: string): boolean {
  if (TOC_SKIP_SLUGS.has(slug)) return false;
  if (slug.startsWith('related-')) return false;
  if (slug.startsWith('sources')) return false;
  return true;
}

/** Single-line TOC label: drop the qualifier after an em dash. */
export function articleTocLabel(text: string): string {
  return text.split(/\s+[—–]\s+/)[0]?.trim() || text;
}

export function summarizeFaqAnswerForSchema(
  answer: string,
  pageUrl: string,
  sectionLabel = 'full answer',
): string {
  const teaser = trimToSentenceTeaser(answer, 1);
  return `${teaser} See the ${sectionLabel} on AnalyticsVS: ${pageUrl}`;
}
