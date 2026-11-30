import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildMeasuredTakeaway,
  collectEvidenceToolIds,
  isBestOfOrAlternativesPage,
  measuredCiteNote,
} from './measuredCopy.ts';

describe('isBestOfOrAlternativesPage', () => {
  it('matches alternatives and best-of slugs', () => {
    assert.equal(isBestOfOrAlternativesPage('hotjar-alternatives'), true);
    assert.equal(isBestOfOrAlternativesPage('ga4-alternatives-gdpr'), true);
    assert.equal(isBestOfOrAlternativesPage('best-analytics-for-a-blog'), true);
    assert.equal(isBestOfOrAlternativesPage('best-privacy-first-analytics-tools'), true);
    assert.equal(isBestOfOrAlternativesPage('google-analytics-cost'), false);
  });
});

describe('collectEvidenceToolIds', () => {
  it('dedupes related, shortlist, and hero ids', () => {
    assert.deepEqual(
      collectEvidenceToolIds({
        relatedTools: ['fathom', 'hotjar'],
        toolShortlist: [{ toolId: 'fathom' }, { toolId: 'plausible' }],
        heroCtaToolId: 'hotjar',
      }),
      ['fathom', 'hotjar', 'plausible'],
    );
  });
});

describe('buildMeasuredTakeaway', () => {
  it('states a single recorded transfer and overhead', () => {
    const text = buildMeasuredTakeaway([
      { label: 'Fathom', toolId: 'fathom', transferBytes: 2757, overheadMs: 251 },
    ]);
    assert.match(text, /Fathom transferred 2\.7 KiB/);
    assert.match(text, /\+251 ms page-load overhead/);
    assert.doesNotMatch(text, /about|around|roughly|estimat/i);
  });

  it('compares a light tag to GA4 with recorded bytes only', () => {
    const text = buildMeasuredTakeaway([
      { label: 'Plausible', toolId: 'plausible', transferBytes: 3274, overheadMs: 250 },
      {
        label: 'Google Analytics 4',
        toolId: 'google-analytics-4',
        transferBytes: 174602,
        overheadMs: 1159,
      },
    ]);
    assert.match(text, /Plausible transferred 3\.2 KiB/);
    assert.match(text, /Google Analytics 4 transferred 170\.5 KiB/);
    assert.match(text, /Core Web Vitals/);
  });

  it('uses about a third only when the recorded ratio is near 3', () => {
    const text = buildMeasuredTakeaway([
      { label: 'Light', toolId: 'a', transferBytes: 3000, overheadMs: 200 },
      { label: 'Heavy', toolId: 'b', transferBytes: 9000, overheadMs: 400 },
    ]);
    assert.match(text, /about a third the size/);
    assert.match(text, /2\.9 KiB vs 8\.8 KiB/);
  });

  it('does not invent a size when two DataFast installs are close', () => {
    const text = buildMeasuredTakeaway([
      { label: 'DataFast (cookieless)', toolId: 'datafast', transferBytes: 5800, overheadMs: 231 },
      { label: 'DataFast (default)', toolId: 'datafast', transferBytes: 6500, overheadMs: 261 },
    ]);
    assert.match(text, /not the reason to pick a mode/);
    assert.doesNotMatch(text, /Core Web Vitals/);
  });
});

describe('measuredCiteNote', () => {
  it('uses US ordinal dates and links the benchmarks hub', () => {
    assert.equal(
      measuredCiteNote('2026-10-12'),
      "Based on [our own benchmark](/benchmarks/) as of October 12th, 2026.",
    );
  });
});
