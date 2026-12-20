// App shell: routing, chrome, search (built on the OmniCAS algorithm-deep-dive template).
import {escapeHTML as e, inlineHTML, parseRoute, routeURL, searchMatch} from './lib.js';
import {isEn, tr, applyLang, setLang, localizedData} from './i18n.js';
import {bookModel, frame, homeHTML, learnHTML, contentsHTML, algorithmsIndexHTML, algorithmPageHTML, articlePageHTML} from './book.js';
import {paintPrimeDepth} from './diagrams.js';
import {bindLiveFigures} from './live-figures.js';
import {paperMatches, paperPreview, papersHTML} from './papers.js';
import {labPageHTML, bindLab} from './lab.js';

const main = typeof document !== 'undefined' ? document.querySelector('#main') : null;
let rawData, data, book;

function applyChrome() {
  applyLang();
  const cfg = rawData?.config || {};
  const brand = (isEn() ? cfg.brand?.en : cfg.brand?.zh) || {};
  const set = (sel, txt) => { const el = document.querySelector(sel); if (el && txt != null) el.textContent = txt; };
  set('#brand-name', brand.name);
  set('#brand-sub', brand.subtitle);
  set('.skip-link', tr('跳至正文', 'Skip to content'));
  set('#menu-toggle', tr('导航', 'Menu'));
  const navLabels = {papers: tr('原始论文', 'Source papers'), contents: tr('目录', 'Contents'), lab: tr('实验', 'Experiments')};
  document.querySelectorAll('#primary-nav a[data-nav]').forEach(a => { if (navLabels[a.dataset.nav]) a.textContent = navLabels[a.dataset.nav]; });
  const s = document.querySelector('#site-search');
  if (s) s.placeholder = tr('搜索全书…', 'Search the book…');
  const gh = document.querySelector('#github');
  if (gh && cfg.repository) gh.href = `https://github.com/${cfg.repository}`;
  const lb = document.querySelector('#lang');
  if (lb) { lb.textContent = isEn() ? '中文' : 'EN'; lb.title = isEn() ? '切换到中文' : 'Switch to English'; lb.setAttribute('lang', isEn() ? 'zh-CN' : 'en'); }
  set('#footer-brand', brand.footer);
  const fl = document.querySelector('#footer-links');
  if (fl && cfg.repository) fl.innerHTML = `<a href="https://github.com/${e(cfg.repository)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`;
}

function searchHTML(params) {
  const q = params.get('q') || '';
  const papers = paperMatches(data, q);
  const algs = data.algorithms.filter(a => searchMatch(a, q));
  const arts = data.articles.filter(a => searchMatch({title: a.title, text: a.text}, q));
  return `<header class="chapter-head"><h1>${e(tr('搜索', 'Search'))}</h1></header>
    <form class="filters" data-filter="/search"><label>${e(tr('关键词', 'Query'))}<input type="search" name="q" value="${e(q)}" autofocus></label><button class="button primary" type="submit">${e(tr('搜索', 'Search'))}</button></form>
    <h2>${e(tr('研究论文','Papers'))} (${papers.length})</h2><div class="paper-grid">${papers.map(paperPreview).join('')}</div>
    <h2>${e(tr('实验页', 'Experiment pages'))} (${algs.length})</h2><div class="card-grid">${algs.map(a => `<a class="card-link" href="#/algorithm/${e(a.id)}"><h3>${e(a.title)}</h3><p>${inlineHTML(a.intuition)}</p></a>`).join('')}</div>
    <h2>${e(tr('理论章', 'Chapters'))} (${arts.length})</h2><div class="card-grid">${arts.map(a => `<a class="card-link" href="#/read/${e(a.id)}"><h3>${e(a.title)}</h3><p>${inlineHTML(a.summary)}</p></a>`).join('')}</div>`;
}

function render() {
  if (!rawData) return;
  data = localizedData(rawData);
  book = bookModel(data);
  applyChrome();
  const {path, params} = parseRoute(location.hash);
  let view = null;
  if (path === '/' || path === '') view = {html: homeHTML(book, data), home: true, nav: ''};
  else if (/^\/papers(?:\/[^/]+)?$/.test(path)) view = papersHTML(data, path.split('/')[2], params);
  else if (path === '/learn') view = learnHTML(data, params.get('goal'));
  else if (path === '/contents') view = {html: contentsHTML(book, data), current: 'contents', wide: true, nav: 'contents', title: tr('知识地图', 'Knowledge Map')};
  else if (path.startsWith('/part/')) view = {html: contentsHTML(book, data), current: book.part(path.split('/')[2]), wide: true, nav: 'contents', title: tr('知识地图', 'Knowledge Map')};
  else if (path === '/algorithms') view = {html: algorithmsIndexHTML(book, data), noToc: true, nav: 'algorithms', title: tr('实验', 'Experiments')};
  else if (path.startsWith('/algorithm/')) { const v = algorithmPageHTML(book, data, path.split('/')[2]); if (v) view = {...v, current: v.chapter, nav: 'algorithms'}; }
  else if (path.startsWith('/read/')) { const v = articlePageHTML(book, data, path.split('/')[2], params); if (v) view = {...v, current: v.chapter, nav: 'contents'}; }
  else if (path === '/lab') view = {html: labPageHTML(params), noToc: true, nav: 'lab', title: tr('在线实验', 'Lab')};
  else if (path === '/search') view = {html: searchHTML(params), noToc: true, nav: '', title: tr('搜索', 'Search')};
  if (!view) view = {html: `<h1>404</h1><a class="button primary" href="#/">${e(tr('返回首页', 'Home'))}</a>`, noToc: true, nav: '', title: '404'};

  main.innerHTML = view.home ? view.html : frame(book, view.current, view.html, view);
  const brand = (isEn() ? rawData.config?.brand?.en : rawData.config?.brand?.zh) || {};
  document.title = view.title ? `${view.title} · ${brand.name}` : brand.name;
  document.querySelectorAll('#primary-nav a[data-nav]').forEach(a => {
    if (a.dataset.nav === view.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });

  main.querySelector('[data-book-toc]')?.addEventListener('click', ev => {
    const open = main.querySelector('.book-layout')?.classList.toggle('toc-open');
    ev.currentTarget.setAttribute('aria-expanded', String(open));
  });
  main.querySelectorAll('form[data-filter]').forEach(f => f.addEventListener('submit', ev => {
    ev.preventDefault(); location.hash = routeURL(f.dataset.filter, Object.fromEntries([...new FormData(f)].filter(([, v]) => v !== '')));
  }));
  main.querySelectorAll('[data-copy-pseudo]').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.closest('.pseudocode-card')?.querySelector('code')?.textContent || ''); btn.textContent = tr('已复制', 'Copied'); setTimeout(() => { btn.textContent = tr('复制', 'Copy'); }, 1200); } catch {}
  }));
  main.querySelectorAll('[data-stepper]').forEach(box => {
    const items = [...box.querySelectorAll('[data-step-item]')], st = box.querySelector('[data-step-status]'), bar = box.querySelector('[data-step-bar]');
    let idx = -1;
    const paint = () => {
      items.forEach((li, i) => { li.classList.toggle('stepper-active', idx >= 0 && i === idx); li.classList.toggle('stepper-pending', idx >= 0 && i > idx); });
      if (bar) bar.style.width = `${idx < 0 ? 100 : Math.round(((idx + 1) / Math.max(1, items.length)) * 100)}%`;
      if (st) st.textContent = idx < 0 ? (isEn() ? `${items.length} steps` : `共 ${items.length} 步`) : (isEn() ? `Step ${idx + 1} / ${items.length}` : `第 ${idx + 1} / ${items.length} 步`);
    };
    box.querySelector('[data-step-prev]')?.addEventListener('click', () => { idx = idx <= 0 ? 0 : idx - 1; paint(); });
    box.querySelector('[data-step-next]')?.addEventListener('click', () => { idx = idx < 0 ? 0 : Math.min(items.length - 1, idx + 1); paint(); });
    box.querySelector('[data-step-all]')?.addEventListener('click', () => { idx = -1; paint(); });
  });
  main.querySelectorAll('[data-map-dag]').forEach(dag => {
    const btns = [...dag.querySelectorAll('[data-map-filter]')];
    const nodes = [...dag.querySelectorAll('.map-dag-node')];
    btns.forEach(btn => btn.addEventListener('click', () => {
      const f = btn.dataset.mapFilter;
      btns.forEach(b => b.classList.toggle('active', b === btn));
      nodes.forEach(n => n.classList.toggle('is-dimmed', f !== 'all' && n.dataset.domain !== f));
    }));
  });
  main.querySelectorAll('[data-audit-dashboard]').forEach(dash => {
    const btns = [...dash.querySelectorAll('[data-audit-filter]')];
    const cards = [...dash.querySelectorAll('.audit-card')];
    const counter = dash.querySelector('[data-audit-count]');
    btns.forEach(btn => btn.addEventListener('click', () => {
      const f = btn.dataset.auditFilter;
      btns.forEach(b => b.classList.toggle('active', b === btn));
      let shown = 0;
      cards.forEach(c => {
        const match = f === 'all'
          || (f === 'flagged' && c.dataset.auditReconciled === 'false')
          || c.dataset.auditStatus === f
          || c.dataset.auditRoute === f;
        c.hidden = !match;
        if (match) shown++;
      });
      if (counter) counter.textContent = `${shown} / ${cards.length}`;
    }));
  });
  main.querySelectorAll('[data-depth]').forEach(box => {
    const input = box.querySelector('input');
    input.addEventListener('input', () => paintPrimeDepth(box, Number(input.value)));
    paintPrimeDepth(box, Number(input.value));
  });
  bindLiveFigures(main);
  bindLab(main);
  const sec = params.get('section');
  const anchor = sec || (path.startsWith('/part/') ? `part-${path.split('/')[2]}` : '');
  if (anchor) document.getElementById(anchor)?.scrollIntoView?.({behavior: 'smooth'}); else window.scrollTo?.(0, 0);
}

if (typeof document !== 'undefined' && main) {
  document.querySelector('#menu-toggle')?.addEventListener('click', ev => {
    const open = document.querySelector('#primary-nav').classList.toggle('is-open');
    ev.currentTarget.setAttribute('aria-expanded', String(open));
  });
  document.querySelector('#primary-nav')?.addEventListener('click', ev => { if (ev.target.closest('a')) { document.querySelector('#primary-nav')?.classList.remove('is-open'); document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false'); } });
  document.querySelector('#site-search')?.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); location.hash = routeURL('/search', {q: ev.currentTarget.value.trim()}); } });
  document.querySelector('#lang')?.addEventListener('click', () => setLang(isEn() ? 'zh' : 'en'));
  document.querySelector('#theme')?.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    const next = cur ? (cur === 'dark' ? 'light' : 'dark') : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('site-theme', next); } catch {}
  });
  document.addEventListener('site-lang-change', () => {
    const {path, params} = parseRoute(location.hash);
    if (path.startsWith('/read/') && params.has('section')) {
      const id = path.split('/')[2];
      const find = pack => pack.articles.find(a => a.id === id);
      const idx = find(data)?.toc.findIndex(t => t.id === params.get('section'));
      const next = find(localizedData(rawData))?.toc[idx];
      if (next) history.replaceState(null, '', routeURL(path, {...Object.fromEntries(params), section:next.id}));
    }
    render();
  });
  window.addEventListener('hashchange', render);
  fetch(new URL('data.json', document.baseURI))
    .then(r => { if (!r.ok) throw new Error(`data.json: HTTP ${r.status}`); return r.json(); })
    .then(d => { rawData = d; render(); })
    .catch(err => { main.innerHTML = `<div class="page"><h1>${e(tr('站点数据加载失败', 'Failed to load site data'))}</h1><p class="quiet">${e(err.message)}</p></div>`; });
}
