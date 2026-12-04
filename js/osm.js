'use strict';
/* Identification des voies ferrées autour d’un point (données OpenStreetMap).
   1) deux serveurs Overpass en parallèle ; 2) si aucun ne répond vite, l’API officielle d’OpenStreetMap. */
(() => {
const RAIL = /^(rail|subway|light_rail|narrow_gauge|monorail|tram|funicular|abandoned|disused|preserved|construction)$/;
const ROUTE = /^(train|subway|light_rail|monorail|tram|railway|funicular)$/;
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];
const cache = new Map();

const timed = (url, opts, ms) => { const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms); return fetch(url, { ...opts, signal: ac.signal }).finally(() => clearTimeout(t)); };

async function overpass(ep, lat, lng) {
  const q = `[out:json][timeout:10];way(around:80,${lat},${lng})[railway];out tags 40;rel(bw)[route];out tags 30;`;
  const r = await timed(ep, { method: 'POST', body: 'data=' + encodeURIComponent(q), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }, 9000);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const j = JSON.parse(await r.text()); // un serveur surchargé renvoie du HTML : JSON.parse échoue
  if (!Array.isArray(j.elements)) throw new Error('réponse invalide');
  return { ways: j.elements.filter(e => e.type === 'way').map(e => e.tags || {}), rels: j.elements.filter(e => e.type === 'relation').map(e => e.tags || {}) };
}

async function osmApi(lat, lng) {
  const d = 0.0012, bbox = [lng - d, lat - d, lng + d, lat + d].map(x => x.toFixed(5)).join(',');
  const r = await timed('https://api.openstreetmap.org/api/0.6/map.json?bbox=' + bbox, {}, 15000);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const j = await r.json(), nodes = new Map();
  j.elements.forEach(e => e.type === 'node' && nodes.set(e.id, e));
  const kx = Math.cos(lat * Math.PI / 180) * 111320, ky = 110540;
  const P = n => [(n.lon - lng) * kx, (n.lat - lat) * ky];
  const segDist = (a, b) => { const [ax, ay] = P(a), [bx, by] = P(b), dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy; const t = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0; return Math.hypot(ax + t * dx, ay + t * dy); };
  const near = new Set(), ways = [];
  j.elements.forEach(w => {
    if (w.type !== 'way' || !w.tags || !RAIL.test(w.tags.railway || '')) return;
    let m = Infinity; for (let i = 1; i < w.nodes.length; i++) { const a = nodes.get(w.nodes[i - 1]), b = nodes.get(w.nodes[i]); if (a && b) m = Math.min(m, segDist(a, b)); }
    if (m < 80) { near.add(w.id); ways.push(w.tags); }
  });
  const rels = j.elements.filter(e => e.type === 'relation' && e.tags && e.tags.route && (e.members || []).some(m => m.type === 'way' && near.has(m.ref))).map(e => e.tags);
  return { ways, rels };
}

T.identifyRail = (lat, lng) => {
  const key = lat.toFixed(4) + ',' + lng.toFixed(4);
  if (cache.has(key)) return Promise.resolve(cache.get(key));
  return new Promise((resolve, reject) => {
    let done = false, pending = 0, apiStarted = false;
    const ok = v => { if (done) return; done = true; cache.set(key, v); resolve(v); };
    const startApi = () => { if (apiStarted || done) return; apiStarted = true; run(osmApi(lat, lng)); };
    const fail = () => { pending--; if (done) return; if (!apiStarted) startApi(); else if (!pending) reject(new Error('OSM indisponible')); };
    const run = p => { pending++; p.then(ok, fail); };
    OVERPASS.forEach(ep => run(overpass(ep, lat, lng)));
    setTimeout(startApi, 3000);
  });
};

const TYPES = { rail: 'voie ferrée', subway: 'métro', light_rail: 'métro léger', narrow_gauge: 'voie étroite', monorail: 'monorail', tram: 'tramway', funicular: 'funiculaire', abandoned: 'voie abandonnée (廃線)', disused: 'voie désaffectée', preserved: 'voie préservée', construction: 'en construction' };
const USAGE = { main: 'ligne principale', branch: 'ligne secondaire', industrial: 'voie industrielle', tourism: 'ligne touristique', military: 'militaire', freight: 'fret' };
const ROUTES = { train: 'service ferroviaire', subway: 'métro', light_rail: 'métro léger', monorail: 'monorail', tram: 'tramway', railway: 'ligne', funicular: 'funiculaire' };
/* Nom anglais OSM → français (« Keihin-Tohoku Line » → « ligne Keihin-Tohoku ») */
const frName = t => {
  const en = t['name:fr'] || t['name:en'] || ''; if (!en || t['name:fr']) return en;
  const f = en.replace(/^(.+) Main Line$/, 'ligne principale $1').replace(/^(.+) Loop Line$/, 'ligne circulaire $1').replace(/^(.+) Branch Line$/, 'embranchement $1')
    .replace(/^(.+) Rapid Line$/, 'ligne rapide $1').replace(/^(.+) Line$/, 'ligne $1').replace(/^(.+) Electric Railway$/, 'chemin de fer électrique $1').replace(/^(.+) Railway$/, 'chemin de fer $1').replace(/^(.+) Subway$/, 'métro $1')
    .replace(/^(.+) Monorail$/, 'monorail $1').replace(/^(.+) Tramway$/, 'tramway $1').replace(/^(.+) Railroad$/, 'chemin de fer $1')
    .replace(/ Shinkansen$/, ' Shinkansen');
  return /\b(Line|Railway|Station|Express|Rapid|Limited|Local|Main|Branch|Freight|Yard|Electric|Company)\b/.test(f) ? '' : f;
};
const nm = t => T.rubyWith(t.name || t['name:ja'] || '', t['name:ja-Hira'] || t['name:ja_kana'] || t['name:ja-Hrkt'] || '') || '(sans nom)';

T.railHtml = ({ ways, rels }) => {
  const W = new Map(); ways.filter(t => RAIL.test(t.railway || '')).forEach(t => { const k = (t.name || '') + '|' + t.railway; if (!W.has(k)) W.set(k, t); });
  const Rl = new Map(); rels.filter(t => ROUTE.test(t.route || '')).forEach(t => { const k = t.name || t.ref; if (k && !Rl.has(k)) Rl.set(k, t); });
  if ([...W.values()].some(t => t.name)) for (const [k, t] of W) if (!t.name) W.delete(k);
  if (!W.size && !Rl.size) return 'Aucune voie ferrée à moins de 80 m. Cliquez plus près d’une voie.';
  const way = t => `<div style="margin-bottom:6px"><b class="jp">${nm(t)}</b>${frName(t) ? ` — ${T.esc(frName(t))}` : ''}<br><span class="small">${TYPES[t.railway] || T.esc(t.railway)}${t.usage ? ' · ' + (USAGE[t.usage] || T.esc(t.usage)) : ''}${t.operator ? ' · ' + T.esc(t.operator) : ''}${t.gauge ? ' · écartement ' + T.esc(t.gauge) + ' mm' : ''}${t.electrified && t.electrified !== 'no' ? ' · ⚡ ' + T.esc(t.voltage || '') + ' V' : t.electrified === 'no' ? ' · non électrifiée' : ''}${t.maxspeed ? ' · ' + T.esc(t.maxspeed) + ' km/h' : ''}</span></div>`;
  const rel = t => `<li><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${/^#?[0-9a-f]{3,6}$/i.test(t.colour || '') ? (t.colour[0] === '#' ? t.colour : '#' + t.colour) : '#8a8f9c'}"></span> <span class="jp">${nm(t)}</span> <span class="small muted">${ROUTES[t.route] || ''}${t.operator ? ' · ' + T.esc(t.operator) : ''}</span></li>`;
  return `${[...W.values()].slice(0, 5).map(way).join('')}${Rl.size ? `<div class="small"><b>Services qui passent ici :</b></div><ul class="small" style="margin:4px 0 6px;padding-left:16px;max-height:160px;overflow:auto">${[...Rl.values()].slice(0, 15).map(rel).join('')}</ul>` : ''}<div class="small muted">Données © contributeurs OpenStreetMap (ODbL)</div>`;
};
})();
