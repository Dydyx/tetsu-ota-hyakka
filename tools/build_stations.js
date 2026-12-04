/* Génère js/data/stations.js : liste complète et ordonnée des gares des lignes
   qui n'ont pas de gares saisies à la main, depuis Wikidata (CC0).
   Usage : node tools/build_stations.js [--refresh] [id …]
   - Ligne trouvée par l'article de Wikipédia japonais : champ `wd` de la ligne, sinon son nom `n`.
   - Gares = éléments avec P81 (ligne) sans date de fin, coordonnées P625, lecture P1814.
   - Ordre : chaîne des gares adjacentes P197 (qualifiée par la ligne) ; à défaut, plus proche voisin.
   Le cache tools/cache/wd-stations.json évite de réinterroger Wikidata (--refresh pour forcer). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const CACHE = path.join(__dirname, 'cache', 'wd-stations.json');
const OUT = path.join(ROOT, 'js', 'data', 'stations.js');
const UA = 'tetsu-ota-hyakka-build/1.0 (static encyclopedia app)';

/* --- charge les données de l'application (mêmes fichiers que index.html, sauf stations.js) --- */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/src="(js\/data\/[^"]+)"/g)].map(m => m[1]).filter(f => !/stations|furi|media/.test(f));
const ctx = { T: { data: {} }, console, window: {} }; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const lines = ctx.T.data.lines;

const args = process.argv.slice(2), refresh = args.includes('--refresh'), only = args.filter(a => !a.startsWith('--'));
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const sleep = ms => new Promise(r => setTimeout(r, ms));

const query = title => `SELECT ?st ?stLabel ?kana ?coord ?adj ?jt WHERE {
  ?art schema:about ?l ; schema:isPartOf <https://ja.wikipedia.org/> ; schema:name ${JSON.stringify(title)}@ja .
  ?st p:P81 ?s81 . ?s81 ps:P81 ?l . FILTER NOT EXISTS { ?s81 pq:P582 [] }
  ?st wdt:P625 ?coord .
  FILTER NOT EXISTS { ?st wdt:P576 [] } FILTER NOT EXISTS { ?st wdt:P3999 [] }
  OPTIONAL { ?st wdt:P1814 ?kana }
  OPTIONAL { ?sa schema:about ?st ; schema:isPartOf <https://ja.wikipedia.org/> ; schema:name ?jt }
  OPTIONAL { ?st p:P197 ?ps . ?ps ps:P197 ?adj . OPTIONAL { ?ps pq:P81 ?al } FILTER(!BOUND(?al) || ?al = ?l) }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "ja,en". }
}`;

async function fetchRaw(title) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query(title)), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' } });
    if (r.status === 429 || r.status >= 500) { await sleep(5000 * (i + 1)); continue; }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return (await r.json()).results.bindings.map(b => ({ id: b.st.value.split('/').pop(), n: b.stLabel.value, k: b.kana && b.kana.value, c: b.coord.value, adj: b.adj && b.adj.value.split('/').pop(), jt: b.jt && b.jt.value }));
  }
  throw new Error('Wikidata indisponible');
}

const cleanName = n => n.replace(/[（(][^）)]*[）)]/g, '').replace(/駅$/, '').trim();
const cleanKana = k => (k || '').replace(/[（(][^）)]*[）)]/g, '').replace(/\s/g, '').replace(/えき$/, '');
const NOT_PAX = /(信号場|信号所|操車場|乗降場|仮駅)$/;
const dist = (a, b) => Math.hypot(a.lat - b.lat, (a.lng - b.lng) * Math.cos(a.lat * Math.PI / 180));

function order(rows, freight) {
  const m = new Map();
  for (const r of rows) {
    const name = r.n.replace(/[（(][^）)]*[）)]/g, '');
    if (NOT_PAX.test(name) || (!freight && /貨物駅$/.test(name))) continue;
    const pt = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(r.c); if (!pt) continue;
    const e = m.get(r.id) || { id: r.id, n: cleanName(r.n), k: cleanKana(r.k || KANA[r.jt]), lat: +pt[2], lng: +pt[1], adj: new Set() };
    if (r.adj) e.adj.add(r.adj); m.set(r.id, e);
  }
  // fusionne les doublons de nom (même gare, plusieurs éléments) : garde le premier
  const byName = new Map(); for (const e of m.values()) if (!byName.has(e.n)) byName.set(e.n, e); else { const k = byName.get(e.n); e.adj.forEach(a => k.adj.add(a)); m.delete(e.id); for (const x of m.values()) if (x.adj.delete(e.id)) x.adj.add(k.id); }
  const S = [...m.values()]; if (S.length < 2) return S.map(e => [e.n, e.k, +e.lat.toFixed(4), +e.lng.toFixed(4)]);
  const g = new Map(S.map(e => [e.id, new Set()]));
  for (const e of S) for (const a of e.adj) if (g.has(a) && a !== e.id) { g.get(e.id).add(a); g.get(a).add(e.id); }
  const far = (start, seen) => { const prev = new Map([[start, null]]), q = [start]; let last = start; while (q.length) { const x = q.shift(); last = x; for (const y of g.get(x)) if (!prev.has(y) && !seen.has(y)) { prev.set(y, x); q.push(y); } } const p = []; for (let x = last; x; x = prev.get(x)) p.push(x); return p; };
  const out = [], seen = new Set(), idx = new Map();
  const push = (id, br) => { const e = m.get(id), row = [e.n, e.k, +e.lat.toFixed(4), +e.lng.toFixed(4)]; if (br) row.push(br); idx.set(id, out.length); out.push(row); seen.add(id); };
  // composante principale : diamètre (plus long chemin) de la plus grande composante
  const comps = []; { const vis = new Set(); for (const e of S) if (!vis.has(e.id)) { const c = []; const q = [e.id]; vis.add(e.id); while (q.length) { const x = q.shift(); c.push(x); for (const y of g.get(x)) if (!vis.has(y)) { vis.add(y); q.push(y); } } comps.push(c); } }
  comps.sort((a, b) => b.length - a.length);
  for (const c of comps) {
    if (c.length === 1 && out.length) continue; // isolées : traitées plus bas
    const a = far(c[0], seen).at(0), path = far(a, seen).reverse();
    path.forEach((id, i) => push(id, i === 0 && out.length ? -1 : 0));
    // embranchements : tant qu'il reste des gares de la composante, part d'une gare déjà placée
    let grew = true;
    while (grew) { grew = false;
      for (const id of [...seen]) for (const y of g.get(id)) if (!seen.has(y)) {
        const p = far(y, seen).reverse(); // chemin le plus long partant de y
        p.forEach((pid, i) => push(pid, i === 0 ? idx.get(id) + 1 : 0)); grew = true;
      }
    }
  }
  // gares sans adjacence : insérées au plus proche (milieu de chaîne si possible)
  for (const e of S) if (!seen.has(e.id)) {
    if (!out.length) { push(e.id); continue; }
    let best = 0, bd = Infinity; out.forEach((r, i) => { const d = dist(e, { lat: r[2], lng: r[3] }); if (d < bd) { bd = d; best = i; } });
    const row = [e.n, e.k, +e.lat.toFixed(4), +e.lng.toFixed(4)];
    // place après la plus proche si cela raccourcit le tracé, sinon avant
    const nx = out[best + 1], pv = out[best - 1];
    const at = !nx ? best + 1 : !pv ? (dist(e, { lat: nx[2], lng: nx[3] }) < dist({ lat: out[best][2], lng: out[best][3] }, { lat: nx[2], lng: nx[3] }) ? best + 1 : best) : (dist(e, { lat: nx[2], lng: nx[3] }) < dist(e, { lat: pv[2], lng: pv[3] }) ? best + 1 : best);
    out.splice(at, 0, row); seen.add(e.id);
    // les index de raccordement décalés
    out.forEach(r => { if (r[4] > at) r[4]++; });
  }
  return out;
}

/* Lectures manquantes : première phrase de l'article de Wikipédia japonais « X駅（Xえき）は… » */
const KCACHE = path.join(__dirname, 'cache', 'jawiki-kana.json');
const KANA = fs.existsSync(KCACHE) ? JSON.parse(fs.readFileSync(KCACHE, 'utf8')) : {};
async function fillKana(titles) {
  const need = [...new Set(titles)].filter(t => t && !(t in KANA));
  for (let i = 0; i < need.length; i += 20) {
    const batch = need.slice(i, i + 20);
    const u = 'https://ja.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro=1&explaintext=1&exsentences=1&exlimit=20&redirects=1&titles=' + encodeURIComponent(batch.join('|'));
    try {
      const j = await (await fetch(u, { headers: { 'User-Agent': UA } })).json();
      const back = {}; for (const r of (j.query.redirects || []).concat(j.query.normalized || [])) back[r.to] = r.from;
      for (const p of Object.values(j.query.pages || {})) {
        const m = /^[^（(]*[（(]\s*([ぁ-ゖァ-ヺー・ゝゞ\s]+?)\s*[、,）)]/.exec(p.extract || '');
        KANA[back[p.title] || p.title] = m ? m[1].replace(/\s/g, '') : '';
      }
      for (const t of batch) if (!(t in KANA)) KANA[t] = '';
    } catch (e) { console.error('! jawiki', e.message); }
    await sleep(300);
  }
}

(async () => {
  const todo = lines.filter(l => (only.length ? only.includes(l.id) : l.st.length < 2));
  const res = {}, miss = [];
  for (const l of todo) {
    const titles = [].concat(l.wd || l.n);
    let rows = [];
    for (const t of titles) {
      if (refresh || !cache[t]) { try { cache[t] = await fetchRaw(t); } catch (e) { console.error('!', l.id, t, e.message); cache[t] = null; } await sleep(400); }
      rows = rows.concat(cache[t] || []);
    }
    await fillKana(rows.filter(r => !r.k).map(r => r.jt));
    let st = order(rows, l.type === 'fret');
    if (l.cut) { // tronçon d'une ligne plus longue : garde les gares entre les deux extrémités
      const a = st.findIndex(s => s[0] === l.cut[0]), b = st.findIndex(s => s[0] === l.cut[1]);
      if (a < 0 || b < 0) console.log('   cut introuvable', l.id, l.cut.join('–'), a, b);
      else { st = (a <= b ? st.slice(a, b + 1) : st.slice(b, a + 1).reverse()).map(s => s.slice(0, 4)); }
    }
    if (st.length >= 2) { res[l.id] = st; console.log('ok', l.id, titles.join('+'), st.length); }
    else { miss.push(`${l.id} (${titles.join('+')})`); console.log('--', l.id, titles.join('+'), st.length); }
  }
  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  fs.writeFileSync(CACHE, JSON.stringify(cache));
  fs.writeFileSync(KCACHE, JSON.stringify(KANA));
  const noK = Object.values(res).flat().filter(s => !s[1]).map(s => s[0]);
  if (noK.length) console.log(`${noK.length} gares sans lecture : ${noK.slice(0, 40).join(' ')}`);
  const prev = fs.existsSync(OUT) && only.length ? JSON.parse(fs.readFileSync(OUT, 'utf8').replace(/^[^{]*/, '').replace(/\);\s*$/, '')) : {};
  const all = Object.assign(prev, res);
  fs.writeFileSync(OUT, `/* Gares complètes des lignes (ordre, lecture, position) — source : Wikidata (CC0), généré par tools/build_stations.js. Ne pas modifier à la main. */\nT.addSt(${JSON.stringify(all).replace(/\],\[/g, '],\n[').replace(/":\[/g, '":\n[')});\n`);
  console.log(`\n${Object.keys(res).length} lignes avec gares, ${miss.length} sans résultat :\n` + miss.join('\n'));
})();
