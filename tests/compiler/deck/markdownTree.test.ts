// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { markdownTree } from '../../../src/compiler/deck/markdownTree';

describe('markdownTree', () => {
  it('reads standard Markdown: a heading and a paragraph', () => {
    const tree = markdownTree('# Título\n\nTexto');

    expect(tree.children.map((node) => node.type)).toEqual(['heading', 'paragraph']);
  });

  it('reads a table as a table node', () => {
    const tree = markdownTree('| A | B |\n|---|---|\n| 1 | 2 |');

    expect(tree.children.map((node) => node.type)).toEqual(['table']);
  });

  it('reads a marked block as a container directive with its name and settings', () => {
    const tree = markdownTree(':::callout{type="tip"}\nTexto.\n:::');

    const block = tree.children[0];
    expect(block.type).toBe('containerDirective');
    expect(block.type === 'containerDirective' && block.name).toBe('callout');
    expect(block.type === 'containerDirective' && block.attributes).toEqual({ type: 'tip' });
  });

  it('keeps the position of a node inside a marked block', () => {
    const tree = markdownTree(':::text\nOlá.\n:::');

    const block = tree.children[0];
    const inner = block.type === 'containerDirective' ? block.children[0] : undefined;
    expect(inner?.position?.start.line).toBe(2);
  });
});
