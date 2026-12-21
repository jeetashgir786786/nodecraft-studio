// Builds index.html, 404.html, projects/*.html, services/*.html, sitemap.xml and robots.txt from content.mjs.  Run: node source/build.mjs
import { writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, founders, reviews, cats, services, tools, steps, faq, projects, servicePages } from './content.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const wa = (who, text) => `https://wa.me/${founders[who].phone}?text=${encodeURIComponent(text)}`;
const HELLO = 'Hello NodeCraft Studio, I have a project: ';
const mark = (c = 'mark') => `<svg class="${c}" viewBox="0 0 48 48" aria-hidden="true"><path class="mk-t" d="M10 30V12L38 36V18" pathLength="1"/><circle class="mk-n" cx="10" cy="37" r="5"/><circle class="mk-n" cx="38" cy="11" r="5"/></svg>`;
const waIcon = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.6 7.8c-.9 1-.6 2.7.7 4.5 1.4 1.9 3.3 3.1 4.8 3.2 1 0 1.9-.7 2-1.6l-2.1-1.1-1 1c-1.2-.5-2.2-1.5-2.8-2.7l.9-1-1-2.3Z" fill="currentColor"/></svg>';
const din = `<svg class="drawing" viewBox="0 0 900 560" role="img" aria-label="Drawing of the zone split: relays on the mains side, ESP32 on the logic side"><rect width="900" height="560" fill="#dfe9e2"/><rect x="60" y="70" width="780" height="420" rx="18" fill="#0b6a44"/><rect x="60" y="70" width="500" height="420" rx="18" fill="#c77b3b" opacity=".28"/><path d="M590 70V490" stroke="#fff" stroke-width="5" stroke-dasharray="16 12"/>${Array.from({ length: 8 }, (_, i) => { const x = 90 + (i % 4) * 118, y = 150 + Math.floor(i / 4) * 150; return `<rect x="${x}" y="${y}" width="98" height="112" rx="6" fill="#2a6fc0"/><rect x="${x + 10}" y="${y + 10}" width="78" height="92" rx="4" fill="#3a82d6"/>`; }).join('')}${Array.from({ length: 12 }, (_, i) => `<rect x="${92 + i * 39}" y="84" width="31" height="42" rx="4" fill="#2aa566"/><circle cx="${107.5 + i * 39}" cy="105" r="8" fill="#dfe6e2"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<rect x="572" y="${104 + i * 46}" width="36" height="26" rx="3" fill="#1b201d"/><path d="M608 ${117 + i * 46}H${640 + (i % 4) * 8}L${660 + (i % 4) * 8} ${200 + i * 18}" fill="none" stroke="#4cc38a" stroke-width="4"/>`).join('')}<rect x="690" y="170" width="120" height="170" rx="6" fill="#cdd4d1"/><path d="M700 160v-34h14v26h14v-26h14v26h14v-26h14v26h14v-26h14" fill="none" stroke="#e3bb5c" stroke-width="6"/><g font-family="Archivo,Arial,sans-serif" font-weight="700" font-size="26" fill="#fff"><text x="92" y="472">Mains side</text><text x="690" y="472">Logic side</text><text x="712" y="264" fill="#20302a">ESP32</text></g></svg>`;
const imgs = (p) => p.images.map(([alt], i) => ({ alt, file: `${p.slug}-${i + 1}` }));
const pic = (p, im, base, attrs = '') => p.drawing ? din : `<img src="${base}assets/img/${im.file}.webp" alt="${esc(im.alt)}" ${attrs}>`;
const cut = new Set(['rs232-relay-controller-1', 'motor-servo-controller-1']);
const plot = (f) => /din-rail/.test(f) ? "photo" : /helmet|controller-1|board|target|sensor|drone|heat|wind|lte/.test(f) && !cut.has(f) ? 'photo' : cut.has(f) ? 'cut' : 'plot';

const page = ({ title, desc, base, body, cls, scripts, ogImg, path, ld = [] }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#e8efe9">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${site.url ? `<meta property="og:image" content="${site.url}/assets/img/${ogImg || 'share.png'}"><meta property="og:url" content="${site.url}/${path}"><link rel="canonical" href="${site.url}/${path}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="author" content="NodeCraft Studio">${ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('')}
<link rel="icon" href="${base}assets/img/logo-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}assets/css/style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<canvas id="nodes" aria-hidden="true"></canvas>
<header class="top"><a class="brand" href="${base}index.html" aria-label="NodeCraft Studio home">${mark()}<span>NodeCraft Studio</span></a>
<nav id="nav" aria-label="Main"><a href="${base}index.html#services">Services</a><a href="${base}index.html#projects">Projects</a><a href="${base}index.html#process">How we work</a><a href="${base}index.html#founders">Founders</a><a href="${base}index.html#faq">Questions</a></nav>
<a class="btn small" href="${base}index.html#contact">${waIcon}<span>Start a project</span></a>
<button class="menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><b class="sr">Menu</b></button></header>
<main id="main">${body}</main>
<footer class="foot"><div class="brand">${mark()}<span>NodeCraft Studio</span></div><p>Electronics, simulation and code by Jeetash Gir and Fazal Muhammad.</p><nav class="links" aria-label="Services">${servicePages.map((v) => `<a href="${base}services/${v.slug}.html">${{ pcb: 'PCB design', matlab: 'MATLAB &amp; Simulink', firmware: 'Embedded firmware', ai: 'AI, Ansys &amp; CAD' }[v.key]}</a>`).join('')}</nav><p class="links">${Object.values(founders).map((f) => `<a href="${f.linkedin}" target="_blank" rel="noopener">${f.name} on LinkedIn</a>`).join('')}</p></footer>
${scripts.map((s) => `<script src="${base}assets/js/${s}" defer></script>`).join('\n')}${site.analytics ? `\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${site.analytics}"}'></script>` : ''}
</body></html>
`;

const card = (p, i, base = '') => { const im = imgs(p), b = im[1]; return `<a class="card" href="${base}projects/${p.slug}.html" data-cat="${p.cat}" data-i="${i}" style="--c:${cats[p.cat].color}"><span class="shot ${plot(im[0].file)}" style="view-transition-name:p-${p.slug}">${pic(p, im[0], base, 'loading="lazy" class="a"')}${b && !p.drawing ? `<img class="b" src="${base}assets/img/${b.file}.webp" alt="" loading="lazy">` : ''}</span><span class="cap"><span class="kind">${cats[p.cat].name.replace('&', '&amp;')}</span><strong>${esc(p.title)}</strong><span class="sh">${esc(p.short)}</span></span></a>`; };

const contact = (base, text = HELLO, lead, key = 'pcb') => `<section class="contact" id="contact"><div class="wrap"><h2>Tell us what you want to build</h2><p class="lede">Write it the way you would say it. The button opens WhatsApp with your message ready to send.</p>
<form class="compose" data-to="${lead || ''}"><fieldset><legend>I need help with</legend>${services.map((s, i) => `<label><input type="radio" name="need" value="${esc(s.title)}" data-who="${s.key === 'matlab' ? 'fazal' : 'jeetash'}"${s.key === key ? ' checked' : ''}><span style="--c:${cats[s.key].color}">${s.title}</span></label>`).join('')}</fieldset>
<label class="msg"><span>Your project</span><textarea name="msg" rows="3" placeholder="Example: a 2-layer ESP32 board with two relays, needed by March">${text === HELLO ? '' : esc(text)}</textarea></label>
<div class="send">${Object.entries(founders).map(([k, f]) => `<a class="btn" data-who="${k}" href="${wa(k, text)}" target="_blank" rel="noopener">${waIcon}<span>WhatsApp ${f.name.split(' ')[0]}</span></a>`).join('')}</div></form>
<p class="alt">Prefer email? Write to <a href="mailto:${site.email}">${site.email}</a></p></div></section>`;

const home = `
<div class="stage"><div class="board" id="board" aria-hidden="true"><noscript><img src="assets/img/board.webp" alt=""></noscript></div>
<section class="hero"><div class="wrap"><h1><span class="ln">Circuits that work.</span><span class="ln">Simulations that</span><span class="ln">hold up.</span></h1><p class="lede">NodeCraft Studio designs circuit boards, writes the firmware that runs them, and models the physics in MATLAB and Simulink before anything gets built.</p><div class="acts"><a class="btn" href="#contact">${waIcon}<span>Message us on WhatsApp</span></a><a class="btn ghost" href="#projects"><span>See the projects</span></a></div></div></section>
<section class="services" id="services"><h2 class="sr">Services</h2>${services.map((s, i) => `<article class="svc" data-layer="${i}" style="--c:${cats[s.key].color}"><div class="pane"><h3>${s.title}</h3><p>${s.text}</p><ul>${s.list.map((l) => `<li>${l}</li>`).join('')}</ul><a href="services/${servicePages.find((v) => v.key === s.key).slug}.html" class="more">About our ${{ pcb: 'PCB design', matlab: 'MATLAB and Simulink', firmware: 'embedded firmware', ai: 'AI, Ansys and CAD' }[s.key]} service</a><a href="#projects" class="more" data-filter="${s.key}">See ${projects.filter((p) => p.cat === s.key).length} ${s.title === 'PCB design' ? 'PCB' : cats[s.key].name.replace('&', '&amp;')} projects</a></div></article>`).join('')}</section></div>
<section class="projects" id="projects"><div class="wrap"><div class="phead"><h2>Selected projects</h2><div class="filters" role="group" aria-label="Filter projects"><button class="on" data-cat="all" aria-pressed="true">All <i>${projects.length}</i></button>${Object.entries(cats).map(([k, c]) => `<button data-cat="${k}" aria-pressed="false" style="--c:${c.color}">${c.name.replace('&', '&amp;')} <i>${projects.filter((p) => p.cat === k).length}</i></button>`).join('')}</div></div><div class="grid">${projects.map((p, i) => card(p, i)).join('')}</div><div class="showall"><button class="btn ghost" id="all"><span>Show all ${projects.length} projects</span></button></div></div></section>
<section class="bench" id="bench"><div class="wrap"><div class="btxt"><h2>Tune this motor yourself</h2><p>A live position loop, solved in your browser. Drag the three gains and watch the response. Too much P and it rings, too little D and it overshoots.</p><div class="knobs">${[['kp', 'P', 0.5, 30, 14, 0.5], ['ki', 'I', 0, 20, 2, 0.5], ['kd', 'D', 0, 6, 1, 0.1]].map(([id, n, a, b, v, s]) => `<label><span>${n}</span><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"><output for="${id}">${v}</output></label>`).join('')}</div><div class="autot"><button class="btn small" id="tune"><span>Tune it for me</span></button></div></div><div class="scope"><canvas id="scope" role="img" aria-label="Step response plot of the motor position"></canvas><dl><div><dt>Overshoot</dt><dd id="os">0%</dd></div><div><dt>Settles in</dt><dd id="ts">0 s</dd></div><div><dt>Verdict</dt><dd id="vd">Good</dd></div></dl></div></div></section>
<div class="belt" aria-label="Tools we use"><div class="run">${[0, 1].map((k) => `<ul${k ? ' aria-hidden="true"' : ''}>${tools.map((t) => `<li>${t}</li>`).join('')}</ul>`).join('')}</div></div>
<section class="process" id="process"><div class="wrap"><h2>How we work</h2><div class="track"><svg class="route" aria-hidden="true"><path class="bed"/><path class="cu"/></svg><ol>${steps.map(([t, d], i) => `<li><span class="via">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></div></section>
<section class="founders" id="founders"><div class="wrap"><h2>You talk to the people doing the work</h2><div class="two">${Object.entries(founders).map(([k, f]) => `<article><div class="face"><img src="assets/img/${f.img}.webp" alt="${f.name}" loading="lazy"></div><div><h3>${f.name}</h3><p class="role">${f.role}</p><p>${f.bio}</p><p class="ask">${f.ask}</p><p class="fl"><a href="${wa(k, HELLO)}" target="_blank" rel="noopener">WhatsApp ${f.phoneText}</a><a href="${f.linkedin}" target="_blank" rel="noopener">LinkedIn</a></p></div></article>`).join('')}</div></div></section>
${reviews.length ? `<section class="reviews" id="reviews"><div class="wrap"><h2>What clients said</h2><div class="rv">${reviews.map((r) => { const who = r.name || r.who || 'Client', meta = [r.role, r.company].filter(Boolean).join(', '); return `<figure style="--c:${(cats[r.cat] || cats.pcb).color}"><blockquote>${esc(r.quote)}</blockquote><figcaption><strong>${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(who)}</a>` : esc(who)}</strong>${meta ? `<span>${esc(meta)}</span>` : ''}${r.country ? `<span>${esc(r.country)}</span>` : ''}${r.project ? `<span class="rp">${esc(r.project)}</span>` : ''}</figcaption></figure>`; }).join('')}</div></div></section>` : ''}
<section class="faq" id="faq"><div class="wrap"><h2>Questions people ask first</h2><div class="qs">${faq.map(([q, a]) => `<details><summary>${q}<span class="pm" aria-hidden="true"></span></summary><div><p>${a}</p></div></details>`).join('')}</div></div></section>
${contact('')}
<a class="float" href="#contact" aria-label="Message us on WhatsApp">${waIcon}</a>`;
const U = site.url || '';
const org = { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${U}/#studio`, name: site.name, url: `${U}/`, logo: `${U}/assets/img/logo-full.png`, image: `${U}/assets/img/share.png`, description: site.description, email: site.email,
  address: { '@type': 'PostalAddress', addressCountry: 'PK' }, areaServed: 'Worldwide', priceRange: '$$',
  founder: Object.values(founders).map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role, sameAs: [f.linkedin] })),
  contactPoint: Object.values(founders).map((f) => ({ '@type': 'ContactPoint', telephone: '+' + f.phone, contactType: 'sales', availableLanguage: ['English', 'Urdu'] })),
  sameAs: Object.values(founders).map((f) => f.linkedin),
  knowsAbout: ['PCB design', 'KiCad', 'Altium Designer', 'Embedded firmware', 'ESP32', 'STM32', 'MATLAB', 'Simulink', 'Power electronics', 'Renewable energy', 'Battery energy storage', 'Motor control', 'Ansys Maxwell'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Engineering services', itemListElement: servicePages.map((v) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: v.h1, url: `${U}/services/${v.slug}.html` } })) } };
const faqLd = (list) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${U}/${path}` })) });
writeFileSync(join(root, 'index.html'), page({ title: 'NodeCraft Studio | PCB Design, Embedded Firmware & MATLAB/Simulink', desc: site.description, base: '', body: home, cls: 'home', scripts: ['board.js', 'main.js'], path: '', ld: [org, { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: `${U}/` }, faqLd(faq)] }));

const kw = { pcb: 'PCB design', matlab: 'MATLAB/Simulink', firmware: 'Embedded firmware', ai: 'AI & data' };
mkdirSync(join(root, 'projects'), { recursive: true });
projects.forEach((p, i) => {
  const im = imgs(p), n = projects[(i + 1) % projects.length], f = founders[p.lead];
  for (const x of im) if (!p.drawing && !existsSync(join(root, 'assets/img', x.file + '.webp'))) console.warn('Missing image:', x.file + '.webp');
  const msg = `Hello NodeCraft Studio, I saw "${p.title}" on your website and need something similar: `;
  const body = `<article class="proj" style="--c:${cats[p.cat].color}"><header class="wrap ph"><a class="back" href="../index.html#projects">All projects</a><h1>${esc(p.title)}</h1><p class="lede">${esc(p.short)}</p></header>
<div class="wrap"><button class="big shot ${plot(im[0].file)}" data-zoom="0" aria-label="Enlarge image" style="view-transition-name:p-${p.slug}">${pic(p, im[0], '../', 'fetchpriority="high"')}</button></div>
<div class="wrap pbody"><div class="story"><h2>The problem</h2><p>${esc(p.why)}</p><h2>What we did</h2><p>${esc(p.what)}</p><h2>The result</h2><p>${esc(p.outcome)}</p></div>
<aside><dl>${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>Project lead</dt><dd>${f.name}</dd></div></dl><ul class="tags">${p.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="svlink"><a href="../services/${servicePages.find((v) => v.key === p.cat).slug}.html">Our ${kw[p.cat].replace('AI & data', 'AI, Ansys and CAD')} service</a></p><a class="btn" href="${wa(p.lead, msg)}" target="_blank" rel="noopener">${waIcon}<span>Ask about a project like this</span></a></aside></div>
${im.length > 1 ? `<div class="wrap gal">${im.slice(1).map((x, k) => `<figure><button class="shot ${plot(x.file)}" data-zoom="${k + 1}" aria-label="Enlarge image">${pic(p, x, '../', 'loading="lazy"')}</button><figcaption>${esc(x.alt)}</figcaption></figure>`).join('')}</div>` : ''}
<a class="next" href="${n.slug}.html" style="--c:${cats[n.cat].color}"><span class="wrap"><span>Next project</span><strong>${esc(n.title)}</strong></span></a></article><dialog class="zoom" aria-label="Image viewer"><button class="x" aria-label="Close">Close</button><div class="zi"></div><p></p></dialog>`;
  writeFileSync(join(root, 'projects', p.slug + '.html'), page({ title: `${p.title} | ${kw[p.cat]} | NodeCraft Studio`, desc: `${p.short} ${kw[p.cat]} case study by NodeCraft Studio.`, ld: [crumbs([['Home', ''], ['Projects', 'index.html#projects'], [p.title, `projects/${p.slug}.html`]])], base: '../', body, cls: 'inner', scripts: ['main.js'], path: `projects/${p.slug}.html`, ogImg: p.drawing ? null : im[0].file + '.webp' }));
});
mkdirSync(join(root, 'services'), { recursive: true });
servicePages.forEach((v) => {
  const rel = projects.filter((p) => p.cat === v.key || (v.key === 'firmware' && /ESP32|STM32/.test(p.tools.join(' ')) && p.cat === 'pcb')).slice(0, 6);
  const msg = `Hello NodeCraft Studio, I need help with ${v.h1.split(',')[0].toLowerCase()}: `, who = v.key === 'matlab' ? 'fazal' : 'jeetash';
  const body = `<article class="svpage" style="--c:${cats[v.key].color}"><header class="wrap ph"><a class="back" href="../index.html#services">All services</a><h1>${esc(v.h1)}</h1><p class="lede">${esc(v.lede)}</p><div class="acts"><a class="btn" href="${wa(who, msg)}" target="_blank" rel="noopener">${waIcon}<span>Get a price on WhatsApp</span></a><a class="btn ghost" href="#work"><span>See examples</span></a></div></header>
<div class="wrap pbody"><div class="story">${v.intro.map((t) => `<p>${esc(t)}</p>`).join('')}<h2>What we build</h2><dl class="builds">${v.builds.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div>
<aside><h2>What you get</h2><ul class="get">${v.get.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></aside></div>
${rel.length ? `<section class="wrap related" id="work"><h2>Examples of our work</h2><div class="grid">${rel.map((p, i) => card(p, i, '../')).join('')}</div></section>` : ''}
<section class="wrap svfaq"><h2>Questions about this service</h2><div class="qs">${v.faq.map(([q, a]) => `<details><summary>${esc(q)}<span class="pm" aria-hidden="true"></span></summary><div><p>${esc(a)}</p></div></details>`).join('')}</div></section></article>${contact('../', HELLO, '', v.key)}`;
  writeFileSync(join(root, 'services', v.slug + '.html'), page({ title: v.title, desc: v.desc, base: '../', body, cls: 'inner faqpage', scripts: ['main.js'], path: `services/${v.slug}.html`,
    ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: v.h1, serviceType: v.h1, description: v.desc, provider: { '@id': `${U}/#studio` }, areaServed: 'Worldwide', url: `${U}/services/${v.slug}.html` }, faqLd(v.faq), crumbs([['Home', ''], ['Services', 'index.html#services'], [v.h1, `services/${v.slug}.html`]])] }));
});
if (site.url) {
  const day = new Date().toISOString().slice(0, 10), urls = ['', ...servicePages.map((v) => `services/${v.slug}.html`), ...projects.map((p) => `projects/${p.slug}.html`)];
  writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}/${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
}
const keep = new Set(projects.map((p) => p.slug + '.html')); for (const f of readdirSync(join(root, 'projects'))) if (!keep.has(f)) { try { rmSync(join(root, 'projects', f)); } catch { console.warn('Old page still there:', f); } }
writeFileSync(join(root, '404.html'), page({ title: 'Page not found | NodeCraft Studio', desc: site.description, base: site.url ? site.url + '/' : './', body: `<section class="wrap lost"><h1>Open circuit</h1><p class="lede">This address is not connected to any page.</p><a class="btn" href="${site.url || '.'}/index.html"><span>Go to the home page</span></a></section>`, cls: 'inner', scripts: ['main.js'], path: '404.html' }));
console.log(`Built index.html, 404.html, ${projects.length} project pages, ${servicePages.length} service pages, sitemap.xml and robots.txt.`);
