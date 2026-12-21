import { join } from 'node:path';
import { normalizePath, type Plugin } from 'vite';
import { devPdfMiddleware } from '../exercises/devPdfMiddleware.ts';
import { contentModule } from './contentModule.ts';
import { initHighlighter } from '../deck/highlightCode.ts';
import { loadContent } from './loadContent.ts';

const VIRTUAL_ID = 'virtual:content';
// The \0 prefix is Vite's convention: it tells other plugins to leave this module alone.
const INTERNAL_ID = '\0virtual:content';

// Gives the site the whole content tree as `import content from 'virtual:content'`.
// A broken deck throws its DeckError here, so the build fails with file, line, column and reason.
// On the dev server the error of a deck is kept instead (the deck shows an error screen and the
// others keep working). keepDeckErrors forces one way; by default the dev server keeps them.
export function contentPlugin(
  contentRoot: string,
  options: { keepDeckErrors?: boolean } = {},
): Plugin {
  let keepDeckErrors = options.keepDeckErrors ?? false;
  return {
    name: 'dcu-content',

    configResolved(config) {
      keepDeckErrors = options.keepDeckErrors ?? config.command === 'serve';
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) return INTERNAL_ID;
    },

    async load(id) {
      if (id !== INTERNAL_ID) return;
      await initHighlighter(); // the code in the decks is colored while they are read
      return contentModule(loadContent(contentRoot, keepDeckErrors));
    },

    // Dev server: when a file in content/ changes, rebuild the content and reload the page.
    configureServer(server) {
      // The exercise PDFs of `npm run pdf` (committed in the public folder), or a 404; never the
      // page in their place.
      server.middlewares.use(devPdfMiddleware(join(server.config.root, 'src/app/public')));
      server.watcher.add(contentRoot);
      // Windows paths use \ here and / in the watcher: compare them in one form.
      const root = normalizePath(contentRoot);
      const reload = (file: string) => {
        if (!normalizePath(file).startsWith(root)) return;
        const module = server.moduleGraph.getModuleById(INTERNAL_ID);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reload);
      server.watcher.on('change', reload);
      server.watcher.on('unlink', reload);
    },
  };
}
