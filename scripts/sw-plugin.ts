import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import type { Logger, Plugin } from 'vite';

const SKIP = /(^|\/)\.|\.map$|^sw\.js$/;

function filesIn(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => relative(dir, join(d.parentPath, d.name)).split(sep).join('/'))
    .filter((f) => !SKIP.test(f))
    .sort();
}

/**
 * Writes dist/sw.js after the build: the template in scripts/sw.js with the
 * list of all built files to precache and a version derived from their
 * contents, so any change to the app installs a new service worker.
 */
export function serviceWorker(): Plugin {
  let root = '';
  let outDir = '';
  let logger: Logger | undefined;
  return {
    name: 'dronozkousky:service-worker',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
      logger = config.logger;
    },
    closeBundle() {
      const files = filesIn(outDir);
      if (!files.includes('index.html')) return;
      const template = readFileSync(join(root, 'scripts/sw.js'), 'utf8');
      const hash = createHash('sha256').update(template);
      for (const f of files)
        hash.update(f).update(readFileSync(join(outDir, f)));
      const version = hash.digest('hex').slice(0, 12);
      const source = template
        .replace('__VERSION__', JSON.stringify(version))
        .replace('__ASSETS__', JSON.stringify(files.map((f) => `./${f}`)));
      writeFileSync(join(outDir, 'sw.js'), source);
      logger?.info(`sw.js: ${files.length} files precached (v${version})`);
    },
  };
}
