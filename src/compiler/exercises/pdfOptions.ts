import { resolve } from 'node:path';
import { contentRootFor } from '../content/contentRoot.ts';

// What `npm run pdf` needs: where the content is, where the PDFs go and the footer text.
// argv are the options after the command (--out <folder>, default src/app/public, the folder
// whose files go to the site and are committed); env is process.env; config is src/config.json.
export function pdfOptions(
  argv: string[],
  env: { CONTENT_DIR?: string },
  projectRoot: string,
  config: { footer: string },
): { contentRoot: string; outDir: string; footer: string } {
  let out = 'src/app/public';
  for (let index = 0; index < argv.length; index++) {
    if (argv[index] !== '--out') throw new Error(`Unknown option "${argv[index]}". The only option is --out <folder>.`);
    const folder = argv[index + 1];
    if (folder === undefined) throw new Error('--out needs a folder after it.');
    out = folder;
    index++;
  }
  return {
    contentRoot: contentRootFor(env.CONTENT_DIR, projectRoot),
    outDir: resolve(projectRoot, out),
    footer: config.footer,
  };
}
