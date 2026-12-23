import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { paperSchema, readingPathSchema } from '../../src/lib/content-schema.ts';
import { validPaper, validReadingPath } from '../fixtures/valid-paper.ts';

describe('paperSchema', () => {
  it('accepts a complete bilingual paper', () => {
    assert.equal(paperSchema.safeParse(validPaper).success, true);
  });

  it('requires three complete points per language and a primary source for reviewed methods', () => {
    for (const overrides of [
      { methodEn: 'One.\n\nTwo.' },
      { methodZh: '一。\n\n  \n\n三。' },
      { methodSource: undefined },
      { methodSource: 'not a URL' },
    ]) {
      assert.equal(paperSchema.safeParse({ ...validPaper, ...overrides }).success, false);
    }
  });

  it('rejects a full-text claim without all required checked sections', () => {
    const result = paperSchema.safeParse({
      ...validPaper,
      checkedSections: ['introduction'],
    });
    assert.equal(result.success, false);
  });

  it('rejects a checked paper with a missing Chinese summary', () => {
    const result = paperSchema.safeParse({ ...validPaper, summaryZh: '' });
    assert.equal(result.success, false);
  });
});

describe('readingPathSchema', () => {
  it('requires bilingual labels and at least one paper', () => {
    assert.equal(readingPathSchema.safeParse(validReadingPath).success, true);
    assert.equal(
      readingPathSchema.safeParse({ ...validReadingPath, paperIds: [] }).success,
      false,
    );
  });
});
