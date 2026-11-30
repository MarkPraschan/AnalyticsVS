import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';
import { isPublishedBenchmark, type BenchmarkEntry } from './benchmarks';
import {
  buildMeasuredTakeaway,
  measuredCiteNote,
  type MeasuredTakeawayRow,
} from './measuredCopy';

export type { MeasuredTakeawayRow };
export {
  buildMeasuredTakeaway,
  collectEvidenceToolIds,
  insertMeasuredToc,
  isBestOfOrAlternativesPage,
  measuredCiteNote,
} from './measuredCopy';

export type MeasuredRow = MeasuredTakeawayRow & {
  benchmark: BenchmarkEntry;
  tool: CollectionEntry<'tools'> | undefined;
  testDate: string;
};

export type MeasuredSectionModel = {
  rows: MeasuredRow[];
  takeaway: string;
  citeNote: string;
  latestTestDate: string;
};

export function measuredInstallLabel(
  benchmark: BenchmarkEntry,
  toolName: string | undefined,
): string {
  const name = toolName ?? benchmark.data.tool;
  if (benchmark.data.slug.includes('cookieless')) {
    return `${name} (cookieless)`;
  }
  return name;
}

export function buildMeasuredSection(
  toolIds: string[],
  benchmarks: BenchmarkEntry[],
  tools: CollectionEntry<'tools'>[],
): MeasuredSectionModel | null {
  const wanted = new Set(toolIds);
  if (wanted.size === 0) return null;

  const toolsById = new Map(tools.map((tool) => [tool.data.id, tool]));
  const rows: MeasuredRow[] = benchmarks
    .filter((benchmark) => isPublishedBenchmark(benchmark) && wanted.has(benchmark.data.tool))
    .map((benchmark) => {
      const tool = toolsById.get(benchmark.data.tool);
      return {
        benchmark,
        tool,
        label: measuredInstallLabel(benchmark, tool?.data.name),
        toolId: benchmark.data.tool,
        transferBytes: benchmark.data.metrics?.transferSizeBytes ?? null,
        overheadMs: benchmark.data.overhead?.pageLoadMs ?? null,
        testDate: benchmark.data.testDate,
      };
    })
    .sort(
      (a, b) =>
        (a.transferBytes ?? Number.POSITIVE_INFINITY) - (b.transferBytes ?? Number.POSITIVE_INFINITY),
    );

  if (rows.length === 0) return null;

  const latestTestDate = rows.reduce(
    (latest, row) => (row.testDate > latest ? row.testDate : latest),
    rows[0]!.testDate,
  );

  return {
    rows,
    takeaway: buildMeasuredTakeaway(rows),
    citeNote: measuredCiteNote(latestTestDate),
    latestTestDate,
  };
}

export async function loadMeasuredSection(
  toolIds: string[],
): Promise<MeasuredSectionModel | null> {
  const [benchmarks, tools] = await Promise.all([
    getCollection('benchmarks'),
    getCollection('tools'),
  ]);
  return buildMeasuredSection(toolIds, benchmarks, tools);
}
