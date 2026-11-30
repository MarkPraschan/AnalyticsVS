import { formatDate } from './site.ts';

function formatKib(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function formatAddedMs(ms: number): string {
  if (ms >= 1000) return `+${(ms / 1000).toFixed(2)} s`;
  return `+${Math.round(ms)} ms`;
}

export type MeasuredTakeawayRow = {
  label: string;
  toolId: string;
  transferBytes: number | null;
  overheadMs: number | null;
};

/** Best-of guides and alternatives roundups should lead with recorded benches. */
export function isBestOfOrAlternativesPage(slug: string): boolean {
  return slug.includes('alternatives') || slug.startsWith('best-');
}

export function collectEvidenceToolIds(input: {
  relatedTools?: string[];
  toolShortlist?: Array<{ toolId: string }>;
  heroCtaToolId?: string;
}): string[] {
  const ids = [
    ...(input.relatedTools ?? []),
    ...(input.toolShortlist ?? []).map((item) => item.toolId),
    ...(input.heroCtaToolId ? [input.heroCtaToolId] : []),
  ];
  return [...new Set(ids)];
}

export function buildMeasuredTakeaway(rows: MeasuredTakeawayRow[]): string {
  const withTransfer = rows.filter(
    (row): row is typeof row & { transferBytes: number } => row.transferBytes != null,
  );
  if (withTransfer.length === 0) return '';

  if (withTransfer.length === 1) {
    const row = withTransfer[0]!;
    const overhead =
      row.overheadMs != null
        ? `, with ${formatAddedMs(row.overheadMs)} page-load overhead on Slow 4G`
        : '';
    return `${row.label} transferred ${formatKib(row.transferBytes)} in our empty-page fixture${overhead}. That is the cost of the default snippet, not a guess.`;
  }

  const sorted = [...withTransfer].sort((a, b) => a.transferBytes - b.transferBytes);
  const lightest = sorted[0]!;
  const heaviest = sorted[sorted.length - 1]!;

  if (lightest.transferBytes === heaviest.transferBytes) {
    return `${lightest.label} and ${heaviest.label} transferred ${formatKib(lightest.transferBytes)} in our test. Script size is not a reason to pick one over the other.`;
  }

  if (lightest.toolId === heaviest.toolId) {
    return `${lightest.label} transferred ${formatKib(lightest.transferBytes)} in our test versus ${formatKib(heaviest.transferBytes)} for ${heaviest.label}. Script size is not the reason to pick a mode.`;
  }

  const ratio = heaviest.transferBytes / lightest.transferBytes;
  const pair = `${lightest.label} transferred ${formatKib(lightest.transferBytes)} in our test; ${heaviest.label} transferred ${formatKib(heaviest.transferBytes)}`;

  if (ratio >= 8) {
    return `${pair}. The lighter tag is the better pick if you care about Core Web Vitals on a slow mobile connection.`;
  }
  if (ratio >= 2.5 && ratio <= 3.7) {
    return `${lightest.label}'s script is about a third the size of ${heaviest.label}'s (${formatKib(lightest.transferBytes)} vs ${formatKib(heaviest.transferBytes)}), which matters if you care about Core Web Vitals on mobile.`;
  }
  if (ratio >= 1.8) {
    return `${lightest.label}'s script is about half the transfer size of ${heaviest.label}'s in our test (${formatKib(lightest.transferBytes)} vs ${formatKib(heaviest.transferBytes)}), which matters if you care about Core Web Vitals on mobile.`;
  }
  return `${pair}. Both stay in the same weight class; pick on product, not script weight.`;
}

export function measuredCiteNote(latestTestDate: string): string {
  return `Based on [our own benchmark](/benchmarks/) as of ${formatDate(latestTestDate)}.`;
}

export function insertMeasuredToc<T extends { slug: string; depth: number; text: string }>(
  headings: T[],
  hasMeasured: boolean,
  beforeSlug: string | string[] = ['how-to-choose', 'who-should-pick', 'best-for'],
): T[] {
  if (!hasMeasured) return headings;
  const item = { depth: 2, slug: 'what-we-measured', text: 'What we measured' } as T;
  const slugs = Array.isArray(beforeSlug) ? beforeSlug : [beforeSlug];
  const idx = headings.findIndex((heading) => slugs.includes(heading.slug));
  if (idx === -1) return [item, ...headings];
  return [...headings.slice(0, idx), item, ...headings.slice(idx)];
}
