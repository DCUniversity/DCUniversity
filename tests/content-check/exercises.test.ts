// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { SubjectIndex } from '../../src/types/content';

// The exercise documents of every real deck (content/<subject>/<level>/<group>/exercises/<deck>.md).
// Format: docs/specs/content/course-design.md, "Exercise documents".
const root = fileURLToPath(new URL('../../content', import.meta.url));

interface Section {
  title: string;
  body: string;
}

// The sections that start with a heading of the given level ("# " or "## " ...), outside code fences.
function sectionsOf(text: string, level: number): Section[] {
  const marker = `${'#'.repeat(level)} `;
  const sections: Section[] = [];
  let inFence = false;
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('```')) inFence = !inFence;
    if (!inFence && line.startsWith(marker)) {
      sections.push({ title: line.slice(marker.length).trim(), body: '' });
    } else if (sections.length > 0) {
      sections[sections.length - 1].body += `${line}\n`;
    }
  }
  return sections;
}

// A project is the mini-project of a deck, a part of the guided project, or a final project.
const PROJECT_PREFIXES = ['Mini-projeto:', 'Projeto guiado:', 'Projeto final:'];
const isMiniProject = (section: Section) =>
  PROJECT_PREFIXES.some((prefix) => section.title.startsWith(prefix));

const subjects = (readJson('index.json') as { subjects: string[] }).subjects;

function readJson(relative: string): unknown {
  return JSON.parse(readFileSync(`${root}/${relative}`, 'utf8'));
}

interface DeckFile {
  path: string;
  name: string;
  folder: string;
}

// Every deck listed in the indexes, with the path of its exercise document.
const decks: DeckFile[] = subjects.flatMap((subject) => {
  const index = readJson(`${subject}/index.json`) as SubjectIndex;
  return index.levels.flatMap((level) =>
    level.groups.flatMap((group) =>
      group.decks.map((deck) => ({
        name: `${subject}/${level.folder}/${group.folder}/${deck.file}`,
        folder: `${root}/${subject}/${level.folder}/${group.folder}`,
        path: `${root}/${subject}/${level.folder}/${group.folder}/exercises/${deck.file}.md`,
      })),
    ),
  );
});

describe('the exercise documents', () => {
  it('give every deck an exercise document', () => {
    for (const deck of decks) {
      expect(existsSync(deck.path), `${deck.name} has no exercise document`).toBe(true);
    }
  });

  it('have no exercise document without a deck', () => {
    const listed = new Set(decks.map((deck) => deck.path));
    const folders = [...new Set(decks.map((deck) => deck.folder))];
    for (const folder of folders) {
      const dir = `${folder}/exercises`;
      if (!existsSync(dir)) continue;
      for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
        expect(listed.has(`${dir}/${file}`), `${dir}/${file} has no deck`).toBe(true);
      }
    }
  });

  it('have at least 3 exercises that are not the mini-project', () => {
    for (const deck of decks.filter((d) => existsSync(d.path))) {
      const problems = sectionsOf(readFileSync(deck.path, 'utf8'), 1);
      const exercises = problems.filter((problem) => !isMiniProject(problem));
      expect(exercises.length, `${deck.name} has fewer than 3 exercises`).toBeGreaterThanOrEqual(3);
    }
  });

  it('give every problem the sections Entrada, Saída and Exemplos, with at least one example', () => {
    for (const deck of decks.filter((d) => existsSync(d.path))) {
      for (const problem of sectionsOf(readFileSync(deck.path, 'utf8'), 1)) {
        const parts = sectionsOf(`# ${problem.title}\n${problem.body}`, 2).map((part) => part.title);
        const where = `${deck.name}, "${problem.title}"`;
        expect(parts, `${where} needs Entrada, Saída and Exemplos`).toEqual(
          expect.arrayContaining(['Entrada', 'Saída', 'Exemplos']),
        );
        const examples = problem.body.split(/\r?\n/).filter((line) => /^### Exemplo \d+$/.test(line));
        expect(examples.length, `${where} has no example`).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('give every project (mini-project, guided project or final project) the sections Requisitos and Antes de enviar', () => {
    for (const deck of decks.filter((d) => existsSync(d.path))) {
      for (const problem of sectionsOf(readFileSync(deck.path, 'utf8'), 1).filter(isMiniProject)) {
        const parts = sectionsOf(`# ${problem.title}\n${problem.body}`, 2).map((part) => part.title);
        expect(parts, `${deck.name}, "${problem.title}"`).toEqual(
          expect.arrayContaining(['Requisitos', 'Antes de enviar']),
        );
      }
    }
  });

  it('keep every example input and output free of an empty example name', () => {
    for (const deck of decks.filter((d) => existsSync(d.path))) {
      const text = readFileSync(deck.path, 'utf8');
      expect(text, deck.name).not.toMatch(/^### Exemplo\s*$/m);
    }
  });
});
