import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formatDate, ordinalDay } from './site.ts';

describe('formatDate', () => {
  it('uses US month, ordinal day, and year', () => {
    assert.equal(formatDate('2026-11-30'), 'November 30th, 2026');
    assert.equal(formatDate('2026-11-11'), 'November 11th, 2026');
    assert.equal(formatDate('2026-11-01'), 'November 1st, 2026');
    assert.equal(formatDate('2026-11-02'), 'November 2nd, 2026');
    assert.equal(formatDate('2026-11-03'), 'November 3rd, 2026');
    assert.equal(formatDate('2024-07-01'), 'July 1st, 2024');
  });
});

describe('ordinalDay', () => {
  it('handles teens as th', () => {
    assert.equal(ordinalDay(11), '11th');
    assert.equal(ordinalDay(12), '12th');
    assert.equal(ordinalDay(13), '13th');
    assert.equal(ordinalDay(21), '21st');
  });
});
