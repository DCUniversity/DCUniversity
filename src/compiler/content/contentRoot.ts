import { resolve } from 'node:path';

// The folder the site reads its content from: `content` in the project, unless the CONTENT_DIR
// setting names another folder (relative to the project, or absolute). The browser tests use it to
// run against their own small content (tests/e2e/content) instead of the real lessons.
export function contentRootFor(setting: string | undefined, projectRoot: string): string {
  const folder = setting?.trim();
  return resolve(projectRoot, folder ? folder : 'content');
}
