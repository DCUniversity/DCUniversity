import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

// An image file found for a name: where it is on disk, and a readable name for error messages.
export interface ImageMatch {
  path: string;
  label: string;
}

// Looks up an image by its file name: first in the images folder of the group, then in the images
// folder of the subject. Returns every place where a file with that name exists (none, one or two).
// groupPath is the group folder, relative to contentRoot (e.g. python/basic/variables).
export type ImageFinder = (name: string) => ImageMatch[];

// A finder that never finds anything (for reading a deck without its folders).
export const noImages: ImageFinder = () => [];

// Makes the finder of one group.
export function imageFinder(contentRoot: string, groupPath: string): ImageFinder {
  const subject = groupPath.split('/')[0];
  const folders = [`${groupPath}/images`, `${subject}/images`];

  return (name) => {
    // A name with a folder in it could leave the images folder, so it never matches.
    if (/[\\/]/.test(name)) return [];
    return folders
      .map((folder) => `${folder}/${name}`)
      .filter((label) => isFile(join(contentRoot, label)))
      .map((label) => ({ path: join(contentRoot, label), label }));
  };
}

function isFile(path: string): boolean {
  return existsSync(path) && statSync(path).isFile();
}
