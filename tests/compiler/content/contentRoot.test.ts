// @vitest-environment node
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contentRootFor } from '../../../src/compiler/content/contentRoot';

const project = resolve('/projeto');

describe('contentRootFor', () => {
  it('is the content folder of the project when nothing is set', () => {
    expect(contentRootFor(undefined, project)).toBe(resolve(project, 'content'));
  });

  it('is the content folder of the project when the setting is empty or blank', () => {
    expect(contentRootFor('', project)).toBe(resolve(project, 'content'));
    expect(contentRootFor('   ', project)).toBe(resolve(project, 'content'));
  });

  it('reads the setting as a folder relative to the project', () => {
    expect(contentRootFor('tests/e2e/content', project)).toBe(resolve(project, 'tests/e2e/content'));
  });

  it('keeps an absolute folder as it is', () => {
    const absolute = resolve('/outra/pasta');

    expect(contentRootFor(absolute, project)).toBe(absolute);
  });
});
