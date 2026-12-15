// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { DeckError } from '../../src/compiler/DeckError';
import { contentPlugin } from '../../src/compiler/contentPlugin';
import { testDeckPath as root } from '../helpers/testDecks';

// Vite calls these two hooks; here they are called directly.
function hooks(contentRoot: string) {
  return contentPlugin(contentRoot) as unknown as {
    resolveId: (id: string) => string | undefined;
    load: (id: string) => string | undefined;
  };
}

describe('contentPlugin', () => {
  it('resolves virtual:content to an internal id and ignores other ids', () => {
    const { resolveId } = hooks(root('content-tree'));

    expect(resolveId('virtual:content')).toBe('\0virtual:content');
    expect(resolveId('./other.ts')).toBeUndefined();
  });

  it('loads the whole content tree as the default export', () => {
    const { load } = hooks(root('content-tree'));

    const source = load('\0virtual:content')!;
    expect(source.startsWith('export default ')).toBe(true);
    const content = JSON.parse(source.slice('export default '.length).replace(/;\s*$/, ''));
    expect(content.subjects.map((subject: { title: string }) => subject.title)).toEqual([
      'Python',
      'Matemática',
    ]);
  });

  it('ignores ids that are not the content module', () => {
    const { load } = hooks(root('content-tree'));

    expect(load('./other.ts')).toBeUndefined();
  });

  it('fails the build with the deck error when a deck is broken', () => {
    const { load } = hooks(root('content-tree-broken-deck'));

    expect(() => load('\0virtual:content')).toThrow(DeckError);
    expect(() => load('\0virtual:content')).toThrow(/broken\.md:3:1: Headings of level 2/);
  });
});
