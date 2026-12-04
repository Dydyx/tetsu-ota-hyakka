'use strict';
/* 鉄オタ百科 — utilitaires communs */
const T = window.T = { data: {}, views: {}, gen: {} };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
T.esc = esc;

/* ---------- Balisage des termes : {漢字|かな|français} et liens [[type:id|label]] ---------- */
T.TERM_RE = /\{([^{}|]+)\|([^{}|]*)(?:\|([^{}]*))?\}/g;
T.term = (k, r, f) => {
  const body = r ? `<ruby>${k}<rt>${r}</rt></ruby>` : `<span class="jp">${k}</span>`;
  return `<span class="term">${body}${f ? `<span class="tr"> (${f})</span>` : ''}</span>`;
};
T.R = s => {
  if (s == null) return '';
  return String(s)
    .replace(T.TERM_RE, (m, k, r, f) => T.term(k, r, f))
    .replace(/\[\[(\w+):([\w-]+)(?:\|([^\]]+))?\]\]/g, (m, t, id, l) => T.link(t, id, l));
};
/* Texte brut (sans furigana) — pour recherche et QCM */
T.plain = s => String(s ?? '').replace(T.TERM_RE, (m, k, r, f) => k + (f ? ` (${f})` : '')).replace(/\[\[(\w+):([\w-]+)(?:\|([^\]]+))?\]\]/g, (m, t, id, l) => l || id);
/* Extrait en phrases entières : on s’arrête entre deux phrases, jamais au milieu d’une phrase */
T.excerpt = (s, max) => {
  s = String(s ?? '').replace(/\s+/g, ' ').trim(); if (s.length <= max) return s;
  const parts = s.match(/.+?(?:[.!?](?:\s?[»”)\]]|["'])*(?=\s|$)|[。！？]|$)\s*/g) || [s]; let out = '';
  for (const p of parts) { if (out && (out + p).trim().length > max) break; out += p; }
  return out.trim();
};
T.kOnly = s => String(s ?? '').replace(T.TERM_RE, (m, k) => k);

/* Noms de séries : furigana automatique sur 系 / 形 */
T.tname = n => String(n).replace(/系$/, '<ruby>系<rt>けい</rt></ruby>').replace(/形$/, '<ruby>形<rt>がた</rt></ruby>');

T.link = (t, id, label) => {
  const D = T.data;
  const map = {
    t: ['sharyo/train', () => D.trains.find(x => x.id === id), x => T.tname(x.n)],
    l: ['rosen/line', () => D.lines.find(x => x.id === id), x => `<ruby>${x.n}<rt>${x.k}</rt></ruby>`],
    s: ['tori/spot', () => D.spots.find(x => x.id === id), x => x.n],
    v: ['nori/view', () => D.views.find(x => x.id === id), x => x.n],
    h: ['haisen/item', () => D.haisen.find(x => x.id === id), x => x.n],
    e: ['ekiben/item', () => D.ekiben.find(x => x.id === id), x => x.n],
    o: ['oto/sound', () => D.sounds.find(x => x.id === id), x => x.n],
  }[t];
  if (!map) return label || id;
  const obj = map[1]();
  return `<a href="#/${map[0]}/${id}">${label || (obj ? map[2](obj) : id)}</a>`;
};

/* ---------- Stockage local ---------- */
T.store = {
  get(k, d) { try { const v = localStorage.getItem('tetsu:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('tetsu:' + k, JSON.stringify(v)); } catch (e) { } },
};

T.toast = msg => {
  const t = $('#toast'); t.innerHTML = msg; t.classList.add('show');
  clearTimeout(T._tt); T._tt = setTimeout(() => t.classList.remove('show'), 2400);
};

T.h = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (i < vals.length ? (vals[i] ?? '') : ''), '');
T.yen = n => n ? '≈ ' + n.toLocaleString('fr-FR') + ' ¥' : '—';
T.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
T.pick = (a, n) => T.shuffle(a).slice(0, n);
T.norm = s => T.plain(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
T.stripHtml = html => { const d = new DOMParser().parseFromString(String(html || ''), 'text/html'); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };

/* ---------- API Wikimedia Commons (photos & sons), avec cache et file d'attente ---------- */
const API = 'https://commons.wikimedia.org/w/api.php';
let lastCall = 0, chain = Promise.resolve();
const memCache = new Map();
async function apiGet(params) {
  const url = API + '?' + new URLSearchParams({ format: 'json', origin: '*', ...params });
  if (memCache.has(url)) return memCache.get(url);
  let cache = null;
  try { cache = await caches.open('tetsu-api-v1'); const hit = await cache.match(url); if (hit) { const j = await hit.json(); if (Date.now() - (j._t || 0) < 14 * 864e5) { memCache.set(url, j); return j; } } } catch (e) { }
  const run = async () => {
    const wait = Math.max(0, lastCall + 350 - Date.now()); if (wait) await new Promise(r => setTimeout(r, wait));
    lastCall = Date.now();
    const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); j._t = Date.now();
    memCache.set(url, j);
    try { cache && await cache.put(url, new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json' } })); } catch (e) { }
    return j;
  };
  const p = chain.then(run, run); chain = p.catch(() => { }); return p;
}
const META = 'ImageDescription|Artist|LicenseShortName|DateTimeOriginal|GPSLatitude|GPSLongitude|ObjectName';
function toPhoto(p) {
  const ii = (p.imageinfo || [])[0]; if (!ii) return null;
  const m = ii.extmetadata || {}; const g = k => m[k] ? m[k].value : '';
  return {
    title: p.title, page: ii.descriptionurl, thumb: ii.thumburl || ii.url, big: (ii.responsiveUrls && ii.responsiveUrls['2']) || ii.thumburl || ii.url,
    desc: T.stripHtml(g('ImageDescription')) || p.title.replace(/^File:/, '').replace(/\.\w+$/, ''),
    date: T.stripHtml(g('DateTimeOriginal')).slice(0, 16), artist: T.stripHtml(g('Artist')), lic: g('LicenseShortName'),
    lat: parseFloat(g('GPSLatitude')) || null, lng: parseFloat(g('GPSLongitude')) || null, idx: p.index || 0,
  };
}
T.photos = async (query, n = 6) => {
  const b = T.media && T.media.photos[query]; /* résultats intégrés à l’app (js/data/media.js) : disponibles hors ligne */
  if (b && b.length) return b.slice(0, n).map(p => ({ ...p }));
  const j = await apiGet({ action: 'query', generator: 'search', gsrsearch: query + ' filetype:bitmap', gsrnamespace: 6, gsrlimit: Math.min(24, n * 3), prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: 640, iiextmetadatafilter: META });
  let list = Object.values((j.query || {}).pages || {}).map(toPhoto).filter(Boolean).sort((a, b) => a.idx - b.idx);
  /* doublons (séries de photos à légende identique) */
  const seen = new Set(); list = list.filter(p => { const k = p.desc.toLowerCase().slice(0, 80); if (seen.has(k)) return false; seen.add(k); return true; });
  /* pertinence : le numéro de série demandé (0, E5, N700S, 923…) doit apparaître dans le titre ou la légende */
  const tok = (query.match(/(?:^|\s)([A-Za-z]{0,4}\d+[A-Za-z]?)(?=\s|$)/) || [])[1];
  if (tok) {
    const re = new RegExp('(^|[^A-Za-z0-9])' + tok.replace(/[^A-Za-z0-9]/g, '') + '([^A-Za-z0-9]|$)', 'i');
    const ok = list.filter(p => re.test(p.title.replace(/^File:/, '').replace(/[_-]/g, ' ') + ' ' + p.desc));
    list = ok.length >= 2 ? ok : ok.concat(list.filter(p => !ok.includes(p)));
  }
  return T.localize(list.slice(0, n));
};
function toSound(p) {
  const v = (p.videoinfo || [])[0]; if (!v) return null;
  const mp3 = (v.derivatives || []).find(d => /mpeg/.test(d.type));
  const m = v.extmetadata || {};
  return { title: p.title.replace(/^File:/, ''), page: v.descriptionurl, src: mp3 ? mp3.src : v.url, desc: T.stripHtml((m.ImageDescription || {}).value || ''), artist: T.stripHtml((m.Artist || {}).value || ''), lic: (m.LicenseShortName || {}).value || '', missing: false };
}
T.soundFiles = async titles => {
  if (!titles.length) return [];
  const j = await apiGet({ action: 'query', titles: titles.map(t => 'File:' + t).join('|'), prop: 'videoinfo', viprop: 'url|derivatives|extmetadata' });
  return Object.values((j.query || {}).pages || {}).filter(p => !p.missing).map(toSound).filter(Boolean);
};
T.soundSearch = async (q, n = 6) => {
  const j = await apiGet({ action: 'query', generator: 'search', gsrsearch: q + ' filetype:audio', gsrnamespace: 6, gsrlimit: n, prop: 'videoinfo', viprop: 'url|derivatives|extmetadata' });
  return Object.values((j.query || {}).pages || {}).sort((a, b) => a.index - b.index).map(toSound).filter(Boolean);
};


/* ---------- Traduction automatique en français (textes Commons / OSM) ---------- */
const trMem = new Map(); let trActive = 0; const trWait = [];
const trSlot = () => trActive < 4 ? (trActive++, Promise.resolve()) : new Promise(r => trWait.push(r)).then(() => { trActive++; });
const trFree = () => { trActive--; const n = trWait.shift(); n && n(); };
const isJa = t => /[\u3040-\u30ff]/.test(t) || (/[\u4e00-\u9fff]/.test(t) && !/[a-z]{3}/i.test(t));
async function trFetch(text) {
  try {
    const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=fr&dt=t&q=' + encodeURIComponent(text));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    return { fr: (j[0] || []).map(x => x && x[0]).join('').trim(), lang: j[2] || (isJa(text) ? 'ja' : 'en') };
  } catch (e) { /* secours : MyMemory */
    const lang = isJa(text) ? 'ja' : 'en';
    const r = await fetch('https://api.mymemory.translated.net/get?langpair=' + lang + '|fr&q=' + encodeURIComponent(T.excerpt(text, 480)));
    const j = await r.json(); const fr = j && j.responseData && j.responseData.translatedText;
    if (!fr || j.responseStatus != 200) throw new Error('traduction indisponible');
    return { fr, lang };
  }
}
/* Renvoie { fr, lang } ; en cas d’échec, le texte d’origine */
T.translate = async raw => {
  const text = T.excerpt(raw, 1200);
  if (!text || !/[a-z\u3040-\u9fff]/i.test(text)) return { fr: text, lang: 'fr' };
  if (trMem.has(text)) return trMem.get(text);
  const key = 'https://tetsu.local/tr?q=' + encodeURIComponent(text);
  let cache = null;
  try { cache = await caches.open('tetsu-api-v1'); const hit = await cache.match(key); if (hit) { const v = await hit.json(); trMem.set(text, v); return v; } } catch (e) { }
  await trSlot();
  try {
    const v = await trFetch(text); trMem.set(text, v);
    try { cache && await cache.put(key, new Response(JSON.stringify(v), { headers: { 'Content-Type': 'application/json' } })); } catch (e) { }
    return v;
  } catch (e) { return { fr: text, lang: '', failed: true }; }
  finally { trFree(); }
};
/* Crédits et licences : formules anglaises courantes de Commons */
T.credit = a => String(a || '').replace(/\s+/g, ' ').trim()
  .replace(/\s*\((?:talk|トーク)\s*[/|·]\s*contrib[^)]*\)/gi, '').replace(/^Photo(?:graph)? taken by /i, '').replace(/\.$/, '')
  .replace(/\s+This photo was taken with .*$/i, '').replace(/\s+and thanks for looking$/i, '').replace(/ on Flickr$/i, ' (Flickr)')
  .replace(/\s*\(?at (?:jawiki|ja\.wikipedia)\)?$/i, ' (mis en ligne sur Wikipedia japonais)')
  .replace(/^(.+?) from (.+)$/i, (m, u, p) => `${u} (${p.replace(/\bJAPAN\b|\bJapan\b/g, 'Japon').replace(/\bUK\b/g, 'Royaume-Uni').replace(/\bSouth Korea\b/g, 'Corée du Sud').replace(/\bIndia\b/g, 'Inde').replace(/\bIndonesia\b/g, 'Indonésie').replace(/\bprefecture\b/gi, 'préfecture').replace(/\bPrefecture\b/g, 'préfecture')})`)
  .replace(/^(?:The original uploader was )?(.+?) at (?:the )?(\w+) Wikipedia\.?.*$/i, (m, u, l) => `${u} (mis en ligne sur Wikipedia ${({ Japanese: 'japonais', English: 'anglais', French: 'français', German: 'allemand', Chinese: 'chinois' })[l] || l})`)
  .replace(/^Own work.*$/i, 'œuvre personnelle').replace(/^Unknown author.*$/i, 'auteur inconnu').replace(/^Unknown$/i, 'inconnu')
  .replace(/^(?:Photo(?:graph)? )?by /i, '').replace(/\bderivative work:?/i, 'œuvre dérivée :');
T.licence = l => String(l || '').replace(/^Public domain$/i, 'Domaine public').replace(/^Attribution$/i, 'Attribution (citer l’auteur)');
/* Localise une liste de médias : desc (et titre des sons) en français, original japonais conservé */
const withTimeout = (p, ms, fb) => Promise.race([p, new Promise(r => setTimeout(() => r(fb), ms))]);
T.localize = async (list, fields = ['desc']) => {
  await withTimeout(Promise.all(list.map(async m => {
    m.artist = T.credit(m.artist); m.lic = T.licence(m.lic);
    if (/(and|the|thanks|for|from|with|courtesy|of|uploaded|work|photo)/i.test(m.artist)) { const v = await T.translate(m.artist); if (!v.failed) m.artist = v.fr; }
    for (const f of fields) {
      if (!m[f]) continue;
      const v = await T.translate(m[f]);
      if (v.lang === 'ja' && f === 'desc') m.ja = m[f];
      if (!v.failed) m[f] = v.fr;
    }
  })), T.trTimeout || 6000, null);
  return list;
};

/* Galerie : insère des photos Commons dans un élément */
T.gallery = async (el, query, n = 6, opts = {}) => {
  if (!el) return;
  el.innerHTML = `<div class="gallery">${'<div class="skel"></div>'.repeat(Math.min(n, 4))}</div>`;
  if (!navigator.onLine && !(T.media && T.media.photos[query])) { el.innerHTML = '<p class="muted small">Hors ligne : les photos se chargeront à la prochaine connexion.</p>'; return; }
  try {
    const ph = await T.photos(query, n);
    if (!ph.length) { el.innerHTML = `<p class="muted small">Aucune photo trouvée automatiquement. <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special:MediaSearch&type=image">Chercher sur Wikimedia Commons ↗</a></p>`; return; }
    T._ph = T._ph || {}; const key = 'g' + Math.random().toString(36).slice(2, 8); T._ph[key] = ph;
    el.innerHTML = `<div class="gallery">${ph.map((p, i) => `<figure class="ph"><button data-ph="${key}:${i}" aria-label="Agrandir"><img loading="lazy" src="${esc(T.thumbAt(p.thumb, navigator.onLine ? 500 : 330))}" data-alt="${esc(T.thumbAt(p.thumb, 330))}" alt="${esc(p.desc)}" onerror="T.noImg(this)"></button>
      <figcaption><div class="d">${esc(T.excerpt(p.desc, 220))}</div>${p.ja ? `<div class="ja">${esc(T.excerpt(p.ja, 120))}</div>` : ''}
      ${p.lat ? `<div class="loc">📍 <a href="#" data-geo="${p.lat},${p.lng}" data-t="${esc(T.excerpt(p.desc, 120))}">Lieu de prise de vue</a> <span class="muted">(${p.lat.toFixed(3)}, ${p.lng.toFixed(3)})</span></div>` : '<div class="muted">📍 Lieu : voir description</div>'}
      ${p.date ? `<div>🕒 ${esc(p.date)}</div>` : ''}<div>© ${esc(p.artist || 'auteur inconnu')} · ${esc(p.lic)} · <a href="${esc(p.page)}" target="_blank" rel="noopener">Commons</a></div></figcaption></figure>`).join('')}</div>
      <p class="muted small">Photos libres issues de <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special:MediaSearch&type=image">Wikimedia Commons</a> (recherche « ${esc(query)} »). Le lieu provient des coordonnées GPS de la photo quand elles existent.</p>`;
  } catch (e) {
    el.innerHTML = `<p class="muted small">Impossible de charger les photos (${esc(e.message)}). <a href="#" onclick="return T.retry(this)">Réessayer</a></p>`;
    el.dataset.q = query; el.dataset.n = n;
  }
};
T.retry = a => { const el = a.closest('[data-q]'); T.gallery(el, el.dataset.q, +el.dataset.n); return false; };

/* Lecteur de sons */
T.soundList = async (el, files = [], q = '') => {
  el.innerHTML = '<div class="skel" style="min-height:60px"></div>';
  try {
    const b = T.media && T.media.sounds[el.dataset.sid]; let list;
    if (b && b.length) list = b.map(s => ({ ...s }));
    else {
      list = await T.soundFiles(files);
      if (list.length < 2 && q) { const more = await T.soundSearch(q, 4); list = list.concat(more.filter(m => !list.some(l => l.title === m.title))); }
      list = list.map(x => ({ ...x, name: x.title.replace(/\.\w+$/, '').replace(/_/g, ' ') }));
      await T.localize(list, ['desc', 'name']);
    }
    if (!list.length) { el.innerHTML = '<p class="muted small">Pas d’extrait libre disponible sur Commons pour ce son : écoutez-le via le lien YouTube.</p>'; return; }
    /* titre = description traduite (le nom de fichier Commons n’est souvent qu’un code en anglais) */
    el.innerHTML = list.slice(0, 5).map(s => `<div class="snd card"><div class="small"><b>${esc(T.excerpt(s.desc || s.name, 260))}</b>${s.ko > 10240 ? ` <span class="muted">(enregistrement long, ${Math.round(s.ko / 1024)} Mo)</span>` : ''}</div>
      ${s.ja ? `<div class="small muted jp">${esc(T.excerpt(s.ja, 200))}</div>` : ''}
      <audio controls preload="none" src="${esc(s.src)}"></audio>
      <div class="small muted">© ${esc(s.artist || 'auteur inconnu')} · ${esc(s.lic)} · <a href="${esc(s.page)}" target="_blank" rel="noopener">Commons</a></div></div>`).join('');
    $$('audio', el).forEach(a => { a.addEventListener('play', () => { T.collectSilently('oto-heard', el.dataset.sid); }); T.offlineAudio(a); });
  } catch (e) { el.innerHTML = `<p class="muted small">Chargement impossible (${esc(e.message)}).</p>`; }
};

/* ---------- Hors ligne : photos et sons téléchargés (cache « tetsu-pack ») ---------- */
/* Vignette Wikimedia à une largeur standard (330 = version téléchargée pour le hors ligne, 500 = affichage en ligne) */
T.thumbAt = (u, w) => String(u || '').replace(/\/\d+px-/, `/${w}px-`);
T.PACK_KO = { photo: 33, sound: 400 };
T.cached = async url => { try { return await caches.match(url, { ignoreVary: true }); } catch (e) { return null; } };
/* Image introuvable (hors ligne, non téléchargée) : essaie la vignette, sinon un encadré explicatif */
T.noImg = img => {
  if (img.dataset.alt && img.src !== img.dataset.alt) { img.src = img.dataset.alt; img.dataset.alt = ''; return; }
  const d = document.createElement('div'); d.className = 'noimg'; d.textContent = navigator.onLine ? '📷 Photo indisponible' : '📷 Photo visible avec une connexion (ou après téléchargement dans les Réglages)';
  img.replaceWith(d);
};
/* Son téléchargé : lu depuis l’appareil */
T.offlineAudio = async a => {
  const hit = await T.cached(a.getAttribute('src'));
  if (hit) a.src = URL.createObjectURL(await hit.blob());
  else if (!navigator.onLine) a.insertAdjacentHTML('afterend', '<div class="small muted">🔇 Son disponible avec une connexion (ou après téléchargement dans les Réglages).</div>');
};
/* Liste des fichiers du pack hors ligne */
T.packUrls = sounds => {
  const s = new Set(), M = T.media || { photos: {}, sounds: {} };
  Object.values(M.photos).forEach(l => l.forEach(p => s.add(T.thumbAt(p.thumb, 330))));
  if (sounds) T.packSounds().forEach(x => s.add(x.src));
  return [...s];
};
/* Sons du pack : les enregistrements de trajets complets (plus de 10 Mo) restent en ligne */
T.packSounds = (big = false) => { const m = new Map(); Object.values((T.media || {}).sounds || {}).forEach(l => l.forEach(x => { if (big === ((x.ko || 0) > 10240)) m.set(x.src, x); })); return [...m.values()]; };
T.pack = { run: false, stop: false };
T.downloadPack = async (sounds, onProgress) => {
  if (T.pack.run) return; T.pack.run = true; T.pack.stop = false;
  try { navigator.storage && navigator.storage.persist && await navigator.storage.persist(); } catch (e) { }
  const c = await caches.open('tetsu-pack'), urls = T.packUrls(sounds), want = new Set(T.packUrls(true));
  for (const r of await c.keys()) if (!want.has(r.url)) await c.delete(r); /* anciens fichiers qui ne servent plus */
  const have = new Set((await c.keys()).map(r => r.url)), todo = urls.filter(u => !have.has(u));
  const st = { done: urls.length - todo.length, total: urls.length, bytes: 0, fail: 0 }; onProgress(st);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const worker = async () => {
    while (todo.length && !T.pack.stop) {
      const u = todo.shift();
      for (let k = 0; k < 5; k++) {
        try {
          const r = await fetch(u, { mode: 'cors' });
          if (r.status === 429 || r.status === 503) { await sleep(3000 * 2 ** k); continue; }
          if (!r.ok) throw new Error('HTTP ' + r.status);
          const b = await r.blob(); st.bytes += b.size;
          await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })); break;
        } catch (e) { if (k === 4 || !navigator.onLine) { st.fail++; break; } await sleep(1500); }
      }
      st.done++; onProgress(st);
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  T.pack.run = false; onProgress({ ...st, end: true });
};
T.packStatus = async () => {
  try {
    const c = await caches.open('tetsu-pack'), have = new Set((await c.keys()).map(r => r.url));
    const ph = T.packUrls(false), sn = T.packUrls(true).filter(u => !ph.includes(u));
    return { photos: ph.filter(u => have.has(u)).length, nPhotos: ph.length, sounds: sn.filter(u => have.has(u)).length, nSounds: sn.length };
  } catch (e) { return null; }
};

/* ---------- Leaflet (chargé à la demande) ---------- */
T.leaflet = () => T._lf || (T._lf = new Promise((res, rej) => {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
  const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; s.onload = () => res(window.L); s.onerror = () => { T._lf = null; rej(new Error('Leaflet indisponible (hors ligne ?)')); }; document.head.appendChild(s);
}));
T.makeMap = async (el, opts = {}) => {
  const L = await T.leaflet();
  const map = L.map(el, { zoomControl: true, attributionControl: true, preferCanvas: true }).setView(opts.center || [36.2, 137.8], opts.zoom || 5);
  const gsi = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイル</a>' });
  const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' });
  const photo = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg', { maxZoom: 18, attribution: '地理院タイル（写真）' });
  const orm = L.tileLayer('https://tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', { maxZoom: 19, opacity: opts.ormOpacity ?? .85, attribution: '<a href="https://www.openrailwaymap.org" target="_blank">OpenRailwayMap</a> (CC-BY-SA)' });
  gsi.addTo(map); if (opts.orm !== false) orm.addTo(map);
  L.control.layers({ '地図 (GSI, en japonais)': gsi, 'OpenStreetMap': osm, '航空写真 (photo aérienne)': photo }, { '全鉄道網 (réseau ferré complet, OpenRailwayMap)': orm }, { collapsed: true }).addTo(map);
  setTimeout(() => map.invalidateSize(), 80);
  el._map = map;
  return { L, map };
};
T.mapModal = async (lat, lng, title) => {
  T.modal(`<h3 style="margin-top:0">📍 ${esc(title || 'Lieu')}</h3><div id="mm" class="map sm" style="height:60vh"></div><p class="small muted">${lat.toFixed(5)}, ${lng.toFixed(5)} · <a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lat},${lng}">Google Maps ↗</a> · <a target="_blank" rel="noopener" href="https://maps.gsi.go.jp/#16/${lat}/${lng}/">地理院地図 ↗</a></p>`);
  try { const { L, map } = await T.makeMap($('#mm'), { center: [lat, lng], zoom: 15 }); L.marker([lat, lng]).addTo(map); } catch (e) { $('#mm').innerHTML = esc(e.message); }
};

/* ---------- Modal ---------- */
T.modal = html => {
  const m = $('#modal'); m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><button class="close" aria-label="Fermer">✕</button>${html}</div>`; m.hidden = false;
  m.querySelector('.close').focus();
};
T.closeModal = () => { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; };
document.addEventListener('click', e => {
  const m = $('#modal');
  if (e.target === m || e.target.closest('.modal .close')) { T.closeModal(); return; }
  const ph = e.target.closest('[data-ph]');
  if (ph) { const [k, i] = ph.dataset.ph.split(':'); const p = T._ph[k][+i]; T.modal(`<img src="${esc(navigator.onLine ? p.big : T.thumbAt(p.thumb, 330))}" data-alt="${esc(T.thumbAt(p.thumb, 330))}" alt="${esc(p.desc)}" onerror="T.noImg(this)"><p>${esc(p.desc)}</p>${p.ja ? `<p class="small muted">Texte d’origine : <span class="jp">${esc(p.ja)}</span></p>` : ''}<p class="small muted">${p.date ? '🕒 ' + esc(p.date) + ' · ' : ''}© ${esc(p.artist)} · ${esc(p.lic)} · <a href="${esc(p.page)}" target="_blank" rel="noopener">Voir sur Commons</a>${p.lat ? ` · <a href="#" data-geo="${p.lat},${p.lng}" data-t="${esc(T.excerpt(p.desc, 120))}">📍 Lieu de prise de vue</a>` : ''}</p>`); return; }
  const g = e.target.closest('[data-geo]');
  if (g) { e.preventDefault(); const [a, b] = g.dataset.geo.split(',').map(Number); T.mapModal(a, b, g.dataset.t); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) T.closeModal(); });

/* ---------- Position du soleil (algorithme de type SunCalc) ---------- */
T.sun = (date, lat, lng) => {
  const rad = Math.PI / 180, d = date.valueOf() / 864e5 - 0.5 + 2440588 - 2451545;
  const M = rad * (357.5291 + 0.98560028 * d);
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI, e = rad * 23.4397;
  const dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const lw = rad * -lng, phi = rad * lat, H = rad * (280.16 + 360.9856235 * d) - lw - ra;
  const el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { el: el / rad, az: (az / rad + 180 + 360) % 360 };
};
/* Qualité de lumière pour un photographe regardant vers `face` (azimut en degrés) */
T.light = (sun, face) => {
  if (sun.el < 2) return 'n';
  const behind = (face + 180) % 360; let diff = Math.abs(sun.az - behind); if (diff > 180) diff = 360 - diff;
  return diff < 55 ? 'j' : diff > 125 ? 'g' : 's';
};
T.dir = az => ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(az / 45) % 8];
