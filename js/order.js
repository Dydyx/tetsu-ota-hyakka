'use strict';
/* Ordre des listes : régions, nord → sud, ordre des compagnies, tri et titres de groupes */
(() => {
const D = T.data;

/* ---------- Régions ---------- */
T.REGIONS = [
  ['hokkaido', '北海道', 'ほっかいどう', 'Hokkaidō'],
  ['tohoku', '東北', 'とうほく', 'Tōhoku'],
  ['kanto', '関東', 'かんとう', 'Kantō'],
  ['chubu', '中部', 'ちゅうぶ', 'Chūbu'],
  ['kansai', '近畿', 'きんき', 'Kansai'],
  ['chugoku', '中国', 'ちゅうごく', 'Chūgoku'],
  ['shikoku', '四国', 'しこく', 'Shikoku'],
  ['kyushu', '九州・沖縄', 'きゅうしゅう・おきなわ', 'Kyūshū et Okinawa'],
];
const RI = Object.fromEntries(T.REGIONS.map((r, i) => [r[0], i]));
T.regionName = code => { const r = T.REGIONS[RI[code]]; return r ? `<ruby>${r[1]}<rt>${r[2]}</rt></ruby> ${r[3]}` : 'Autres'; };

/* Région d’après le nom du département (exact) */
T.prefRegion = p => /北海道/.test(p) ? 'hokkaido' : /青森|岩手|宮城|秋田|山形|福島/.test(p) ? 'tohoku'
  : /東京|神奈川|千葉|埼玉|群馬|栃木|茨城/.test(p) ? 'kanto' : /新潟|富山|石川|福井|長野|山梨|静岡|愛知|岐阜/.test(p) ? 'chubu'
  : /大阪|京都|兵庫|奈良|和歌山|三重|滋賀/.test(p) ? 'kansai' : /広島|岡山|鳥取|島根|山口/.test(p) ? 'chugoku'
  : /徳島|香川|愛媛|高知/.test(p) ? 'shikoku' : /福岡|佐賀|長崎|熊本|大分|宮崎|鹿児島|沖縄/.test(p) ? 'kyushu' : null;

/* Région d’après la position : frontières simplifiées, calées sur les gares proches des limites */
T.region = (lat, lng) => {
  if (lat == null || lng == null) return null;
  if (lat < 27.5 || lng < 129.9) return 'kyushu';
  if (lat > 41.35 && !(lng > 140.8 && lat < 41.6)) return 'hokkaido';
  // Kyūshū (le détroit de Kanmon sépare Moji de Shimonoseki)
  if (lng < 132.1 && (lng < 131 ? lat < (lng > 130.95 ? 33.97 : 33.935) : lat < 33.8)) return 'kyushu';
  // Shikoku
  if (lng >= 132 && lng < 134.75 && lat > 32.6 && lat < (lng < 132.45 ? 33.7 : lng < 133.3 ? 34.12 : 34.42)) return 'shikoku';
  if (lng < (lat > 35.2 ? 134.445 : 134.34)) return 'chugoku';
  // Kansai (Mie, Shiga, Kyoto, Osaka, Hyōgo, Nara, Wakayama)
  const fukui = lng >= 135.45 && lat >= 35.45 && !(lng >= 135.98 && lat < 35.555);
  if ((lat < 34.6 && lng < 136.95) || (lat < 35 && lng < 136.75) || (lat < 35.17 && lng < 136.705) || (lat < 35.8 && lng < 136.43 && !fukui)) return 'kansai';
  // Tōhoku
  const south = lng > 140.6 ? 36.845 : lng > 140.3 ? 36.9 : 37.075;
  const west = lat < 37.5 ? 139.25 : lat < 37.8 ? 139.535 : 139.62;
  if (lat >= 38.55 || (lat > south && lng > west)) return 'tohoku';
  // Kantō ou Chūbu
  const kb = lat < 35.13 ? 139.3 : lat < 35.45 ? 139.0 : lat < 35.75 ? 139.15 : lat < 36.2 ? 138.9 : lat < 36.45 ? 138.7 : lat < 36.75 ? 138.45 : 138.94;
  return lat < (lng > 139.6 ? 37.08 : 37) && lng > kb ? 'kanto' : 'chubu';
};

/* Clé « nord → sud » le long de l’archipel (plus grande = plus au nord-est) */
T.nsKey = (lat, lng) => lat == null ? -999 : lat + 0.7 * (lng - 135);
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;

/* Position, régions et clé nord-sud de chaque ligne (moyenne de ses gares) */
for (const l of D.lines) {
  const st = (l.st || []).filter(s => s[2] != null);
  if (st.length) { l._lat = mean(st.map(s => s[2])); l._lng = mean(st.map(s => s[3])); l._regs = [...new Set(st.map(s => T.region(s[2], s[3])))]; }
}
const opPos = {};
for (const l of D.lines) if (l._lat != null) (opPos[l.op] = opPos[l.op] || []).push(l);
for (const l of D.lines) if (l._lat == null && opPos[l.op]) { // ligne sans gares connues : position moyenne de la compagnie
  l._lat = mean(opPos[l.op].map(x => x._lat)); l._lng = mean(opPos[l.op].map(x => x._lng));
  l._regs = [...new Set(opPos[l.op].flatMap(x => x._regs))];
}
/* Téléphériques sans gares : le département cité dans la description (chef-lieu comme position) */
const PREF = { hokkaido: [43.06, 141.35], aomori: [40.82, 140.74], iwate: [39.7, 141.15], miyagi: [38.27, 140.87], akita: [39.72, 140.1], yamagata: [38.24, 140.36], fukushima: [37.75, 140.47], ibaraki: [36.34, 140.45], tochigi: [36.57, 139.88], gunma: [36.39, 139.06], saitama: [35.86, 139.65], chiba: [35.61, 140.12], tokyo: [35.69, 139.69], kanagawa: [35.45, 139.64], niigata: [37.9, 139.02], toyama: [36.7, 137.21], ishikawa: [36.59, 136.63], fukui: [36.07, 136.22], yamanashi: [35.66, 138.57], nagano: [36.65, 138.18], gifu: [35.39, 136.72], shizuoka: [34.98, 138.38], aichi: [35.18, 136.91], mie: [34.73, 136.51], shiga: [35, 135.87], kyoto: [35.02, 135.76], osaka: [34.69, 135.52], hyogo: [34.69, 135.18], nara: [34.69, 135.83], wakayama: [34.23, 135.17], tottori: [35.5, 134.24], shimane: [35.47, 133.05], okayama: [34.66, 133.93], hiroshima: [34.4, 132.46], yamaguchi: [34.19, 131.47], tokushima: [34.07, 134.56], kagawa: [34.34, 134.04], ehime: [33.84, 132.77], kochi: [33.56, 133.53], fukuoka: [33.61, 130.42], saga: [33.25, 130.3], nagasaki: [32.74, 129.87], kumamoto: [32.79, 130.74], oita: [33.24, 131.61], miyazaki: [31.91, 131.42], kagoshima: [31.56, 130.56], okinawa: [26.21, 127.68] };
const PREF_FIX = { 'oyk-oyama': 'kanagawa' }; // 大山ケーブル (Isehara)
const plainLat = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
for (const l of D.lines) if (l._lat == null) {
  const m = plainLat(l.d || '').match(/prefecture d(?:e |’|')([a-z]+)|\b(hokkaido|tokyo)\b/);
  const p = PREF[PREF_FIX[l.id] || (m && (m[1] || m[2]))];
  if (p) { [l._lat, l._lng] = p; l._regs = [T.region(p[0], p[1])]; }
}
for (const l of D.lines) { l._ns = T.nsKey(l._lat, l._lng); l._reg = l._lat != null ? T.region(l._lat, l._lng) : null; l._regs = l._regs || []; }
for (const s of [...D.spots, ...D.views]) { s._reg = T.region(s.lat, s.lng); s._ns = T.nsKey(s.lat, s.lng); }
for (const x of [...D.ekiben, ...D.haisen]) { x._reg = T.prefRegion(x.pref) || T.region(x.lat, x.lng); x._ns = T.nsKey(x.lat, x.lng); }

/* ---------- Ordre des compagnies : JR du nord au sud, grands privés, puis les autres du nord au sud ---------- */
const OPS1 = ['JNR', 'JRH', 'JRE', 'JRC', 'JRW', 'JRS', 'JRK', 'JRF', 'MET', 'TOB', 'SEI', 'KSE', 'KIO', 'ODA', 'TKY', 'KQ', 'SOT', 'MEI', 'KIN', 'NAN', 'KHN', 'HKY', 'HSN', 'NNR'];
const opNs = {};
for (const [op, ls] of Object.entries(opPos)) opNs[op] = mean(ls.map(l => l._ns));
for (const t of D.trains) if (opNs[t.op] == null) { const ls = t.lines.map(id => D.lines.find(l => l.id === id)).filter(l => l && l._lat != null); if (ls.length) opNs[t.op] = mean(ls.map(l => l._ns)); }
const others = Object.keys(D.ops).filter(o => !OPS1.includes(o)).sort((a, b) => (opNs[b] ?? -999) - (opNs[a] ?? -999) || a.localeCompare(b));
T.opRank = Object.fromEntries([...OPS1, ...others].map((o, i) => [o, i]));

/* ---------- Comparateurs ---------- */
const ja = (a, b) => String(a || '').localeCompare(String(b || ''), 'ja');
const CAT = Object.keys(D.cats), TYP = D.ltypes.map(t => t[0]);
const rk = (m, k) => m[k] ?? 999;
const yr = t => t.y || 9999;
T.cmp = {
  ja,
  trainCat: (a, b) => CAT.indexOf(a.cat) - CAT.indexOf(b.cat) || rk(T.opRank, a.op) - rk(T.opRank, b.op) || yr(a) - yr(b) || ja(a.n, b.n),
  trainOp: (a, b) => rk(T.opRank, a.op) - rk(T.opRank, b.op) || CAT.indexOf(a.cat) - CAT.indexOf(b.cat) || yr(a) - yr(b) || ja(a.n, b.n),
  lineType: (a, b) => TYP.indexOf(a.type) - TYP.indexOf(b.type) || b._ns - a._ns || ja(a.k, b.k),
  ns: (a, b) => b._ns - a._ns || ja(a.k || a.n, b.k || b.n),
  region: (a, b) => (RI[a._reg] ?? 99) - (RI[b._reg] ?? 99) || b._ns - a._ns || ja(a.k || a.n, b.k || b.n),
};
/* Ordre par défaut des données : toutes les listes, cartes et menus en profitent */
D.trains.sort(T.cmp.trainCat);
D.lines.sort(T.cmp.lineType);
for (const a of [D.spots, D.views, D.ekiben, D.haisen]) a.sort(T.cmp.region);

/* ---------- Menu « Trier par » et titres de groupes ---------- */
T.sortBar = (lid, modes) => {
  const cur = T.store.get('sort-' + lid, Object.keys(modes)[0]);
  return `<label class="sortbar small">Trier par <select class="input" data-sort="${lid}">${Object.entries(modes).map(([k, m]) => `<option value="${k}"${k === cur ? ' selected' : ''}>${m.label}</option>`).join('')}</select></label>`;
};
/* Masque les titres de groupe vides après un filtrage, et affiche le nombre de fiches visibles */
T.refreshGroups = (root = document) => {
  for (const grid of root.querySelectorAll('[data-grid]')) {
    let h = null, n = 0;
    const close = () => { if (h) { h.hidden = !n; h.querySelector('.n').textContent = n; } };
    for (const el of grid.children) {
      if (el.classList.contains('grp')) { close(); h = el; n = 0; } else if (!el.hidden) n++;
    }
    close();
  }
};
let pos = null;
const locate = () => new Promise(res => {
  if (pos) return res(true);
  if (!navigator.geolocation) return res(false);
  navigator.geolocation.getCurrentPosition(p => { pos = [p.coords.latitude, p.coords.longitude]; res(true); }, () => res(false), { timeout: 12000, maximumAge: 600000 });
});
const km = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return 6371 * Math.hypot(x, y); };
/* modes : { clé: { label, cmp(a, b), group(o) → clé de groupe, title(g) → HTML, near } } ; items : id → objet */
T.bindSort = (lid, modes, items, root = document) => {
  const sel = root.querySelector(`[data-sort="${lid}"]`), grid = root.querySelector(`[data-grid="${lid}"]`);
  if (!sel || !grid) return;
  const cards = [...grid.querySelectorAll('[data-id]')];
  let prev = sel.value;
  const apply = async k => {
    const m = modes[k] || modes[Object.keys(modes)[0]];
    if (m.near) {
      if (!(await locate())) { T.toast('Position indisponible : autorisez la localisation pour trier par distance.'); sel.value = prev; return; }
      for (const c of cards) { const o = items[c.dataset.id]; o._km = km(pos, [o.lat ?? o._lat, o.lng ?? o._lng]); }
    }
    const arr = cards.map(c => [c, items[c.dataset.id]]).sort((a, b) => m.near ? a[1]._km - b[1]._km : m.cmp(a[1], b[1]));
    const frag = document.createDocumentFragment(); let last;
    for (const [c, o] of arr) {
      const g = m.group ? m.group(o) : undefined;
      if (m.group && g !== last) { const h = document.createElement('h3'); h.className = 'grp'; h.innerHTML = `${m.title ? m.title(g) : g} <span class="n muted small"></span>`; frag.append(h); last = g; }
      const d = c.querySelector('.dist'); if (d) d.textContent = m.near ? `📍 ${o._km < 10 ? o._km.toFixed(1) : Math.round(o._km).toLocaleString('fr-FR')} km` : '';
      frag.append(c);
    }
    grid.replaceChildren(frag);
    prev = k; T.store.set('sort-' + lid, k);
    T.refreshGroups(root);
  };
  sel.addEventListener('change', () => apply(sel.value));
  // le tri par distance n’est jamais relancé tout seul (pas de demande de localisation à l’ouverture)
  const start = modes[sel.value] && !modes[sel.value].near ? sel.value : Object.keys(modes)[0];
  sel.value = start; apply(start);
};
/* Modes prêts à l’emploi */
T.sortModes = {
  region: { label: 'Région, du nord au sud', cmp: T.cmp.region, group: o => o._reg, title: g => T.regionName(g) },
  near: { label: '📍 Le plus proche de moi', near: true },
  kana: { label: 'あいうえお', cmp: (a, b) => ja(a.k || a.n, b.k || b.n) },
};
T.decade = y => y ? `Années ${Math.floor(y / 10) * 10}` : 'Date inconnue';
})();
