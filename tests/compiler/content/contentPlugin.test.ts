// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { contentPlugin } from '../../../src/compiler/content/contentPlugin';
import { DeckError } from '../../../src/compiler/errors/DeckError';
import { testDeckPath as root } from '../../helpers/testDecks';

// Vite calls these two hooks; here they are called directly.
function hooks(contentRoot: string) {
  return contentPlugin(contentRoot) as unknown as {
    resolveId: (id: string) => string | undefined;
    load: (id: string) => Promise<string | undefined>;
  };
}

describe('contentPlugin', () => {
  it('resolves virtual:content to an internal id and ignores other ids', () => {
    const { resolveId } = hooks(root('content-tree'));

    expect(resolveId('virtual:content')).toBe('\0virtual:content');
    expect(resolveId('./other.ts')).toBeUndefined();
  });

  it('loads the whole content tree as the default export', async () => {
    const { load } = hooks(root('content-tree'));

    const source = (await load('\0virtual:content'))!;
    expect(source.startsWith('export default ')).toBe(true);
    const content = JSON.parse(source.slice('export default '.length).replace(/;\s*$/, ''));
    expect(content.subjects.map((subject: { title: string }) => subject.title)).toEqual([
      'Python',
      'Matemática',
    ]);
  });

  it('ignores ids that are not the content module', async () => {
    const { load } = hooks(root('content-tree'));

    expect(await load('./other.ts')).toBeUndefined();
  });

  it('fails the build with the deck error when a deck is broken', async () => {
    const { load } = hooks(root('content-tree-broken-deck'));

    await expect(load('\0virtual:content')).rejects.toThrow(DeckError);
    await expect(load('\0virtual:content')).rejects.toThrow(/broken\.md:3:1: Headings of level 2/);
  });

  it('keeps the deck error in the content, and the other decks, when told to (dev server)', async () => {
    const plugin = contentPlugin(root('content-tree-mixed'), { keepDeckErrors: true });
    const { load } = plugin as unknown as { load: (id: string) => Promise<string> };

    const source = await load('\0virtual:content');
    const content = JSON.parse(source.slice('export default '.length).replace(/;\s*$/, ''));

    const decks = content.subjects[0].levels[0].groups[0].decks;
    expect(decks.map((deck: { error?: unknown }) => deck.error === undefined)).toEqual([
      true,
      false,
      false,
    ]);
    expect(decks[1].error.line).toBe(3);
  });

  it('keeps errors on the dev server and throws on a build, when not told', async () => {
    const plugin = contentPlugin(root('content-tree-mixed')) as unknown as {
      configResolved: (config: { command: 'serve' | 'build' }) => void;
      load: (id: string) => Promise<string>;
    };

    plugin.configResolved({ command: 'build' });
    await expect(plugin.load('\0virtual:content')).rejects.toThrow(/broken\.md:3:1/);

    plugin.configResolved({ command: 'serve' });
    await expect(plugin.load('\0virtual:content')).resolves.toContain('"error"');
  });

  it('lets an explicit setting win over the command', async () => {
    const plugin = contentPlugin(root('content-tree-mixed'), { keepDeckErrors: false }) as unknown as {
      configResolved: (config: { command: 'serve' | 'build' }) => void;
      load: (id: string) => Promise<string>;
    };

    plugin.configResolved({ command: 'serve' });

    await expect(plugin.load('\0virtual:content')).rejects.toThrow(/broken\.md/);
  });

  it('starts the highlighter, so a deck with code is colored', async () => {
    const { load } = hooks(root('content-tree-with-code'));

    const source = (await load('\0virtual:content'))!;

    expect(source).toContain('"light":"#d73a49"');
  });
});
