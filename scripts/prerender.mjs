// Genera un HTML por página para que el sitio cargue rápido y los buscadores lean el contenido.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { metaFor, render, routes } from '../.ssr/entry-server.js';

const ORIGIN = 'https://delaidea.com';
const GA_ID = 'G-V9CQRKZBEJ';
const out = 'build';
const template = await readFile(join(out, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Solo va en el sitio generado, para no contar visitas de desarrollo.
const analytics = `<!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_ID}');
      document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href*="wa.me"], a[href^="mailto:"]');
        if (!a) return;
        gtag('event', 'generate_lead', {
          method: a.href.indexOf('wa.me') > -1 ? 'whatsapp' : 'email'
        });
      });
    </script>`;

const page = (path) => {
  const { title, description } = metaFor(path);
  const url = ORIGIN + (path === '/' ? '/' : `${path}/`);
  const head = [
    `<title>${esc(title.es)}</title>`,
    `<meta name="description" content="${esc(description.es)}" />`,
    `<meta property="og:title" content="${esc(title.es)}" />`,
    `<meta property="og:description" content="${esc(description.es)}" />`,
    `<meta property="og:image" content="${ORIGIN}/og.jpg" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    path === '/404' ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`,
    analytics,
  ].join('\n    ');
  return template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<!--app-->', () => render(path));
};

for (const path of routes) {
  const file = join(out, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(path));
}
await writeFile(join(out, '404.html'), page('/404'));
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${ORIGIN}${r === '/' ? '/' : `${r}/`}</loc></url>`).join('\n')}
</urlset>
`);
await rm('.ssr', { recursive: true });
console.log(`${routes.length + 1} páginas generadas`);
