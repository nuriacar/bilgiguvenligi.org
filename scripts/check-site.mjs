// Derlenmiş siteyi denetler: kırık bağlantı, eksik görsel, boş başlık ve bozuk metin derlemeyi durdurur.
// Kullanım: node scripts/check-site.mjs [dist]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';
const errors = [];
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const pages = new Map();
for (const file of walk(root).filter((f) => f.endsWith('.html'))) {
  const url = '/' + relative(root, file).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  pages.set(url, { html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) });
}

for (const [url, { html }] of pages) {
  const fail = (msg) => errors.push(`${url}: ${msg}`);

  for (const [, href] of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    if (!/^[/#]/.test(href)) continue;
    const [path, hash] = href.split('#');
    const target = pages.get(path || url);
    if (!target) fail(`kırık bağlantı ${href}`);
    else if (hash && !target.ids.has(decodeURIComponent(hash))) fail(`olmayan çapa ${href}`);
  }

  const images = [...html.matchAll(/<img\s[^>]*src="([^"]+)"/g), ...html.matchAll(/property="og:image" content="([^"]+)"/g)];
  for (const [, src] of images) {
    const path = src.startsWith('http') ? new URL(src).pathname : src;
    if (!existsSync(join(root, path))) fail(`eksik görsel ${path}`);
  }

  const main = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '').replace(/<(pre|code|svg|style)\b[\s\S]*?<\/\1>/g, ' x ');
  for (const [, inner] of main.matchAll(/<(?:h[1-3])[^>]*>([\s\S]*?)<\/h[1-3]>/g)) {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    if (!text || /:$/.test(text)) fail(`boş veya yarım başlık "${text}"`);
  }
  const text = main.replace(/<[^>]+>/g, ' ');
  if (url.startsWith('/en/')) {
    for (const [, href] of main.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)) {
      if (!href.startsWith('/en/')) fail(`İngilizce sayfadan Türkçe sayfaya bağlantı ${href}`);
    }
    const turkish = text.match(/.{0,20}(?<![\p{L}'’;])(ve|için|bir|değil|veya|bunu|şifre|parola|güvenlik|hesap)(?![\p{L}]).{0,20}/iu);
    if (turkish) fail(`çevrilmemiş metin "${turkish[0].trim()}"`);
  }
  if (url.startsWith('/tr/')) {
    for (const [, href] of main.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)) {
      if (!href.startsWith('/tr/')) fail(`Türkçe sayfadan /tr/ dışına bağlantı ${href}`);
    }
  }
  if (/\*\*/.test(text)) fail('işlenmemiş ** işareti');
  if (/\|\s*:?-{3,}/.test(text)) fail('tabloya dönüşmemiş | satırı');
  const foreign = text.match(/.{0,20}[\u3040-\u9fff\uac00-\ud7af].{0,20}/);
  if (foreign) fail(`yabancı karakter "${foreign[0]}"`);
  // Eski bir toplu değiştirmenin "-siz" ekini bozduğu sözcükler
  const damaged = text.match(/(yetki|belir|benzer|haber|ücret|gerek|egzer)sen(?![a-zçğıöşü])/i);
  if (damaged) fail(`bozuk sözcük "${damaged[0]}"`);
}

// _redirects hedefleri gerçekten var mı?
for (const line of readFileSync(join(root, '_redirects'), 'utf8').split('\n')) {
  const [from, to] = line.trim().split(/\s+/);
  if (from?.startsWith('/') && !pages.has(to)) errors.push(`_redirects: hedefi olmayan yönlendirme ${from} ${to}`);
}

if (errors.length) {
  console.error(`${errors.length} sorun bulundu:\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`${pages.size} sayfa denetlendi, sorun yok.`);
