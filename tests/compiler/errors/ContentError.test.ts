// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ContentError } from '../../../src/compiler/errors/ContentError';

describe('ContentError', () => {
  it('keeps the file and the reason', () => {
    const error = new ContentError('python/index.json', 'Something is wrong.');

    expect([error.file, error.reason]).toEqual(['python/index.json', 'Something is wrong.']);
  });

  it('writes the message as "file: reason"', () => {
    const error = new ContentError('python/index.json', 'Something is wrong.');

    expect(error.message).toBe('python/index.json: Something is wrong.');
  });

  it('is an Error named ContentError', () => {
    const error = new ContentError('a.json', 'Reason.');

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('ContentError');
  });
});
