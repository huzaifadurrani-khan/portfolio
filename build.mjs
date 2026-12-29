// Writes the inner pages from src/content.mjs. No dependencies: node build.mjs
// The header, search and footer are taken from index.html, so edit them there.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { groups, services, work, phases, notes, checks } from './src/content.mjs';

const SITE = 'https://huzaifadurrani-khan.github.io/portfolio/';
const home = readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const cut = (from, to) => home.slice(home.indexOf(from), home.indexOf(to) + to.length);
const HEADER = cut('<header class="nav"', '</header>');
const SEARCH = cut('<div class="search" id="search"', '<!-- ══════════ SCROLL RAIL').replace(/\s*<!-- ═+ SCROLL RAIL$/, '');
const FOOTER = cut('<footer class="foot">', '</footer>');
const SCRIPTS = home.slice(home.indexOf('<script src="https://cdnjs')).match(/<script[^>]*><\/script>/g).filter(s => !s.includes('three.min'));

const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const find = (list, id) => list.find(x => x.id === id);
const written = [];

// links in shared parts are written for the top folder; move them for pages one level down
const relink = (html, root) => html
  .replace(/href="#top"/g, 'href="index.html"')
  .replace(/href="#([a-z]+)"/g, 'href="index.html#$1"')
  .replace(/(href|src)="(?!https?:|data:|mailto:|#|\/)([^"]+)"/g, `$1="${root}$2"`);

const words = (title, last = true) => title.split(' ').map((w, i, a) =>
  `<span class="w${last && i === a.length - 1 && a.length > 1 ? ' hl' : ''}" data-split>${esc(w)}</span>`).join(' ');

function page(file, { title, desc, body, data }) {
  const root = file.includes('/') ? '../' : '';
  const url = SITE + (file === '404.html' ? '' : file);
  const html = `<!doctype html>
<html lang="en" data-root="${root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Huzaifa Khan</title>
<meta name="description" content="${esc(desc)}">
${file === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Huzaifa Khan">
<meta property="og:title" content="${esc(title)} — Huzaifa Khan">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}images/share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,700;0,800;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<noscript><style>[data-reveal]{opacity:1;transform:none;filter:none}</style></noscript>
${data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body class="page">
<a class="skip" href="#main">Skip to content</a>
<canvas class="ripples" id="ripples" aria-hidden="true"></canvas>

${HEADER}

${SEARCH}

<main class="chapter chapter--dark" id="main" tabindex="-1">
${body.trim()}
</main>

${FOOTER}

${SCRIPTS.join('\n')}
</body>
</html>
`;
  const [top, rest] = [html.slice(0, html.indexOf('</head>')), html.slice(html.indexOf('</head>'))];
  let out = top.replace('href="styles.css"', `href="${root}styles.css"`) + relink(rest.replace('href="#main"', 'href="@main"'), root).replace(`${root}@main`, '#main').replace('"@main"', '"#main"');
  if (file === '404.html') out = out.replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>document.write('<base href="' + (location.pathname.startsWith('/portfolio/') ? '/portfolio/' : '/') + '">')</script>`).replace('href="#main"', 'href="404.html#main"');
  if (root) mkdirSync(file.split('/')[0], { recursive: true });
  writeFileSync(file, out);
  written.push(file);
}

/* ---------- pieces ---------- */
const crumbs = (...c) => `<nav class="crumbs" aria-label="Breadcrumb">${c.map(([t, h]) => h ? `<a href="${h}">${t}</a><i aria-hidden="true">/</i>` : `<span aria-current="page">${esc(t)}</span>`).join('')}</nav>`;
const SHAPES = ['ring', 'cube', 'knot', 'helix', 'wave'];
let turn = 0;   // each page gets the next shape
const head = (eyebrow, title, lead, trail) => `<section class="page__head page__head--inner">
  <canvas class="page__cloud" data-cloud="${SHAPES[turn++ % SHAPES.length]}" data-alpha=".38" aria-hidden="true"></canvas>
  ${trail}
  <span class="eyebrow" data-scramble>[ ${eyebrow} ]</span>
  <h1 class="page__h">${words(title)}</h1>
  <p class="page__p" data-reveal>${esc(lead)}</p>
</section>`;
const list = items => `<ul class="ticks">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
const block = (title, inner, cls = '') => `<section class="block ${cls}" data-reveal>
  <h2 class="block__h">${title}</h2>
  <div class="block__b">${inner}</div>
</section>`;
const tile = (href, art, kicker, name, line) => `<a class="tile" href="${href}" data-reveal>
    <span class="tile__art" data-art="${art}" aria-hidden="true"></span>
    <span class="tile__k">${esc(kicker)}</span><b>${esc(name)}</b><i>${esc(line)}</i><em aria-hidden="true">→</em>
  </a>`;
const tiles = (items, cls = '') => `<div class="tiles ${cls}">\n  ${items.join('\n  ')}\n</div>`;
const sTile = id => { const s = find(services, id); return tile(`services/${id}.html`, s.art, groups[s.group], s.name, s.line); };
const wTile = w => tile(`work/${w.id}.html`, w.art, w.sector, w.name, w.line);
const cta = (title = 'Tell me what\'s slowing your product down.') => `<section class="contact">
  <div class="contact__inner">
    <span class="eyebrow" data-scramble>[ let's talk ]</span>
    <h2 data-reveal>${esc(title)}</h2>
    <a class="btn btn--primary btn--lg" href="contact.html" data-magnetic><span>get in touch</span> <em>→</em></a>
  </div>
</section>`;
const steps = () => `<ol class="steps">${phases.map((p, i) => `<li><span aria-hidden="true">0${i + 1}</span><b>${p.name}</b><p>${esc(p.leave)}</p></li>`).join('')}</ol>`;
const pager = (all, i, dir) => { const n = all[(i + 1) % all.length]; return `<a class="next" href="${dir}/${n.id}.html" data-reveal><span>next</span><b>${esc(n.name)}</b><em aria-hidden="true">→</em></a>`; };

/* ---------- services ---------- */
page('services.html', { title: 'Services', desc: 'Web development, custom software, mobile apps, AI agents, cloud, data, ERP, CRM, SEO, GEO and paid media.',
  body: head('services', 'What I build', 'Twelve services, one method. Pick the one that sounds like your problem. If you are not sure which it is, that is what the first conversation is for.', crumbs(['home', 'index.html'], ['services']))
    + groups.map((g, i) => block(esc(g), tiles(services.filter(s => s.group === i).map(s => sTile(s.id))), 'block--wide')).join('') + cta() });

services.forEach((s, i) => page(`services/${s.id}.html`, { title: s.name, desc: `${s.line} ${s.lead.split('. ')[0].replace(/\.$/, '')}.`,
  data: { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.line, provider: { '@type': 'Person', name: 'Huzaifa Khan', url: SITE } },
  body: head(groups[s.group].toLowerCase().replace(/&/g, '&amp;'), s.name, s.line, crumbs(['home', 'index.html'], ['services', 'services.html'], [s.name]))
    + `<div class="cover" aria-hidden="true"><span data-art="${s.art}"></span></div>`
    + block('The idea', `<p class="lead">${esc(s.lead)}</p>`)
    + block('What you get', list(s.gets))
    + block('A good fit when', list(s.fit))
    + block('How it runs', `<p>Every project follows the same five phases. This is what you hold at the end of each one.</p>${steps()}<a class="more" href="method.html">read the full method →</a>`)
    + (work.some(w => w.services.includes(s.id)) ? block('Related work', tiles(work.filter(w => w.services.includes(s.id)).map(wTile), 'tiles--2')) : '')
    + block('Often paired with', tiles(s.related.map(sTile), 'tiles--2'))
    + pager(services, i, 'services') + cta() }));

/* ---------- work ---------- */
page('work.html', { title: 'Case studies', desc: 'Selected work in commerce, platforms and AI.',
  body: head('case studies', 'Selected work', 'Commerce, platforms and AI. Each one is told by the number that mattered and, where there is one, by the client.', crumbs(['home', 'index.html'], ['case studies']))
    + ['Commerce', 'Platforms', 'AI'].map(k => block(k, tiles(work.filter(w => w.sector === k).map(wTile), 'tiles--2'), 'block--wide')).join('') + cta('Want a number like these for your business?') });

work.forEach((w, i) => page(`work/${w.id}.html`, { title: w.name, desc: `Case study: ${w.line}`,
  body: head(w.sector.toLowerCase(), w.name, w.line, crumbs(['home', 'index.html'], ['case studies', 'work.html'], [w.name]))
    + `<div class="cover cover--tall"><span data-art="${w.art}" aria-hidden="true"></span><p><b>${esc(w.figure)}</b><span>${esc(w.label)}</span></p></div>`
    + block('What the number means', `<p class="lead">${esc(w.look)}</p>`)
    + (w.quote ? block('In the client\'s words', `<figure class="quote"><blockquote>“${esc(w.quote)}”</blockquote><figcaption><b>${esc(w.by)}</b> · ${esc(w.role)}</figcaption></figure>`) : '')
    + block('Services involved', tiles(w.services.map(sTile), 'tiles--2'))
    + pager(work, i, 'work') + cta() }));

/* ---------- method, about, pricing ---------- */
page('method.html', { title: 'The 5D method', desc: 'Discover, diagnose, design, deliver, evolve: how a project runs, and what you hold at the end of each phase.',
  body: head('the framework', 'The 5D method', 'Technology accelerates faster every day. Most businesses fall behind. I close that gap — a five-phase method that doesn\'t follow the curve, it bends it.', crumbs(['home', 'index.html'], ['method']))
    + phases.map((p, i) => `<section class="block block--phase" id="${p.name.toLowerCase()}" data-reveal>
  <h2 class="block__h"><span aria-hidden="true">0${i + 1}</span>${p.name}</h2>
  <div class="block__b"><p class="lead">${esc(p.lead)}</p><p>${esc(p.more)}</p>${list(p.points)}<p class="leave"><b>You leave with</b> ${esc(p.leave)}</p></div>
</section>`).join('') + cta('Start with the first phase.') });

page('about.html', { title: 'About', desc: 'Huzaifa Khan: web design and software development from Lahore. An AI-first studio and end-to-end product partner.',
  body: head('about', 'Huzaifa Khan', 'Web design and software development, from Lahore. An AI-first studio — and your end-to-end product partner.', crumbs(['home', 'index.html'], ['about']))
    + `<dl class="facts" data-reveal><div><dt>years</dt><dd>4+</dd></div><div><dt>projects</dt><dd>120+</dd></div><div><dt>countries</dt><dd>14</dd></div><div><dt>Google rating</dt><dd>5.0</dd></div></dl>`
    + block('What I believe', '<p class="lead">Technology doesn’t have to be the most sophisticated — it has to be the most useful.</p><p>I don\'t prescribe software. I prescribe outcomes. If a decision cannot be tied to something your business measures, it does not make the plan.</p>')
    + block('How I work', list(['Clarity before code', 'Measured truth, zero opinions', 'Adoption, not delivery', 'Partnership, not project']) + '<a class="more" href="method.html">read the full method →</a>')
    + block('What I work with', '<div class="chips chips--lg"><i>Next.js</i><i>GSAP</i><i>Three.js</i><i>Figma</i><i>Postgres</i><i>AWS</i></div>')
    + block('Selected work', tiles(work.slice(0, 4).map(wTile), 'tiles--2') + '<a class="more" href="work.html">all case studies →</a>')
    + block('Elsewhere', '<p><a class="more" href="#" data-social="linkedin">LinkedIn</a> <a class="more" href="#" data-social="github">GitHub</a></p>') + cta() });

page('pricing.html', { title: 'Pricing', desc: 'How a project is priced, and what changes the cost.',
  body: head('pricing', 'What it costs', 'There is no price list here, because a price without a diagnosis is a guess. This is how you get to a real one.', crumbs(['home', 'index.html'], ['pricing']))
    + block('How it works', `<ol class="steps steps--3"><li><span aria-hidden="true">01</span><b>You name the friction</b><p>A slow site, a manual process, a system nobody trusts. A sentence is enough.</p></li><li><span aria-hidden="true">02</span><b>I map the leak</b><p>I come back with where the leak is and what it costs.</p></li><li><span aria-hidden="true">03</span><b>We price the fix</b><p>Then we compare the cost of fixing it with the cost of leaving it.</p></li></ol>`)
    + block('What changes the price', list(['How many systems have to talk to each other', 'How clean the existing data and content are', 'How many people need to change how they work', 'How soon it has to be live']))
    + block('What does not', '<p class="lead">No pitch deck, no retainer talk until we both know the problem.</p>') + cta('Ask for a quote.') });

/* ---------- notes ---------- */
page('notes.html', { title: 'Blog', desc: 'Short notes on method, AI and growth.',
  body: head('blog', 'Short notes', 'Practical ideas you can use without hiring anyone.', crumbs(['home', 'index.html'], ['blog']))
    + block('All notes', tiles(notes.map((n, i) => tile(`notes/${n.id}.html`, 19 + i, n.topic, n.name, n.line)), 'tiles--2'), 'block--wide') + cta() });
notes.forEach((n, i) => page(`notes/${n.id}.html`, { title: n.name, desc: n.line,
  body: head(n.topic.toLowerCase(), n.name, n.line, crumbs(['home', 'index.html'], ['blog', 'notes.html'], [n.name]))
    + `<article class="prose">${n.body.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}</article>` + pager(notes, i, 'notes') + cta() }));

/* ---------- self-checks ---------- */
for (const [id, c] of Object.entries(checks)) page(`${id}.html`, { title: c.name, desc: c.line,
  body: head('self-check', c.name, c.line, crumbs(['home', 'index.html'], [c.name]))
    + `<section class="check" data-check>
  <form>${c.items.map(([q, tip], i) => `<label class="check__i"><input type="checkbox" name="q${i}"><span><b>${esc(q)}</b><i>${esc(tip)}</i></span></label>`).join('')}</form>
  <div class="check__r"><p class="check__n"><b data-check-score>0</b> / ${c.items.length}</p><div class="check__bar" aria-hidden="true"><i data-check-bar></i></div>
    <p data-check-text role="status">Tick everything that is true for you.</p><a class="btn btn--ghost" href="services/${c.next}.html" data-magnetic><span>how I fix the rest</span> <em>→</em></a></div>
</section>` + cta() });

/* ---------- small print ---------- */
page('privacy.html', { title: 'Privacy and cookies', desc: 'What this website does with your data.',
  body: head('small print', 'Privacy policy', 'Short, because this website collects very little.', crumbs(['home', 'index.html'], ['privacy']))
    + `<article class="prose"><h2>The contact form</h2><p>The form does not send anything to a server. It opens your own email app with the message filled in, and nothing is sent until you press send there. I then have your email like any other, and use it to answer you.</p>
<h2 id="cookies">Cookies</h2><p>This website sets no cookies. It keeps one note in your browser’s session storage, so the opening animation plays only once. Your browser removes it when you close the tab.</p>
<h2>Tracking</h2><p>There are no analytics, advertising or tracking scripts.</p>
<h2>Other companies involved</h2><p>The page is hosted on GitHub Pages. The font comes from Google Fonts and the animation scripts from cdnjs (Cloudflare). Like any web server, they receive your IP address when your browser asks for those files.</p>
<h2>Questions</h2><p>To ask what I hold about you, or to have it deleted, use the <a href="contact.html">contact page</a>.</p></article>` });
page('terms.html', { title: 'Terms', desc: 'Terms for using this website.',
  body: head('small print', 'Terms of use', 'These cover this website only. A project has its own agreement.', crumbs(['home', 'index.html'], ['terms']))
    + `<article class="prose"><h2>Using the site</h2><p>You are welcome to read it, link to it and quote short parts with a link back.</p><h2>The advice here</h2><p>The notes and self-checks are general guidance. They do not know your situation, so check before you rely on them for something important.</p><h2>Names and logos</h2><p>Product names and logos belong to their owners. They are shown only to say which tools are used.</p><h2>Links to other sites</h2><p>I am not responsible for what other websites publish.</p></article>` });
page('404.html', { title: 'Page not found', desc: 'This page does not exist.',
  body: head('404', 'Nothing here', 'The page moved, or never existed. These do.', crumbs(['home', 'index.html'], ['not found']))
    + tiles([tile('services.html', 1, 'services', 'What I build', 'Twelve services, one method.'), tile('work.html', 13, 'case studies', 'Selected work', 'Commerce, platforms and AI.'), tile('contact.html', 10, 'contact', 'Say hello', 'A sentence is enough.')], 'tiles--pad') });

const group = (t, l) => block(t, `<ul class="map">${l.map(([n, h]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ul>`);
page('sitemap.html', { title: 'Sitemap', desc: 'Every page on this website.',
  body: head('sitemap', 'Every page', 'The whole site on one screen.', crumbs(['home', 'index.html'], ['sitemap']))
    + group('Studio', [['Home', 'index.html'], ['About', 'about.html'], ['Method', 'method.html'], ['Pricing', 'pricing.html'], ['Contact', 'contact.html']])
    + group('Services', [['All services', 'services.html'], ...services.map(s => [s.name, `services/${s.id}.html`])])
    + group('Case studies', [['All case studies', 'work.html'], ...work.map(w => [w.name, `work/${w.id}.html`])])
    + group('Resources', [['Blog', 'notes.html'], ...notes.map(n => [n.name, `notes/${n.id}.html`]), ...Object.entries(checks).map(([id, c]) => [c.name, `${id}.html`])])
    + group('Small print', [['Privacy and cookies', 'privacy.html'], ['Terms', 'terms.html']]) });

/* ---------- contact.html keeps its own body, and takes the shared header and search ---------- */
const contact = readFileSync('contact.html', 'utf8').replace(/\r\n/g, '\n');
const from = contact.indexOf('<header class="nav"'), to = contact.indexOf('<main ');
writeFileSync('contact.html', contact.slice(0, from) + relink(`${HEADER}\n\n${SEARCH}\n\n`, '') + contact.slice(to));

/* ---------- for machines ---------- */
const urls = ['', 'contact.html', ...written.filter(f => f !== '404.html')];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('llms.txt', `# Huzaifa Khan

> Web design and software development from Lahore. A five-phase method: discover, diagnose, design, deliver, evolve.

## Services
${services.map(s => `- [${s.name}](${SITE}services/${s.id}.html): ${s.line}`).join('\n')}

## Case studies
${work.map(w => `- [${w.name}](${SITE}work/${w.id}.html): ${w.line}`).join('\n')}

## Studio
- [About](${SITE}about.html)
- [Method](${SITE}method.html)
- [Pricing](${SITE}pricing.html)
- [Contact](${SITE}contact.html)
`);
console.log(`${written.length} pages written`);
