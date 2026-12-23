import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n] ?? m);

const toText = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** Arama dizinini derlenmiş sayfaların tam metninden üretir (`astro dev` sırasında dizin yoktur). */
export default function searchIndex() {
  return {
    name: 'search-index',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const pages = [];
        for (const entry of await readdir(root, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue;
          const html = await readFile(join(root, entry.name, 'index.html'), 'utf8').catch(() => null);
          const main = html?.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
          const title = main?.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
          if (!main || !title) continue;
          const body = main
            .slice(main.indexOf('</h1>') + 5)
            .replace(/<(script|style|svg|button)\b[\s\S]*?<\/\1>/g, ' ')
            .replace(/<div class="prev-next">[\s\S]*$/, ' ');
          pages.push({ title: toText(title), url: `/${entry.name}/`, content: toText(body) });
        }
        await writeFile(join(root, 'search-index.json'), JSON.stringify(pages));
        logger.info(`${pages.length} sayfa arama dizinine eklendi`);
      },
    },
  };
}
