'use strict';
/* Vues spécifiques aux 9 disciplines */
(() => {
const D = T.data, V = T.views, P = T.progress, R = T.R, esc = T.esc;
const lineOf = id => D.lines.find(l => l.id === id);
const trainOf = id => D.trains.find(t => t.id === id);
const opN = id => (D.ops[id] || [id])[0];
const after = T.after = []; // fonctions à exécuter après rendu
const run = f => after.push(f);

/* ---------- Romaji (Hepburn simplifié) pour les noms de gares ---------- */
const RM = {あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ゔ:'vu',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o','ー':'-'};
T.romaji = kana => {
  let s = [...String(kana).replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))], out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === 'っ') { const r = RM[n] || ''; out += r === 'chi' ? 't' : r[0] || ''; continue; }
    if (n && 'ゃゅょ'.includes(n) && RM[c]) { const b = RM[c].replace(/i$/, ''), v = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[n]; out += (/(sh|ch|j)$/.test(b) ? b : b + 'y') + v; i++; continue; }
    if (c === 'ん' && n && /^[aiueoy]/.test(RM[n] || '')) { out += "n'"; continue; }
    if (c === '-') { out += out.slice(-1); continue; }
    out += RM[c] ?? (/[a-z0-9 ・]/i.test(c) ? c : '');
  }
  out = out.replace(/ou/g, 'ō').replace(/oo/g, 'ō').replace(/uu/g, 'ū').replace(/・/g, ' ');
  return out.replace(/(^|\s)\S/g, m => m.toUpperCase());
};
const stHtml = st => `<ruby>${st[0]}<rt>${st[1]}</rt></ruby> <small class="muted">${T.romaji(st[1])}</small>`;

/* ---------- Composants ---------- */
const filters = (id, ph, chips) => `<div class="filters"><input class="input grow" data-filter="${id}" placeholder="${ph}">${chips || ''}</div>`;
const chipRow = (name, list) => `<div class="chips" data-chips="${name}"><button class="chip on" data-v="">Tous</button>${list.map(([v, k, r, fr]) => `<button class="chip" data-v="${v}" title="${esc(fr || '')}">${r ? `<ruby>${k}<rt>${r}</rt></ruby>` : k}${fr ? ` <span class="small">${fr}</span>` : ''}</button>`).join('')}</div>`;
const regChips = () => chipRow('reg', T.REGIONS);
const catTitle = g => `<ruby>${D.cats[g][0]}<rt>${D.cats[g][1]}</rt></ruby> ${D.cats[g][2]}`;
const opTitle = g => `<ruby>${(D.ops[g] || [g, ''])[0]}<rt>${(D.ops[g] || [g, ''])[1]}</rt></ruby> ${(D.ops[g] || [, , ''])[2]}`;
const byId = a => Object.fromEntries(a.map(x => [x.id, x]));
const ja = T.cmp.ja, yr = t => t.y || 9999;
const TRAIN_MODES = {
  cat: { label: 'Catégorie, puis compagnie', cmp: T.cmp.trainCat, group: t => t.cat, title: catTitle },
  op: { label: 'Compagnie (JR du nord au sud, grands privés, puis les autres)', cmp: T.cmp.trainOp, group: t => t.op, title: opTitle },
  new: { label: 'Mise en service : les plus récents', cmp: (a, b) => (b.y || 0) - (a.y || 0) || T.cmp.trainCat(a, b), group: t => T.decade(t.y), title: g => g },
  old: { label: 'Mise en service : les plus anciens', cmp: (a, b) => yr(a) - yr(b) || T.cmp.trainCat(a, b), group: t => T.decade(t.y), title: g => g },
  speed: { label: 'Vitesse maximale', cmp: (a, b) => (b.v || 0) - (a.v || 0) || T.cmp.trainCat(a, b) },
  kana: { label: 'Nom (あいうえお)', cmp: (a, b) => ja(a.n, b.n) },
};
const PLACE_MODES = T.sortModes;
const lineChip = id => { const l = lineOf(id); return l ? `<a class="badge" style="border-color:${l.c}" href="#/rosen/line/${l.id}"><ruby>${l.n}<rt>${l.k}</rt></ruby></a>` : ''; };
const trainCard = (t, href) => `<a class="card pad-l" href="${href || '#/sharyo/train/' + t.id}" data-id="${t.id}" data-f="${esc(T.norm(t.n + ' ' + T.plain(t.nick) + ' ' + t.q + ' ' + D.ops[t.op].join(' ') + ' ' + D.cats[t.cat].join(' ')))}" data-cat="${t.cat}" data-op="${t.op}" data-st="${t.st}" style="--c:${t.st === 'x' ? '#8a8f9c' : 'var(--sec)'}"><span class="stripe"></span>
  <div class="spread"><h3 class="jp" style="margin:0">${T.tname(t.n)}</h3>${T.badgeSt(t.st)}</div>
  ${t.nick ? `<div class="small">${R(t.nick)}</div>` : ''}<div class="meta">${opN(t.op)} · ${D.cats[t.cat][2]}${t.y ? ' · ' + t.y : ''}${t.end ? '–' + t.end : ''}${t.v ? ' · ' + t.v + ' km/h' : ''}</div></a>`;
const ends = l => l.st.length > 1 ? `${l.st[0][0]} – ${l.st[l.st.length - 1][0]}` : (l.ends || []).join(' – ');
const opSelect = codes => `<select class="input" data-sel="op" aria-label="Compagnie"><option value="">Toutes les compagnies (${codes.length})</option>${codes.sort((a, b) => (D.ops[a] || [a, a])[1].localeCompare((D.ops[b] || [b, b])[1], 'ja')).map(o => `<option value="${o}">${(D.ops[o] || [o])[0]} — ${(D.ops[o] || [, , o])[2]}</option>`).join('')}</select>`;
function bindFilters(root = document) {
  const apply = () => {
    const q = T.norm(($('[data-filter]', root) || {}).value || '');
    const sel = {}; $$('[data-chips]', root).forEach(c => { const on = $('.chip.on', c); sel[c.dataset.chips] = on ? on.dataset.v : ''; });
    $$('select[data-sel]', root).forEach(s => { sel[s.dataset.sel] = s.value; });
    $$('[data-f]', root).forEach(el => {
      let ok = !q || el.dataset.f.includes(q);
      for (const [k, v] of Object.entries(sel)) if (v && !(el.dataset[k] || '').split(' ').includes(v)) ok = false;
      el.hidden = !ok;
    });
    const cnt = $('[data-count]', root); if (cnt) cnt.textContent = $$('[data-f]', root).filter(e => !e.hidden).length;
    T.refreshGroups(root);
  };
  $$('[data-filter]', root).forEach(i => i.addEventListener('input', apply));
  $$('select[data-sel]', root).forEach(s => s.addEventListener('change', apply));
  $$('[data-chips]', root).forEach(c => c.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', c).forEach(x => x.classList.remove('on')); b.classList.add('on'); apply(); }));
  apply();
}
T.bindFilters = bindFilters;
const galleryBox = (q, n = 6) => { const id = 'g' + Math.random().toString(36).slice(2, 8); run(() => T.gallery($('#' + id), q, n)); return `<div id="${id}"></div>`; };
const miniMap = (fn, cls = 'map sm') => { const id = 'm' + Math.random().toString(36).slice(2, 8); run(async () => { const el = $('#' + id); if (!el) return; try { await fn(el); } catch (e) { el.innerHTML = `<p class="muted small" style="padding:12px">Carte indisponible : ${esc(e.message)}</p>`; } }); return `<div id="${id}" class="${cls}"></div>`; };
const extLinks = (ja, en) => `<p class="small">Pour aller plus loin : <a target="_blank" rel="noopener" href="https://ja.wikipedia.org/w/index.php?search=${encodeURIComponent(ja)}">Wikipedia (japonais) ↗</a> · <a target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(ja)}&tbm=isch">photos ↗</a>${en ? ` · <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(en)}">vidéos ↗</a>` : ''}</p>`;
const drawLines = (L, map, lines, opts = {}) => lines.filter(l => l.st.length > 1).map(l => {
  // s[4] : début d'un embranchement (>0 : raccordé à la gare d'index s[4]-1 ; <0 : segment isolé)
  const pts = []; l.st.forEach((s, i) => { if (i === 0 || s[4]) { const j = l.st[s[4] - 1]; pts.push(s[4] > 0 && j ? [[j[2], j[3]]] : []); } pts[pts.length - 1].push([s[2], s[3]]); }); if (l.loop) pts[0].push(pts[0][0]);
  const pl = L.polyline(pts, { color: l.c, weight: opts.weight || (l.type === 'sk' ? 5 : 3.5), opacity: .9 }).addTo(map);
  pl.bindTooltip(`<b><ruby>${l.n}<rt>${l.k}</rt></ruby></b><br>${l.fr}`, { sticky: true });
  return [l, pl];
});

/* ============================== 車両鉄 ============================== */
V.sharyo = (tab = 'zukan', id) => {
  if (tab === 'train') return trainDetail(id);
  if (tab === 'kigo') return T.frame('sharyo', 'kigo', kigoView());
  if (tab === 'nenpyo') return T.frame('sharyo', 'nenpyo', nenpyo());
  if (tab === 'learn') return V.learn('sharyo');
  if (tab === 'quiz') return V.quiz('sharyo');
  run(() => { T.bindSort('t', TRAIN_MODES, byId(D.trains)); bindFilters(); });
  const ops = [...new Set(D.trains.map(t => t.op))];
  return T.frame('sharyo', 'zukan', `<p>${R('L’encyclopédie du {車両|しゃりょう|matériel roulant} : Shinkansen, express, trains de banlieue, autorails, locomotives, vapeur et trains touristiques. Chaque fiche comporte des photos libres géolocalisées quand c’est possible, les lignes desservies et les meilleurs endroits pour les voir.')}</p>
  ${filters('t', 'Filtrer : E5, はやぶさ, JR東海, vapeur…')}
  ${chipRow('cat', Object.entries(D.cats).map(([k, v]) => [k, v[0], v[1], v[2]]))}
  ${chipRow('st', Object.entries(D.status).map(([k, v]) => [k, v[0], v[1], v[2]]))}
  <div class="filters">${opSelect(ops)}${T.sortBar('t', TRAIN_MODES)}</div>
  <p class="small muted"><span data-count></span> séries affichées</p>
  <div class="grid" data-grid="t">${D.trains.map(t => trainCard(t)).join('')}</div>
  <p class="note small">Le Japon compte des milliers de séries de matériel roulant depuis 1872. Cette encyclopédie couvre le matériel en service en 2026 de toutes les compagnies (JR, privées, métros, tramways, monorails, funiculaires, fret) et les séries historiques majeures ; les liens « Wikipedia japonais » de chaque fiche mènent aux listes exhaustives (« 日本の鉄道車両一覧 »).</p>`);
};
function trainDetail(id) {
  const t = trainOf(id); if (!t) return '<p>Train introuvable.</p>';
  const spots = D.spots.filter(s => s.trains.includes(t.id));
  return T.frame('sharyo', 'zukan', `<a class="back" href="#/sharyo/zukan">← Encyclopédie</a>
  <div class="cols"><div>
    <div class="title-jp">${T.tname(t.n)}</div>${t.nick ? `<div class="sub">${R(t.nick)}</div>` : ''}
    <div class="row" style="margin-bottom:10px">${T.badgeSt(t.st)} ${T.opBadge(t.op)} <span class="badge"><ruby>${D.cats[t.cat][0]}<rt>${D.cats[t.cat][1]}</rt></ruby> ${D.cats[t.cat][2]}</span></div>
    <p>${R(t.d)}</p>
    <div class="collect">${T.collectBtn('sharyo-seen', t.id, 'sharyo', '見た Vu')}${T.collectBtn('sharyo-shot', t.id, 'tori', '撮った Photographié', 8)}${T.collectBtn('sharyo-rode', t.id, 'nori', '乗った Emprunté', 8)}</div>
    <h3>📷 Photos <span class="muted small">(lieu de prise de vue indiqué sous chaque photo)</span></h3>${galleryBox(t.q, 8)}
  </div><div>
    <div class="panel"><dl class="dl"><dt>Compagnie</dt><dd><a href="#/rosen/co/${t.op}">${R(`{${D.ops[t.op][0]}|${D.ops[t.op][1]}|${D.ops[t.op][2]}}`)}</a></dd>${t.y ? `<dt>Mise en service</dt><dd>${t.y}</dd>` : ''}${t.end ? `<dt>Retrait</dt><dd>${t.end}${t.end > 2026 ? ' (prévu)' : ''}</dd>` : ''}
      ${t.v ? `<dt>Vitesse max.</dt><dd>${t.v} km/h</dd>` : ''}${t.cars && t.cars !== '—' ? `<dt>Composition</dt><dd>${esc(t.cars)} ${/^[\d ,/à+–-]+$/.test(t.cars) ? 'voiture(s)' : ''}</dd>` : ''}${t.depot ? `<dt>Dépôt</dt><dd class="jp">${t.depot}</dd>` : ''}</dl></div>
    <div class="panel"><h3>Lignes</h3><div class="row">${t.lines.map(lineChip).join(' ') || '<span class="muted small">Ligne(s) hors encyclopédie ou matériel retiré.</span>'}</div><p class="small"><a href="#/unyo/train/${t.id}">Voir ses affectations détaillées (運用鉄) →</a></p></div>
    <div class="panel"><h3>📍 Où et quand le voir</h3><p>${R(t.tip || '—')}</p>${spots.length ? `<p class="small"><b>Spots photo :</b> ${spots.map(s => `<a href="#/tori/spot/${s.id}">${s.n}</a>`).join('、')}</p>` : ''}</div>
    ${extLinks(t.n.replace(/ .*/, '') + (t.cat === 'shinkansen' ? ' 新幹線' : ''), t.n + ' 走行')}
  </div></div>`, t.n);
}
/* Décodeur de codes de voitures et de locomotives */
function kigoView() {
  run(() => { const i = $('#kigoIn'); const go = () => $('#kigoOut').innerHTML = T.decodeKigo(i.value); i.addEventListener('input', go); $$('[data-ex]').forEach(b => b.onclick = () => { i.value = b.dataset.ex; go(); }); go(); });
  return `<p>${R('Chaque voiture japonaise porte un {形式|けいしき|code de type} : quelques {カタカナ|カタカナ|katakana} (fonction et classe) suivis d’un numéro. Tapez un code pour le décoder.')}</p>
  <div class="filters"><input class="input grow" id="kigoIn" value="クモハE233-1001" aria-label="Code"></div>
  <div class="chips">${['クモハE233-1001', 'サロE235-1', 'キハ40-1700', 'モハ103-5', 'オハネフ25-1', 'EF210-301', 'EH500-1', 'DD51-842', 'C57-180', 'D51-498', 'キハ261-1101'].map(x => `<button class="chip" data-ex="${x}">${x}</button>`).join('')}</div>
  <div id="kigoOut"></div>
  <div class="cols" style="margin-top:16px"><div class="panel"><h3>Lettres des voitures</h3><div class="tablewrap"><table class="t"><tr><th>Code</th><th>Sens</th></tr>
  ${[['ク', 'くるま', 'voiture avec cabine de conduite ({制御車|せいぎょしゃ|voiture-pilote})'], ['モ', 'も', '{電動車|でんどうしゃ|voiture motrice}'], ['クモ', '', 'voiture motrice avec cabine'], ['サ', 'さ', '{付随車|ふずいしゃ|remorque}'], ['キ', 'き', '{気動車|きどうしゃ|autorail diesel}'], ['ハ', 'は', 'classe ordinaire ({普通車|ふつうしゃ|})'], ['ロ', 'ろ', '{グリーン車|グリーンしゃ|1re classe « Green »}'], ['ネ', 'ね', '{寝台車|しんだいしゃ|voiture-couchettes}'], ['シ', 'し', '{食堂車|しょくどうしゃ|voiture-restaurant}'], ['ユ / ニ', '', 'postale / bagages'], ['フ', 'ふ', '{緩急車|かんきゅうしゃ|voiture avec compartiment du chef de train}'], ['ス・オ・マ・カ', '', 'classe de poids des voitures tractées (de la plus légère à la plus lourde : コ, ホ, ナ, オ, ス, マ, カ)']].map(([c, r, s]) => `<tr><td class="jpbig">${c}</td><td>${R(s)}</td></tr>`).join('')}</table></div></div>
  <div class="panel"><h3>Numéros (règle de l’ex-JNR)</h3><p class="small">${R('Pour les trains électriques à 3 chiffres (ex. 233) : <b>centaines</b> = système électrique (1-3 {直流|ちょくりゅう|courant continu}, 4-6 {交直流|こうちょくりゅう|bicourant}, 7-8 {交流|こうりゅう|courant alternatif}, 9 essai) ; <b>dizaines</b> = usage (0-4 banlieue/régional, 5-7 express, 8 {特急|とっきゅう|express limité}). Les JR appliquent la règle librement (préfixe E = JR East, W = JR West…).')}</p>
  <p class="small">${R('Locomotives : 1re lettre E ({電気機関車|でんききかんしゃ|électrique}) ou D ({ディーゼル機関車|ディーゼルきかんしゃ|diesel}) ; 2e lettre = nombre d’{動軸|どうじく|essieux moteurs} (B=2, C=3, D=4, E=5, F=6, H=8). Vapeur : C57 = 3 essieux moteurs, numéros 10-49 {タンク機関車|タンクきかんしゃ|locomotive-tender}, 50-99 {テンダー機関車|テンダーきかんしゃ|locomotive à tender séparé}.')}</p>
  <p class="small">${R('Le nombre après le tiret indique la voiture ; ses milliers/centaines désignent souvent le {番台|ばんだい|sous-série} : E233-1001 = 1000番台.')}</p></div></div>`;
}
T.decodeKigo = raw => {
  const s = String(raw || '').trim().toUpperCase().replace(/[ー－―]/g, '-'); if (!s) return '';
  const parts = []; const add = (c, t) => parts.push(`<div><b>${esc(c)}</b><span class="small">${R(t)}</span></div>`);
  let m;
  if ((m = s.match(/^([EDH])([BCDEFH])(\d{2,3})(?:-(\d+))?$/))) {
    const [, p, ax, num, car] = m; const n = +num;
    add(p, p === 'E' ? '{電気機関車|でんききかんしゃ|loco électrique}' : p === 'D' ? '{ディーゼル機関車|ディーゼルきかんしゃ|loco diesel}' : 'hybride');
    add(ax, ({ B: 2, C: 3, D: 4, E: 5, F: 6, H: 8 })[ax] + ' essieux moteurs');
    let txt = '';
    if (num.length === 2) {
      if (p === 'E') txt = n < 30 ? 'courant continu, ≤ 85 km/h' : n < 40 ? 'bicourant, ≤ 85 km/h' : n < 50 ? 'alternatif, ≤ 85 km/h' : n < 70 ? 'courant continu, > 85 km/h' : n < 80 ? 'alternatif, > 85 km/h' : n < 90 ? 'bicourant, > 85 km/h' : 'essai';
      else txt = n < 50 ? '≤ 85 km/h' : n < 90 ? '> 85 km/h' : 'essai';
    } else { const h = +num[0]; txt = p === 'E' ? (h <= 3 ? 'courant continu (règle JR Freight)' : h <= 6 ? 'bicourant (règle JR Freight)' : 'alternatif (règle JR Freight)') : 'série JR Freight'; }
    add(num, txt); if (car) add('-' + car, `machine n°${car}${car.length >= 3 ? ` (${car[0]}00番台 possible)` : ''}`);
    return `<div class="decoder-out">${parts.join('')}</div>`;
  }
  if ((m = s.match(/^([CDE])(\d{2})(?:-?(\d+))?$/))) {
    const [, ax, num, car] = m; add(ax, ({ C: 3, D: 4, E: 5 })[ax] + ' essieux moteurs (vapeur)'); add(num, +num < 50 ? '{タンク機関車|タンクきかんしゃ|locomotive-tender (eau et charbon sur la machine)}' : '{テンダー機関車|テンダーきかんしゃ|locomotive avec tender}'); if (car) add(car, 'machine n°' + car);
    return `<div class="decoder-out">${parts.join('')}</div>`;
  }
  m = s.match(/^([ァ-ヶ]+)([A-Z]*)(\d+)(?:-(\d+))?/);
  if (!m) return '<p class="muted">Format non reconnu. Exemple : クモハE233-1001, EF210-301, C57-180.</p>';
  let [, kana, pre, num, car] = m; let k = kana;
  const take = (c, t) => { if (k.startsWith(c)) { add(c, t); k = k.slice(c.length); return true; } return false; };
  if (take('キ', '{気動車|きどうしゃ|autorail diesel}')) { }
  take('クモ', '{制御電動車|せいぎょでんどうしゃ|motrice avec cabine}') || take('ク', '{制御車|せいぎょしゃ|voiture avec cabine}') || take('モ', '{電動車|でんどうしゃ|motrice}') || take('サ', '{付随車|ふずいしゃ|remorque}');
  for (const [c, t] of [['コ', 'poids < 22,5 t'], ['ホ', '22,5-27,5 t'], ['ナ', '27,5-32,5 t'], ['オ', '32,5-37,5 t'], ['ス', '37,5-42,5 t'], ['マ', '42,5-47,5 t'], ['カ', '> 47,5 t']]) if (take(c, 'voiture tractée, ' + t)) break;
  while (k) {
    if (take('ロネ', '{A寝台|エーしんだい|couchette 1re classe}') || take('ハネ', '{B寝台|ビーしんだい|couchette 2e classe}') || take('ロ', '{グリーン車|グリーンしゃ|1re classe}') || take('ハ', '{普通車|ふつうしゃ|classe ordinaire}') || take('ネ', '{寝台|しんだい|couchettes}') || take('シ', '{食堂車|しょくどうしゃ|restaurant}') || take('ユ', 'postale') || take('ニ', 'bagages') || take('フ', '{緩急車|かんきゅうしゃ|compartiment chef de train}') || take('ヤ', '{職用車|しょくようしゃ|voiture de service}') || take('イ', 'ancienne 1re classe')) continue;
    add(k, 'code non reconnu'); break;
  }
  if (pre) add(pre, ({ E: 'JR East', W: 'JR West', N: 'nouvelle génération (N700…)', K: 'JR Kyūshū (certaines séries)', H: 'JR Hokkaidō / hybride' })[pre[0]] || 'préfixe de compagnie');
  if (num.length === 3 && !s.startsWith('キ')) {
    const h = +num[0], d = +num[1];
    add(num, `${h <= 3 ? '{直流|ちょくりゅう|courant continu}' : h <= 6 ? '{交直流|こうちょくりゅう|bicourant}' : h <= 8 ? '{交流|こうりゅう|alternatif}' : 'essai'} · ${d <= 4 ? 'banlieue / régional' : d <= 7 ? 'express' : '{特急|とっきゅう|express limité}'}`);
  } else add(num, 'série ' + num);
  if (car) { const c = +car; add('-' + car, `voiture n°${car}${c >= 100 ? ` · ${Math.floor(c / (c >= 1000 ? 1000 : 100)) * (c >= 1000 ? 1000 : 100)}番台` : ' · 0番台'}`); }
  return `<div class="decoder-out">${parts.join('')}</div>`;
};
function nenpyo() {
  const ev = [];
  D.trains.forEach(t => { if (t.y) ev.push([t.y, `Mise en service : [[t:${t.id}]]`]); if (t.end && t.end <= 2027) ev.push([t.end, `Retrait${t.end > 2026 ? ' prévu' : ''} : [[t:${t.id}]]`]); });
  D.lines.forEach(l => { if (l.open) ev.push([l.open, `Ouverture : [[l:${l.id}]]`]); });
  [[1872, 'Première ligne Shimbashi–Yokohama'], [1906, 'Loi de nationalisation des chemins de fer'], [1949, 'Création de la {日本国有鉄道|にほんこくゆうてつどう|JNR}'], [1987, 'Privatisation : naissance des 7 sociétés {JR|ジェイアール|Japan Railways}'], [1988, 'Ouverture du tunnel du Seikan et du Grand pont de Seto'], [2011, 'Séisme et tsunami du Tōhoku : lignes côtières dévastées'], [2015, 'Record du monde de la L0 à 603 km/h'], [2024, 'Hokuriku Shinkansen jusqu’à Tsuruga'], [2027, 'Fin prévue du 500系 et de la Doctor Yellow T5']].forEach(e => ev.push([e[0], '<b>' + e[1] + '</b>']));
  ev.sort((a, b) => a[0] - b[0]);
  const by = {}; ev.forEach(([y, t]) => (by[y] = by[y] || []).push(t));
  return `<p>Chronologie croisée des trains et des lignes de l’encyclopédie.</p><div class="timeline">${Object.entries(by).map(([y, list]) => `<div class="ev"><div class="y">${y}</div>${list.map(x => `<div class="small">${R(x)}</div>`).join('')}</div>`).join('')}</div>`;
}

/* ============================== 路線鉄 ============================== */
V.rosen = (tab = 'map', id) => {
  if (tab === 'line') return lineDetail(id);
  if (tab === 'co') return id ? coDetail(id) : coList();
  if (tab === 'learn') return V.learn('rosen');
  if (tab === 'quiz') return V.quiz('rosen');
  if (tab === 'list') {
    const TL = D.ltypes.reduce((o, t) => (o[t[0]] = t, o), {});
    const modes = {
      type: { label: 'Type, puis du nord au sud', cmp: T.cmp.lineType, group: l => l.type, title: g => `<ruby>${TL[g][1]}<rt>${TL[g][2]}</rt></ruby> ${TL[g][3]}` },
      region: { label: 'Région, du nord au sud', cmp: T.cmp.region, group: l => l._reg, title: g => T.regionName(g) },
      op: { label: 'Compagnie', cmp: (a, b) => (T.opRank[a.op] ?? 999) - (T.opRank[b.op] ?? 999) || T.cmp.lineType(a, b), group: l => l.op, title: opTitle },
      km: { label: 'Longueur', cmp: (a, b) => (b.km || 0) - (a.km || 0) },
      open: { label: 'Ouverture : les plus anciennes', cmp: (a, b) => (a.open || 9999) - (b.open || 9999) || T.cmp.lineType(a, b), group: l => T.decade(l.open), title: g => g },
      kana: { label: 'Nom (あいうえお)', cmp: (a, b) => ja(a.k, b.k) },
    };
    run(() => { T.bindSort('l', modes, byId(D.lines)); bindFilters(); });
    return T.frame('rosen', 'list', `${filters('l', 'Filtrer : 東海道, Tadami, gare de 姨捨…')}${chipRow('type', D.ltypes)}${regChips()}<div class="filters">${opSelect([...new Set(D.lines.map(l => l.op))])}${T.sortBar('l', modes)}</div><p class="small muted"><span data-count></span> lignes</p>
    <div class="grid" data-grid="l">${D.lines.map(l => `<a class="card pad-l" href="#/rosen/line/${l.id}" style="--c:${l.c}" data-id="${l.id}" data-type="${l.type}" data-op="${l.op}" data-reg="${l._regs.join(' ')}" data-f="${esc(T.norm(l.n + l.k + l.fr + D.ops[l.op].join(' ') + l.st.map(s => s[0] + s[1] + T.romaji(s[1])).join(' ')))}"><span class="stripe"></span>
      <h3 class="jp" style="margin:0"><ruby>${l.n}<rt>${l.k}</rt></ruby></h3><div class="small">${l.fr}</div><div class="meta">${opN(l.op)} · ${l.km} km · ${ends(l)}</div>
      ${P.has('rosen-ridden', l.id) ? '<span class="badge ok">乗車済 parcourue</span>' : ''}</a>`).join('')}</div>`);
  }
  /* Carte */
  run(async () => {
    const el = $('#bigmap'); if (!el) return;
    try {
      const { L, map } = await T.makeMap(el, { center: [36.5, 137.5], zoom: 5 });
      const drawn = drawLines(L, map, D.lines);
      const info = $('#mapInfo');
      const select = (l, pl) => {
        drawn.forEach(([x, p]) => p.setStyle({ opacity: x === l ? 1 : .25, weight: x === l ? 7 : (x.type === 'sk' ? 5 : 3.5) }));
        map.fitBounds(pl.getBounds(), { padding: [30, 30] });
        if (T._stLayer) T._stLayer.remove();
        T._stLayer = L.layerGroup(l.st.map(s => L.circleMarker([s[2], s[3]], { radius: 5, color: l.c, fillColor: '#fff', fillOpacity: 1, weight: 3 }).bindTooltip(`<span class="stlabel"><ruby>${s[0]}<rt>${s[1]}</rt></ruby> ${T.romaji(s[1])}</span>`, { permanent: l.st.length < 14, direction: 'right', className: 'stlabel', offset: [6, 0] }))).addTo(map);
        const trains = D.trains.filter(t => t.lines.includes(l.id));
        info.innerHTML = `<div class="panel" style="--sec:${l.c}"><h3 style="margin-top:0" class="jp"><ruby>${l.n}<rt>${l.k}</rt></ruby></h3><div class="sub">${l.fr} · ${opN(l.op)} · ${l.km} km</div>
          <p class="small">${R(l.d)}</p><p class="small"><b>Trains :</b> ${trains.map(t => `<a href="#/sharyo/train/${t.id}">${t.n}</a>`).join('、') || '—'}</p>
          <a class="btn primary sm" href="#/rosen/line/${l.id}">Fiche complète →</a> <button class="btn sm" id="mapReset">Toutes les lignes</button></div>`;
        $('#mapReset').onclick = () => { drawn.forEach(([x, p]) => p.setStyle({ opacity: .9, weight: x.type === 'sk' ? 5 : 3.5 })); T._stLayer && T._stLayer.remove(); map.setView([36.5, 137.5], 5); info.innerHTML = T._mapList; bindFilters(info); bindLineList(); };
      };
      drawn.forEach(([l, pl]) => pl.on('click', e => { L.DomEvent.stopPropagation(e); select(l, pl); }));
      const bindLineList = () => $$('[data-line]', info).forEach(a => a.onclick = ev => { ev.preventDefault(); const d = drawn.find(([l]) => l.id === a.dataset.line); select(d[0], d[1]); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      bindLineList();
      /* Identification de n’importe quelle voie via OpenStreetMap (Overpass, avec API OSM en secours) */
      map.on('click', async e => {
        const { lat, lng } = e.latlng; if (map.getZoom() < 9) { L.popup().setLatLng(e.latlng).setContent('Zoomez davantage (niveau 9+) puis cliquez sur une voie pour l’identifier.').openOn(map); return; }
        const pop = L.popup({ maxWidth: 320 }).setLatLng(e.latlng).setContent('Recherche des voies proches…').openOn(map);
        if (!navigator.onLine) { pop.setContent('Hors connexion : l’identification des voies nécessite Internet.'); return; }
        try { pop.setContent(T.railHtml(await T.identifyRail(lat, lng))); }
        catch (x) { pop.setContent('Les serveurs OpenStreetMap ne répondent pas pour le moment. Réessayez dans quelques secondes.'); }
      });
    } catch (e) { el.innerHTML = `<p style="padding:16px">${esc(e.message)}</p>`; }
  });
  T._mapList = `<div class="panel"><h3 style="margin-top:0">Lignes</h3>${filters('ml', 'Filtrer…')}<div>${D.lines.map(l => `<a href="#" data-line="${l.id}" data-f="${esc(T.norm(l.n + l.k + l.fr))}" style="display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--line);color:var(--ink)"><span style="width:14px;height:5px;border-radius:3px;background:${l.c};flex:none"></span><span class="jp"><ruby>${l.n}<rt>${l.k}</rt></ruby></span> <span class="small muted">${l.fr}</span></a>`).join('')}</div></div>`;
  run(() => bindFilters($('#mapInfo')));
  return T.frame('rosen', 'map', `<p class="small">${R('Carte du réseau : fond {地理院地図|ちりいんちず|carte officielle du GSI} en japonais + couche OpenRailwayMap qui montre <b>toutes</b> les voies ferrées du Japon. Les lignes de l’encyclopédie sont tracées en couleur (tracé simplifié entre gares principales) : cliquez dessus. Zoomez et cliquez n’importe où sur une voie pour l’identifier, même hors encyclopédie.')}</p>
  <div class="maplay"><div id="bigmap" class="map"></div><div class="mapside" id="mapInfo">${T._mapList}</div></div>`);
};
function lineDetail(id) {
  const l = lineOf(id); if (!l) return '<p>Ligne introuvable.</p>';
  const trains = D.trains.filter(t => t.lines.includes(l.id));
  const spots = D.spots.filter(s => s.line === l.id), views = D.views.filter(v => v.line === l.id);
  return T.frame('rosen', 'list', `<a class="back" href="#/rosen/list">← Toutes les lignes</a>
  <div class="cols"><div>
    <div class="title-jp"><ruby>${l.n}<rt>${l.k}</rt></ruby></div><div class="sub">${l.fr}</div>
    <div class="row"><a href="#/rosen/co/${l.op}">${T.opBadge(l.op)}</a><span class="badge">${l.km} km</span>${l.gauge ? `<span class="badge">${l.gauge} mm</span>` : ''}${l.elec ? `<span class="badge">⚡ ${esc(l.elec)}</span>` : ''}${l.open ? `<span class="badge">${l.open}</span>` : ''}${l.vmax ? `<span class="badge">${l.vmax} km/h max</span>` : ''}</div>
    <div class="collect">${T.collectBtn('rosen-ridden', l.id, 'nori', '乗車済 Parcourue', 10)}</div>
    <p>${R(l.d)}</p>
    ${l.ride || l.services ? `<div class="panel" style="--sec:${l.c}"><h3 style="margin-top:0">🚃 Bien l’emprunter</h3>${l.ride ? `<p>${R(l.ride)}</p>` : ''}${l.services ? `<p class="small"><b>Services :</b> ${R(l.services)}</p>` : ''}</div>` : ''}
    ${l.st.length < 2 ? '' : miniMap(async el => { const { L, map } = await T.makeMap(el); const [[, pl]] = drawLines(L, map, [l], { weight: 6 }); l.st.forEach(s => L.circleMarker([s[2], s[3]], { radius: 5, color: l.c, fillColor: '#fff', fillOpacity: 1, weight: 3 }).bindTooltip(`<ruby>${s[0]}<rt>${s[1]}</rt></ruby> ${T.romaji(s[1])}`).addTo(map)); map.fitBounds(pl.getBounds(), { padding: [20, 20] }); }, 'map')}
    <h3>📷 Photos</h3>${galleryBox(l.n + ' ' + l.fr.replace(/\(.*\)/, ''), 6)}
  </div><div>
    ${l.st.length ? `<div class="panel"><h3 style="margin-top:0">${l.full ? `Gares (${l.st.length})` : 'Gares principales'}</h3><ul class="stations" style="--c:${l.c}">${l.st.map(s => `<li>${stHtml(s)}</li>`).join('')}</ul><p class="small muted">${l.full ? 'Liste et positions : Wikidata (CC0).' : 'Sélection de gares ; liste complète sur Wikipedia.'}</p></div>` : `<div class="panel"><h3 style="margin-top:0">Terminus</h3><p class="jp">${ends(l) || '—'}</p></div>`}
    <div class="panel"><h3 style="margin-top:0">Trains qui y circulent</h3>${trains.length ? `<div class="row">${trains.map(t => `<a class="badge" href="#/sharyo/train/${t.id}">${T.tname(t.n)}</a>`).join('')}</div>` : '<p class="muted small">—</p>'}</div>
    ${spots.length ? `<div class="panel"><h3 style="margin-top:0">撮影地 Spots photo</h3>${spots.map(s => `<div><a href="#/tori/spot/${s.id}">${s.n}</a> <span class="small muted">${s.fr}</span></div>`).join('')}</div>` : ''}
    ${views.length ? `<div class="panel"><h3 style="margin-top:0">車窓 Paysages</h3>${views.map(v => `<div><a href="#/nori/view/${v.id}">${v.n}</a> <span class="small muted">${v.side}</span></div>`).join('')}</div>` : ''}
    ${extLinks(l.n, l.n + ' 前面展望')}
  </div></div>`, l.fr);
}

/* ---------- Compagnies ---------- */
const KINDS = [['jr', 'JRグループ', 'ジェイアールグループ', 'Groupe JR'], ['major', '大手私鉄', 'おおてしてつ', 'Grands privés'], ['metro', '地下鉄', 'ちかてつ', 'Métros'], ['urban', '都市鉄道', 'としてつどう', 'Lignes urbaines'], ['local', '地方鉄道', 'ちほうてつどう', 'Lignes régionales'], ['tram', '路面電車', 'ろめんでんしゃ', 'Tramways'], ['mono', 'モノレール・新交通', 'モノレール・しんこうつう', 'Monorails & AGT'], ['cable', 'ケーブルカー', 'ケーブルカー', 'Funiculaires'], ['rope', 'ロープウェイ', 'ロープウェイ', 'Téléphériques'], ['fret', '貨物', 'かもつ', 'Fret']];
const coKind = op => (D.co[op] || {}).kind || (/^JR/.test(op) ? 'jr' : D.lines.some(l => l.op === op) && D.lines.every(l => l.op !== op || l.type === 'rope') ? 'rope' : 'local');
function coList() {
  run(() => bindFilters());
  const codes = [...new Set([...D.lines.map(l => l.op), ...D.trains.map(t => t.op), ...Object.keys(D.co)])].filter(o => D.ops[o] && o !== 'JNR' && o !== 'PRIV');
  codes.sort((a, b) => D.ops[a][1].localeCompare(D.ops[b][1], 'ja'));
  return T.frame('rosen', 'co', `<p>${R('Toutes les compagnies de l’encyclopédie : {JR|ジェイアール|ex-chemins de fer nationaux}, {大手私鉄|おおてしてつ|grands groupes privés}, métros, {第三セクター|だいさんセクター|sociétés mixtes publiques-privées}, tramways, funiculaires et fret. Chaque fiche regroupe ses lignes et son matériel.')}</p>
  ${filters('c', 'Filtrer : Keikyū, 広島, monorail…')}${chipRow('kind', KINDS)}<p class="small muted"><span data-count></span> compagnies</p>
  <div class="grid">${codes.map(o => { const c = D.co[o] || {}, nl = D.lines.filter(l => l.op === o).length, nt = D.trains.filter(t => t.op === o).length;
    return `<a class="card pad-l" href="#/rosen/co/${o}" data-kind="${coKind(o)}" data-f="${esc(T.norm(D.ops[o].join(' ') + ' ' + (c.d || '')))}" style="--c:var(--sec)"><span class="stripe"></span><h3 class="jp" style="margin:0"><ruby>${D.ops[o][0]}<rt>${D.ops[o][1]}</rt></ruby></h3><div class="small">${D.ops[o][2]}</div><div class="meta">${nl} ligne(s) · ${nt} série(s)${c.km ? ' · ' + c.km + ' km' : ''}</div></a>`; }).join('')}</div>`);
}
function coDetail(op) {
  const o = D.ops[op]; if (!o) return '<p>Compagnie introuvable.</p>';
  const c = D.co[op] || {}, ls = D.lines.filter(l => l.op === op), ts = D.trains.filter(t => t.op === op);
  const kind = KINDS.find(k => k[0] === coKind(op));
  return T.frame('rosen', 'co', `<a class="back" href="#/rosen/co">← Compagnies</a>
  <div class="title-jp"><ruby>${o[0]}<rt>${o[1]}</rt></ruby></div><div class="sub">${o[2]}${kind ? ' · ' + R(`{${kind[1]}|${kind[2]}|${kind[3]}}`) : ''}</div>
  <div class="cols"><div>${c.d ? `<p>${R(c.d)}</p>` : ''}
    ${ls.some(l => l.st.length > 1) ? miniMap(async el => { const { L, map } = await T.makeMap(el); const d = drawLines(L, map, ls, { weight: 5 }); map.fitBounds(L.featureGroup(d.map(x => x[1])).getBounds(), { padding: [20, 20] }); }, 'map') : ''}
    <h3>Matériel roulant (${ts.length})</h3><div class="grid">${ts.map(t => trainCard(t)).join('') || '<p class="muted small">—</p>'}</div></div>
  <div><div class="panel"><dl class="dl">${c.est ? `<dt>Création</dt><dd>${c.est}</dd>` : ''}${c.km ? `<dt>Réseau</dt><dd>${c.km} km</dd>` : ''}${c.gauge ? `<dt>Écartement</dt><dd>${c.gauge}</dd>` : ''}${c.elec ? `<dt>Électrification</dt><dd>${esc(c.elec)}</dd>` : ''}${c.hq ? `<dt>Siège</dt><dd class="jp">${c.hq}</dd>` : ''}</dl></div>
    <div class="panel"><h3 style="margin-top:0">Lignes (${ls.length})</h3>${ls.map(l => `<div style="padding:4px 0;border-bottom:1px solid var(--line)"><a class="jp" href="#/rosen/line/${l.id}"><ruby>${l.n}<rt>${l.k}</rt></ruby></a> <span class="small muted">${l.fr} · ${l.km} km</span></div>`).join('') || '<p class="muted small">—</p>'}</div>
    ${extLinks(o[0])}</div></div>`, o[2]);
}

/* ============================== 運用鉄 ============================== */
V.unyo = (tab = 'list', id) => {
  if (tab === 'train') return unyoTrain(id);
  if (tab === 'learn') return V.learn('unyo');
  if (tab === 'quiz') return V.quiz('unyo');
  if (tab === 'basics') return T.frame('unyo', 'basics', `<div class="cols"><div>
   <div class="panel"><h3 style="margin-top:0">${R('{列車|れっしゃ|service} ≠ {編成|へんせい|rame}')}</h3><p>${R('Un {列車|れっしゃ|train (service)} est un horaire : « Nozomi 1 », « 1234M ». Un {編成|へんせい|rame} est un ensemble physique de voitures, identifié par un {編成番号|へんせいばんごう|numéro de rame} (ex. « トウ01 », « J1 », « X0 »). Le {運用|うんよう|roulement} est la suite de services qu’une rame effectue dans la journée, à partir de son {車両基地|しゃりょうきち|dépôt} et jusqu’à son retour.')}</p></div>
   <div class="panel"><h3 style="margin-top:0">Le ${R('{運用表|うんようひょう|tableau de roulement}')}</h3><p>${R('Chaque dépôt prépare des {運用番号|うんようばんごう|numéros de roulement} (ex. « 運用 23 »). Une rame est affectée chaque matin à un numéro de roulement ; le lendemain elle prend en général le numéro suivant, ce qui répartit les kilomètres. Les rames partent en {検査|けんさ|inspection} à intervalles réguliers ({交番検査|こうばんけんさ|tous les ~30 jours}, {重要部検査|じゅうようぶけんさ|tous les ~4 ans}, {全般検査|ぜんぱんけんさ|tous les ~8 ans}).')}</p></div>
   <div class="panel"><h3 style="margin-top:0">Ce que traque le 運用鉄</h3><ul>${['Les {ラッピング車|ラッピングしゃ|rames pelliculées} et livrées spéciales', 'Les {代走|だいそう|remplacements} (un autre type de train fait le service)', 'Les {回送|かいそう|haut-le-pied} et mouvements de dépôt', 'Les {甲種輸送|こうしゅゆそう|transferts de matériel neuf}, les {廃車回送|はいしゃかいそう|trains vers la casse}', 'La Doctor Yellow, les trains de mesure, les {試運転|しうんてん|marches d’essai}', 'Les rames uniques (1 seul exemplaire) et les {増結|ぞうけつ|renforts de composition}'].map(x => `<li>${R(x)}</li>`).join('')}</ul></div>
   </div><div><div class="panel"><h3 style="margin-top:0">Outils</h3><ul class="small"><li>${R('Les sites communautaires de suivi des affectations (« 運用情報 ») où les fans signalent les rames vues.')}</li><li>Les applications officielles qui montrent la position des trains en temps réel (JR East app, JR West 列車走行位置, Tokyo Metro…).</li><li>Les réseaux sociaux (mots-clés de la série + 運用).</li><li>Le « {貨物時刻表|かもつじこくひょう|horaire des trains de fret} » annuel de JR Freight.</li></ul></div>
   <div class="panel"><h3 style="margin-top:0">Lire une face avant</h3><p class="small">${R('Sur la face avant ou le flanc : {行先表示|いきさきひょうじ|girouette de destination}, {種別|しゅべつ|type de service}, {列車番号|れっしゃばんごう|numéro de train} (souvent visible en petit), {編成番号|へんせいばんごう|numéro de rame}. Photographier la face avant permet de reconstituer le roulement.')}</p></div></div></div>`);
  if (tab === 'ressha') { run(() => { const i = $('#rbIn'); const go = () => $('#rbOut').innerHTML = T.decodeRessha(i.value); i.addEventListener('input', go); $$('[data-ex]').forEach(b => b.onclick = () => { i.value = b.dataset.ex; go(); }); go(); });
    return T.frame('unyo', 'ressha', `<p>${R('Chaque circulation a un {列車番号|れっしゃばんごう|numéro de train}, affiché dans les horaires et souvent sur le train. Tapez-en un :')}</p>
    <div class="filters"><input class="input grow" id="rbIn" value="1325M"></div><div class="chips">${['1325M', '2044D', '9502M', '8061', '5070', '1M'].map(x => `<button class="chip" data-ex="${x}">${x}</button>`).join('')}</div><div id="rbOut"></div>
    <div class="note small">${R('Règles générales seulement : chaque compagnie et chaque région ont leurs exceptions. Les Shinkansen utilisent des numéros + A (ex. « 1A » = Nozomi 1).')}</div>`); }
  const umodes = { cat: TRAIN_MODES.cat, op: TRAIN_MODES.op, kana: TRAIN_MODES.kana };
  run(() => { T.bindSort('u', umodes, byId(D.trains)); bindFilters(); });
  return T.frame('unyo', 'list', `<p>${R('Partez d’un train pour connaître toutes les lignes où il circule ({運用線区|うんようせんく|lignes d’affectation}), son dépôt et ses services.')}</p>
  ${filters('u', 'Filtrer : E233, キハ40, Kintetsu…')}${chipRow('cat', Object.entries(D.cats).map(([k, v]) => [k, v[0], v[1], v[2]]))}<div class="filters">${T.sortBar('u', umodes)}</div>
  <div class="grid" data-grid="u">${D.trains.filter(t => t.st !== 'x' || t.lines.length).map(t => `<a class="card" href="#/unyo/train/${t.id}" data-id="${t.id}" data-cat="${t.cat}" data-f="${esc(T.norm(t.n + ' ' + t.q + ' ' + D.ops[t.op].join(' ') + t.lines.map(x => (lineOf(x) || {}).n).join(' ')))}">
    <div class="spread"><h3 class="jp" style="margin:0">${T.tname(t.n)}</h3>${T.badgeSt(t.st)}</div><div class="meta">${opN(t.op)}${t.depot && t.depot !== '—' ? ' · ' + t.depot : ''}</div>
    <div class="row" style="margin-top:6px">${t.lines.map(x => { const l = lineOf(x); return l ? `<span class="badge" style="border-color:${l.c}">${l.n}</span>` : ''; }).join('') || '<span class="small muted">lignes hors encyclopédie</span>'}</div></a>`).join('')}</div>`);
};
function unyoTrain(id) {
  const t = trainOf(id); if (!t) return '<p>Train introuvable.</p>';
  const ls = t.lines.map(lineOf).filter(Boolean);
  const km = ls.reduce((a, l) => a + l.km, 0);
  return T.frame('unyo', 'list', `<a class="back" href="#/unyo/list">← Du train aux lignes</a>
  <div class="title-jp">${T.tname(t.n)}</div><div class="sub">${t.nick ? R(t.nick) + ' · ' : ''}${opN(t.op)} · ${D.cats[t.cat][2]}</div>
  <div class="kpi"><div><b>${ls.length}</b><small>lignes d’affectation</small></div><div><b>${Math.round(km)}</b><small>km de lignes</small></div><div><b>${t.v || '—'}</b><small>km/h max</small></div><div><b class="small">${esc(t.cars)}</b><small>voitures</small></div></div>
  ${t.depot ? `<p><b>Dépôt :</b> <span class="jp">${t.depot}</span></p>` : ''}
  <div class="cols" style="margin-top:12px"><div>${ls.length ? miniMap(async el => { const { L, map } = await T.makeMap(el); const d = drawLines(L, map, ls, { weight: 6 }); map.fitBounds(L.featureGroup(d.map(x => x[1])).getBounds(), { padding: [20, 20] }); }, 'map') : '<p class="muted">Lignes non couvertes par l’encyclopédie.</p>'}</div>
  <div>${ls.map(l => `<div class="panel" style="--sec:${l.c}"><h3 style="margin:0" class="jp"><a href="#/rosen/line/${l.id}"><ruby>${l.n}<rt>${l.k}</rt></ruby></a></h3><div class="small muted">${l.fr} · ${ends(l)} · ${l.km} km</div>${l.services ? `<div class="small">${R(l.services)}</div>` : ''}</div>`).join('')}</div></div>
  <div class="panel"><h3 style="margin-top:0">À savoir</h3><p>${R(t.d)}</p><p class="small"><b>Conseil d’observation :</b> ${R(t.tip || '—')}</p></div>
  <p class="small"><a href="#/sharyo/train/${t.id}">Fiche technique et photos (車両鉄) →</a></p>`, t.n);
}
T.decodeRessha = raw => {
  const m = String(raw || '').trim().toUpperCase().match(/^(\d{1,5})([A-Z]?)$/);
  if (!m) return '<p class="muted">Format attendu : chiffres + lettre éventuelle (ex. 1325M).</p>';
  const [, num, suf] = m, n = +num, out = [];
  out.push(['Sens', n % 2 ? '{下り|くだり|descendant} (impair : s’éloigne de Tokyo / du point d’origine)' : '{上り|のぼり|montant} (pair : vers Tokyo)']);
  out.push(['Type de train', suf ? (D.ressha.suffix[suf] || D.ressha.suffix.other) : D.ressha.suffix['']]);
  if (suf === 'A') out[1][1] = 'Shinkansen (numérotation « A » de JR Central / West / Kyūshū)';
  if (num.length === 4) { const th = +num[0]; out.push(['Milliers', th >= 9 ? 'souvent {臨時列車|りんじれっしゃ|train spécial} ou {試運転|しうんてん|essai}' : th >= 6 ? 'souvent {臨時列車|りんじれっしゃ|train spécial / saisonnier}' : 'service régulier (le chiffre des milliers sépare souvent les types : omnibus, rapides, express…)']); }
  if (!suf && n >= 50 && n <= 9999 && num.length >= 4) out.push(['Fret ?', 'Sans lettre, un numéro à 4 chiffres est souvent un {貨物列車|かもつれっしゃ|train de marchandises}']);
  out.push(['Numéro', n < 100 ? 'petit numéro : souvent un train express ou un Shinkansen' : 'les deux derniers chiffres identifient le train dans la journée']);
  return `<div class="tablewrap"><table class="t">${out.map(([a, b]) => `<tr><th>${a}</th><td>${R(b)}</td></tr>`).join('')}</table></div>`;
};

/* ============================== 撮り鉄 ============================== */
V.tori = (tab = 'spots', id) => {
  if (tab === 'spot') return spotDetail(id);
  if (tab === 'learn') return V.learn('tori');
  if (tab === 'quiz') return V.quiz('tori');
  if (tab === 'tech') return T.frame('tori', 'tech', `<div class="grid lg">${D.photoTech.map(a => `<div class="panel"><h3 style="margin-top:0">${R(a.t)}</h3>${R(a.b)}</div>`).join('')}</div>`);
  if (tab === 'manners') return T.frame('tori', 'manners', `<div class="panel" style="max-width:820px"><h2 style="margin-top:0">${R('{撮り鉄|とりてつ|photographe ferroviaire} et {マナー|マナー|savoir-vivre}')}</h2>${R(D.manners)}</div>`);
  if (tab === 'sun') { run(() => sunTool()); return T.frame('tori', 'sun', `<p>${R('Choisissez un spot et une date : l’outil calcule la position du soleil heure par heure et indique quand la face du train sera en {順光|じゅんこう|lumière de face}, en {サイド光|サイドこう|lumière latérale} ou en {逆光|ぎゃっこう|contre-jour}. Orientation des spots approximative.')}</p>
    <div class="filters"><select class="input" id="sunSpot">${D.spots.map(s => `<option value="${s.id}">${s.n} — ${s.fr}</option>`).join('')}</select><input class="input" type="date" id="sunDate"></div><div id="sunOut"></div>`); }
  if (tab === 'photos') {
    run(() => { const sel = $('#phTrain'); const go = () => { const t = trainOf(sel.value); $('#phTitle').innerHTML = `${T.tname(t.n)} <a class="small" href="#/sharyo/train/${t.id}">fiche →</a>`; T.gallery($('#phBox'), t.q, 12); }; sel.onchange = go; go(); });
    return T.frame('tori', 'photos', `<p>Photothèque : choisissez un train pour afficher jusqu’à 12 photos libres de droits (Wikimedia Commons), avec la date, l’auteur et, quand la photo est géolocalisée, le lieu exact sur une carte. Cliquez sur une photo pour l’agrandir.</p>
    <div class="filters"><select class="input grow" id="phTrain">${Object.entries(D.cats).map(([k, c]) => `<optgroup label="${c[0]} — ${c[2]}">${D.trains.filter(t => t.cat === k).map(t => `<option value="${t.id}">${t.n}${t.nick ? ' (' + T.plain(t.nick) + ')' : ''}</option>`).join('')}</optgroup>`).join('')}</select></div>
    <h3 id="phTitle"></h3><div id="phBox"></div>`);
  }
  run(async () => {
    T.bindSort('s', PLACE_MODES, byId(D.spots)); bindFilters();
    const el = $('#spotMap'); try { const { L, map } = await T.makeMap(el, { center: [37, 138], zoom: 5 });
      D.spots.forEach(s => L.marker([s.lat, s.lng]).addTo(map).bindPopup(`<b><ruby>${s.n}<rt>${s.k}</rt></ruby></b><br>${s.fr}<br><a href="#/tori/spot/${s.id}">Fiche du spot →</a>`)); } catch (e) { el.innerHTML = esc(e.message); }
  });
  return T.frame('tori', 'spots', `<p>${R('Les {撮影地|さつえいち|spots photo} classiques, avec leur orientation, la meilleure lumière et la saison idéale.')}</p>
  <div id="spotMap" class="map sm" style="height:380px;margin-bottom:14px"></div>${filters('s', 'Filtrer : Fuji, SL, neige…', T.sortBar('s', PLACE_MODES))}${regChips()}
  <div class="grid" data-grid="s">${D.spots.map(s => { const l = lineOf(s.line); return `<a class="card pad-l" href="#/tori/spot/${s.id}" style="--c:${l ? l.c : 'var(--sec)'}" data-id="${s.id}" data-reg="${s._reg}" data-f="${esc(T.norm(s.n + s.k + s.fr + s.best + (l ? l.n + l.fr : '') + s.trains.map(x => (trainOf(x) || {}).n).join(' ')))}"><span class="stripe"></span><h3 class="jp" style="margin:0"><ruby>${s.n}<rt>${s.k}</rt></ruby></h3><div class="small">${s.fr}</div><div class="meta">${l ? l.n : ''} · ☀ ${esc(s.best)}</div><div class="dist small"></div>${P.has('tori-visited', s.id) ? '<span class="badge ok">訪問済</span>' : ''}</a>`; }).join('')}</div>`);
};
function spotDetail(id) {
  const s = D.spots.find(x => x.id === id); if (!s) return '<p>Spot introuvable.</p>';
  const l = lineOf(s.line);
  run(() => renderSun($('#spotSun'), s, new Date()));
  return T.frame('tori', 'spots', `<a class="back" href="#/tori/spots">← Spots photo</a>
  <div class="cols"><div><div class="title-jp"><ruby>${s.n}<rt>${s.k}</rt></ruby></div><div class="sub">${s.fr} · ${l ? `<a href="#/rosen/line/${l.id}">${l.n}</a>` : ''}</div>
  <div class="collect">${T.collectBtn('tori-visited', s.id, 'tori', '訪問済 J’y suis allé', 15)}</div>
  <p>${R(s.d)}</p>
  <div class="panel"><dl class="dl"><dt>Meilleur moment</dt><dd>${esc(s.best)}</dd><dt>Objectif</dt><dd>${esc(s.lens)}</dd><dt>Accès</dt><dd>${R(s.access)}</dd><dt>Orientation</dt><dd>objectif vers le ${T.dir(s.face)} (${s.face}°, approx.)</dd>
  <dt>Trains</dt><dd>${s.trains.map(x => { const t = trainOf(x); return t ? `<a href="#/sharyo/train/${t.id}">${t.n}</a>` : ''; }).join('、') || '—'}</dd></dl></div>
  <h3>☀ Lumière aujourd’hui</h3><div id="spotSun"></div><p class="small"><a href="#/tori/sun">Choisir une autre date →</a></p>
  <h3>📷 Photos de ce lieu</h3>${galleryBox(s.q, 6)}</div>
  <div>${miniMap(async el => { const { L, map } = await T.makeMap(el, { center: [s.lat, s.lng], zoom: 14 }); L.marker([s.lat, s.lng]).addTo(map).bindPopup(s.n).openPopup();
    const d = 0.004, a = s.face * Math.PI / 180; L.polyline([[s.lat, s.lng], [s.lat + d * Math.cos(a), s.lng + d * Math.sin(a) / Math.cos(s.lat * Math.PI / 180)]], { color: '#d3262f', weight: 4, dashArray: '6 6' }).addTo(map).bindTooltip('Direction de visée'); }, 'map')}
    <p class="small"><a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${s.lat},${s.lng}">Ouvrir dans Google Maps ↗</a></p></div></div>`, s.fr);
}
function renderSun(el, s, date) {
  if (!el) return; const y = date.getFullYear(), m = date.getMonth(), d = date.getDate();
  const hours = []; for (let h = 5; h <= 19; h++) { const t = new Date(Date.UTC(y, m, d, h - 9)); const sp = T.sun(t, s.lat, s.lng); hours.push([h, sp, T.light(sp, s.face)]); }
  const lab = { j: '順光', s: 'サイド', g: '逆光', n: '夜' };
  el.innerHTML = `<div class="sunbar">${hours.map(([h, sp, c]) => `<div class="sun-${c}" title="${h} h : soleil ${Math.round(sp.az)}° (${T.dir(sp.az)}), hauteur ${Math.round(sp.el)}°">${h}h<br>${lab[c]}</div>`).join('')}</div>
  <p class="small muted">${R('<span style="color:#1a8f4c">■</span> {順光|じゅんこう|lumière de face} <span style="color:#c98a00">■</span> {サイド光|サイドこう|latérale} <span style="color:#c8312b">■</span> {逆光|ぎゃっこう|contre-jour} <span style="color:#56607a">■</span> soleil couché. Heure du Japon (JST).')}</p>`;
}
function sunTool() {
  const sel = $('#sunSpot'), dt = $('#sunDate'); const now = new Date(); dt.value = now.toISOString().slice(0, 10);
  const go = () => { const s = D.spots.find(x => x.id === sel.value); const [y, m, d] = dt.value.split('-').map(Number); $('#sunOut').innerHTML = `<div class="panel"><h3 style="margin-top:0"><a href="#/tori/spot/${s.id}">${s.n}</a> — ${s.fr}</h3><p class="small">Objectif orienté vers le ${T.dir(s.face)} · ${esc(s.best)}</p><div id="sunBars"></div></div>`; renderSun($('#sunBars'), s, new Date(y, m - 1, d)); };
  sel.onchange = go; dt.onchange = go; go();
}

/* ============================== 乗り鉄 ============================== */
V.nori = (tab = 'views', id) => {
  if (tab === 'view') return viewDetail(id);
  if (tab === 'learn') return V.learn('nori');
  if (tab === 'quiz') return V.quiz('nori');
  if (tab === 'kippu') return T.frame('nori', 'kippu', `<div class="grid lg">${D.kippu.map(k => `<div class="panel"><h3 style="margin-top:0">${R(k.t)}</h3><p>${R(k.b)}</p></div>`).join('')}</div><div class="panel"><h3 style="margin-top:0">📷 Photographier depuis le train</h3>${R(D.windowTips)}</div>`);
  if (tab === 'kanko') {
    const list = D.trains.filter(t => t.cat === 'kanko' || /観光|ロマンス|リゾート|SL|トロッコ/.test(t.n + T.plain(t.nick) + t.d) || t.cat === 'sl');
    return T.frame('nori', 'kanko', `<p>${R('Les {観光列車|かんこうれっしゃ|trains touristiques} et {クルーズトレイン|クルーズトレイン|trains de croisière} : on y monte pour le voyage lui-même. Réservation souvent nécessaire des semaines à l’avance ; JR Kyūshū appelle les siens « {D&S列車|ディーアンドエスれっしゃ|trains Design & Story} ».')}</p>
    <div class="grid">${list.map(t => trainCard(t)).join('')}</div>`);
  }
  if (tab === 'kanjo') {
    run(() => bindFilters());
    const tot = D.lines.reduce((a, l) => a + l.km, 0), done = D.lines.filter(l => P.has('rosen-ridden', l.id)), dk = done.reduce((a, l) => a + l.km, 0);
    return T.frame('nori', 'kanjo', `<p>${R('Votre {乗りつぶし|のりつぶし|carnet de lignes parcourues}. Cochez chaque ligne parcourue en entier.')}</p>
    <div class="kpi"><div><b>${done.length} / ${D.lines.length}</b><small>lignes</small></div><div><b>${Math.round(dk).toLocaleString('fr-FR')} km</b><small>sur ${Math.round(tot).toLocaleString('fr-FR')} km</small></div><div><b>${Math.round(dk / tot * 100)} %</b><small>完乗率 taux de complétion</small></div></div>
    <div class="lvbar" style="margin:12px 0"><i style="width:${dk / tot * 100}%"></i></div>
    ${filters('k', 'Filtrer…')}<div class="grid sm">${D.lines.map(l => `<div class="card pad-l" style="--c:${l.c}" data-f="${esc(T.norm(l.n + l.k + l.fr))}"><span class="stripe"></span><div class="jp"><a href="#/rosen/line/${l.id}"><ruby>${l.n}<rt>${l.k}</rt></ruby></a></div><div class="small muted">${l.km} km</div>${T.collectBtn('rosen-ridden', l.id, 'nori', '乗車済', 10)}</div>`).join('')}</div>`);
  }
  run(async () => { T.bindSort('v', PLACE_MODES, byId(D.views)); bindFilters(); const el = $('#viewMap'); try { const { L, map } = await T.makeMap(el, { center: [37, 138], zoom: 5 }); D.views.forEach(v => L.marker([v.lat, v.lng]).addTo(map).bindPopup(`<b>${v.n}</b><br>${v.fr}<br><a href="#/nori/view/${v.id}">Voir →</a>`)); } catch (e) { el.innerHTML = esc(e.message); } });
  return T.frame('nori', 'views', `<p>${R('Les plus beaux {車窓|しゃそう|paysages vus de la fenêtre du train} : de quel côté s’asseoir, à quel moment, en quelle saison, et comment les photographier depuis l’intérieur.')}</p>
  <div id="viewMap" class="map sm" style="height:360px;margin-bottom:14px"></div>${filters('v', 'Filtrer : mer, Fuji, neige…', T.sortBar('v', PLACE_MODES))}${regChips()}
  <div class="grid" data-grid="v">${D.views.map(v => { const l = lineOf(v.line); return `<a class="card pad-l" href="#/nori/view/${v.id}" style="--c:${l ? l.c : 'var(--sec)'}" data-id="${v.id}" data-reg="${v._reg}" data-f="${esc(T.norm(v.n + v.k + v.fr + v.d + (l ? l.n : '')))}"><span class="stripe"></span><h3 class="jp" style="margin:0">${v.n}</h3><div class="small">${v.fr}</div><div class="meta">🪑 ${esc(v.side)}<br>🕒 ${esc(v.time)} · ${esc(v.season)}</div><div class="dist small"></div></a>`; }).join('')}</div>`);
};
function viewDetail(id) {
  const v = D.views.find(x => x.id === id); if (!v) return '<p>Paysage introuvable.</p>'; const l = lineOf(v.line);
  return T.frame('nori', 'views', `<a class="back" href="#/nori/views">← Paysages</a><div class="cols"><div>
  <div class="title-jp"><ruby>${v.n}<rt>${v.k}</rt></ruby></div><div class="sub">${v.fr} · ${l ? `<a href="#/rosen/line/${l.id}">${l.n}</a>` : ''}</div>
  <div class="collect">${T.collectBtn('nori-seen', v.id, 'nori', '見た Vu depuis le train', 8)}</div>
  <p>${R(v.d)}</p><div class="panel"><dl class="dl"><dt>Tronçon</dt><dd class="jp">${v.seg}</dd><dt>Côté</dt><dd>${esc(v.side)}</dd><dt>Moment</dt><dd>${esc(v.time)}</dd><dt>Saison</dt><dd>${esc(v.season)}</dd><dt>Conseil photo</dt><dd>${R(v.photo)}</dd></dl></div>
  <h3>📷 Photos</h3>${galleryBox(v.q, 6)}</div>
  <div>${miniMap(async el => { const { L, map } = await T.makeMap(el, { center: [v.lat, v.lng], zoom: 10 }); if (l) drawLines(L, map, [l], { weight: 5 }); L.marker([v.lat, v.lng]).addTo(map); }, 'map')}</div></div>`, v.fr);
}

/* ============================== 音鉄 ============================== */
const soundCard = s => `<div class="card"><div class="spread"><h3 class="jp" style="margin:0"><a href="#/oto/sound/${s.id}"><ruby>${s.n}<rt>${s.k}</rt></ruby></a></h3><span class="badge">${s.sub}</span></div><div class="small"><b>${s.fr}</b></div><p class="small">${R(s.d)}</p>
  <button class="btn sm" data-listen="${s.id}">🔊 Écouter ${s.files.length ? `(${s.files.length} extrait${s.files.length > 1 ? 's' : ''})` : '(recherche)'}</button> <a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(s.yt)}">▶ YouTube ↗</a><div class="snd" data-sid="${s.id}" style="margin-top:8px"></div></div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-listen]'); if (!b) return; const s = D.sounds.find(x => x.id === b.dataset.listen); const box = b.parentElement.querySelector('.snd[data-sid]'); b.remove(); T.soundList(box, s.files, s.q); });
V.oto = (tab = 'train', id) => {
  if (tab === 'sound') { const s = D.sounds.find(x => x.id === id); if (!s) return '<p>Son introuvable.</p>'; run(() => { const b = $('.snd[data-sid]'); T.soundList(b, s.files, s.q); });
    return T.frame('oto', s.cat === 'train' ? 'train' : 'eki', `<a class="back" href="#/oto/${s.cat === 'train' ? 'train' : 'eki'}">← Sons</a><div class="title-jp"><ruby>${s.n}<rt>${s.k}</rt></ruby></div><div class="sub">${s.fr}</div>
    <div class="collect">${T.collectBtn('oto-heard', s.id, 'oto', '聴いた Écouté', 3)}${T.collectBtn('oto-rec', s.id, 'oto', '録音した Enregistré moi-même', 15)}</div><p>${R(s.d)}</p>
    <h3>🔊 Extraits libres</h3><div class="snd" data-sid="${s.id}"></div><p class="small">Écouter plus : <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(s.yt)}">YouTube « ${esc(s.yt)} » ↗</a> · <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(s.q)}&title=Special:MediaSearch&type=audio">Commons ↗</a></p>`, s.fr); }
  if (tab === 'rec') return T.frame('oto', 'rec', `<div class="grid lg">${D.recGuide.map(a => `<div class="panel"><h3 style="margin-top:0">${R(a.t)}</h3>${R(a.b)}</div>`).join('')}</div>`);
  if (tab === 'learn') return V.learn('oto');
  if (tab === 'quiz') return V.quiz('oto');
  const cat = tab === 'eki' ? 'eki' : 'train';
  return T.frame('oto', cat, `<p>${cat === 'train' ? R('Les sons des trains : {モーター音|モーターおん|bruit des moteurs}, {走行音|そうこうおん|bruit de roulement}, avertisseurs, carillons. Extraits libres de Wikimedia Commons (chargés à la demande).') : R('Les sons des gares : {発車メロディ|はっしゃメロディ|mélodies de départ}, annonces, passages à niveau, portillons, carillons d’orientation.')}</p>
  <div class="grid lg">${D.sounds.filter(s => s.cat === cat).map(soundCard).join('')}</div>`);
};

/* ============================== 時刻表鉄 ============================== */
V.jikoku = (tab = 'read') => {
  const J = D.jikoku;
  if (tab === 'learn') return V.learn('jikoku');
  if (tab === 'quiz') return V.quiz('jikoku');
  if (tab === 'dia') return T.frame('jikoku', 'dia', `<div class="grid lg">${J.dia.map(a => `<div class="panel"><h3 style="margin-top:0">${R(a.t)}</h3>${R(a.b)}</div>`).join('')}</div>`);
  if (tab === 'records') return T.frame('jikoku', 'records', `<div class="tablewrap"><table class="t">${J.records.map(r => `<tr><th>${R(r[0])}</th><td>${R(r[1])}</td></tr>`).join('')}</table></div><p class="note small">Les horaires complets de toutes les lignes changent plusieurs fois par an : consultez les 時刻表 papier ou les sites officiels (liens dans l’onglet Lire un horaire).</p>`);
  if (tab === 'graph') { run(() => diagram()); return T.frame('jikoku', 'graph', `<p>${R('Une {ダイヤグラム|ダイヤグラム|graphique de circulation} représente le temps (horizontal) et les gares (vertical). Chaque train est une ligne oblique ({スジ|スジ|sillon}). Ligne fictive à double voie : les {普通|ふつう|omnibus} (bleu) desservent toutes les gares, les {快速|かいそく|rapides} (orange) seulement certaines. Un omnibus doit attendre dans une gare à {待避線|たいひせん|voie d’évitement} (中央, 港前) pour se laisser dépasser : c’est le {待避|たいひ|garage pour dépassement}. Modifiez les paramètres et observez !')}</p>
    <div class="panel"><div class="filters"><label>Intervalle des omnibus <input type="range" id="dgH" min="6" max="30" value="12"> <b id="dgHv"></b></label>
    <label>Rapides / heure <input type="range" id="dgN" min="0" max="4" value="2"> <b id="dgNv"></b></label>
    <label>Décalage des rapides <input type="range" id="dgO" min="0" max="29" value="3"> <b id="dgOv"></b></label>
    <label>Vitesse rapide <input type="range" id="dgV" min="60" max="120" value="90" step="5"> <b id="dgVv"></b></label></div>
    <div id="dgSvg"></div><p class="small" id="dgStat"></p></div>
    <div class="note small">${R('Défi du {スジ屋|スジや|dessinateur d’horaires} : trouvez un décalage qui minimise l’attente des omnibus tout en gardant un intervalle régulier ({等間隔|とうかんかく|cadencement}). Dans la réalité, il faut aussi gérer les trains de marchandises, les quais, les conducteurs et les rames !')}</div>`); }
  const tt = `<div class="tablewrap"><table class="tt"><tr><th>列車番号</th>${J.sample.trains.map(t => `<th>${t.no}</th>`).join('')}</tr><tr><th>種別</th>${J.sample.trains.map(t => `<th>${t.type}</th>`).join('')}</tr>${J.sample.st.map((s, i) => `<tr><td class="st">${s}${i === 0 ? ' 発' : i === J.sample.st.length - 1 ? ' 着' : ''}</td>${J.sample.trains.map(t => `<td>${t.t[i]}</td>`).join('')}</tr>`).join('')}</table></div>
  <p class="small">${R('Exemple stylisé (ligne fictive). 3201M est un {快速|かいそく|rapide} qui saute 川辺, 緑台 et 山下 (« レ ») et dépasse l’omnibus 1101M en route : il part 10 min après et arrive avant lui. 9001M est un {臨時|りんじ|spécial} (◆) qui ne va pas jusqu’au terminus (« ‖ »). Le « M » signale des trains électriques ; les numéros impairs sont des trains {下り|くだり|descendants}.')}</p>`;
  return T.frame('jikoku', 'read', `<div class="grid lg">${J.read.map(a => `<div class="panel"><h3 style="margin-top:0">${R(a.t)}</h3>${a.b === '__TT__' ? tt : R(a.b)}</div>`).join('')}</div>
  <div class="panel"><h3 style="margin-top:0">Consulter les vrais horaires</h3><ul><li><a target="_blank" rel="noopener" href="https://www.jreast-timetable.jp/">JR東日本 時刻表 (par gare) ↗</a></li><li><a target="_blank" rel="noopener" href="https://www.jr-odekake.net/eki/">JRおでかけネット — horaires JR West ↗</a></li><li><a target="_blank" rel="noopener" href="https://transit.yahoo.co.jp/">Yahoo!乗換案内 ↗</a></li><li><a target="_blank" rel="noopener" href="https://www.jorudan.co.jp/">ジョルダン ↗</a></li><li><a target="_blank" rel="noopener" href="https://www.odpt.org/">ODPT — données ouvertes ↗</a></li></ul></div>`);
};
function diagram() {
  const K = [0, 3, 7, 11, 16, 20, 25], names = ['始発駅', '中央', '川辺', '緑台', '港前', '山下', '終点'], kana = ['しはつえき', 'ちゅうおう', 'かわべ', 'みどりだい', 'みなとまえ', 'やました', 'しゅうてん'], siding = new Set([1, 4]), rStops = new Set([0, 1, 4, 6]);
  const vL = 55, dwell = 0.5, span = 120;
  const draw = () => {
    const H = +$('#dgH').value, N = +$('#dgN').value, O = +$('#dgO').value, vR = +$('#dgV').value;
    $('#dgHv').textContent = H + ' min'; $('#dgNv').textContent = N; $('#dgOv').textContent = O + ' min'; $('#dgVv').textContent = vR + ' km/h';
    /* rapides */
    const rapids = []; if (N) for (let t = O; t < span; t += 60 / N) { const arr = [], dep = []; let x = t; for (let s = 0; s < K.length; s++) { if (s) x += (K[s] - K[s - 1]) / vR * 60; arr[s] = x; if (rStops.has(s) && s && s < K.length - 1) x += dwell; dep[s] = x; } rapids.push({ arr, dep }); }
    /* omnibus avec attente en gare d’évitement */
    const locals = []; let waits = 0, waitMin = 0;
    for (let t0 = 0; t0 < span; t0 += H) {
      const arr = [], dep = [], wait = []; let x = t0; arr[0] = x; dep[0] = x;
      for (let s = 1; s < K.length; s++) {
        x += (K[s] - K[s - 1]) / vL * 60; arr[s] = x; let d = s < K.length - 1 ? x + dwell : x;
        if (siding.has(s)) {
          const nx = [...siding, K.length - 1].filter(i => i > s).sort((a, b) => a - b)[0];
          const lArrNext = d + (K[nx] - K[s]) / vL * 60 + dwell * (nx - s - 1);
          rapids.forEach(r => { if (r.dep[s] >= arr[s] - 0.01 && r.arr[nx] < lArrNext + 1 && r.dep[s] + 1 > d) { d = r.dep[s] + 1; } });
          if (d > x + dwell + 0.01) { waits++; waitMin += d - x - dwell; wait.push(s); }
        }
        dep[s] = d; x = d;
      }
      locals.push({ arr, dep, wait });
    }
    /* conflits : dépassement entre deux gares */
    let conflicts = 0; const marks = [];
    locals.forEach(l => rapids.forEach(r => { for (let s = 0; s < K.length - 1; s++) { if (l.dep[s] < r.dep[s] && l.arr[s + 1] > r.arr[s + 1]) { conflicts++; const t = (l.dep[s] + r.dep[s]) / 2; marks.push([Math.max(l.dep[s], r.dep[s]), (K[s] + K[s + 1]) / 2]); } } }));
    const W = 900, Hh = 360, pl = 70, pr = 10, pt = 16, pb = 26, X = t => pl + t / span * (W - pl - pr), Y = k => pt + k / K[K.length - 1] * (Hh - pt - pb);
    const path = (o, c, w) => { let d = ''; for (let s = 0; s < K.length; s++) { d += (s ? 'L' : 'M') + X(o.arr[s]).toFixed(1) + ' ' + Y(K[s]).toFixed(1); d += 'L' + X(o.dep[s]).toFixed(1) + ' ' + Y(K[s]).toFixed(1); } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
    let svg = `<svg viewBox="0 0 ${W} ${Hh}" class="diagram" role="img" aria-label="Diagramme horaire">`;
    for (let m = 0; m <= span; m += 10) svg += `<line x1="${X(m)}" x2="${X(m)}" y1="${pt}" y2="${Hh - pb}" stroke="currentColor" opacity="${m % 60 ? .08 : .25}"/><text x="${X(m)}" y="${Hh - 8}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".7">${6 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}</text>`;
    K.forEach((k, i) => svg += `<line x1="${pl}" x2="${W - pr}" y1="${Y(k)}" y2="${Y(k)}" stroke="currentColor" opacity="${siding.has(i) ? .35 : .15}" ${siding.has(i) ? 'stroke-dasharray="4 3"' : ''}/><text x="${pl - 6}" y="${Y(k) + 4}" font-size="12" text-anchor="end" fill="currentColor" font-family="Noto Sans JP">${names[i]}</text><text x="${pl - 6}" y="${Y(k) - 9}" font-size="8" text-anchor="end" fill="currentColor" opacity=".7" font-family="Noto Sans JP">${kana[i]}</text>`);
    rapids.forEach(r => svg += path(r, '#e8581c', 2.4)); locals.forEach(l => svg += path(l, '#0b6fc2', 1.8));
    locals.forEach(l => l.wait.forEach(s => svg += `<circle cx="${X(l.dep[s])}" cy="${Y(K[s])}" r="4.5" fill="none" stroke="#1a8f4c" stroke-width="2"/>`));
    marks.forEach(([t, k]) => svg += `<text x="${X(t)}" y="${Y(k) + 5}" font-size="16" font-weight="900" fill="#c8312b" text-anchor="middle">✕</text>`);
    svg += '</svg>';
    $('#dgSvg').innerHTML = svg;
    $('#dgStat').innerHTML = R(`<span style="color:#0b6fc2">━</span> {普通|ふつう|omnibus} · <span style="color:#e8581c">━</span> {快速|かいそく|rapide} · <span style="color:#1a8f4c">○</span> {待避|たいひ|attente de dépassement} : <b>${waits}</b> (${waitMin.toFixed(1)} min perdues au total) · <span style="color:#c8312b">✕</span> dépassements impossibles hors gare : <b>${conflicts}</b>${conflicts ? ' — changez le décalage !' : ' — horaire valide ✔'}`);
  };
  $$('#dgH,#dgN,#dgO,#dgV').forEach(i => i.addEventListener('input', draw)); draw();
}

/* ============================== 廃線マニア ============================== */
V.haisen = (tab = 'list', id) => {
  if (tab === 'item') { const h = D.haisen.find(x => x.id === id); if (!h) return '<p>Site introuvable.</p>';
    return T.frame('haisen', 'list', `<a class="back" href="#/haisen/list">← Sites</a><div class="cols"><div>
    <div class="title-jp"><ruby>${h.n}<rt>${h.k}</rt></ruby></div><div class="sub">${h.fr} · ${h.pref}</div>
    <div class="row"><span class="badge">開業 ${h.opened}</span><span class="badge ko">廃止 ${h.closed}</span><span class="badge">${({ line: '廃線 ligne', station: '廃駅 gare', bridge: '橋梁 pont', tunnel: '隧道 tunnels', museum: '保存 musée' })[h.type]}</span></div>
    <div class="collect">${T.collectBtn('haisen-visited', h.id, 'haisen', '訪問済 Visité', 15)}</div>
    <p>${R(h.d)}</p><div class="panel"><dl class="dl"><dt>Vestiges</dt><dd>${R(h.remains)}</dd><dt>Accès</dt><dd>${R(h.access)}</dd></dl></div>
    <h3>📷 Photos</h3>${galleryBox(h.q, 8)}</div>
    <div>${miniMap(async el => { const { L, map } = await T.makeMap(el, { center: [h.lat, h.lng], zoom: 14 }); L.marker([h.lat, h.lng]).addTo(map).bindPopup(h.n).openPopup(); }, 'map')}
    <p class="small">${R('Astuce : dans la carte, choisissez « 航空写真 (photo aérienne) » et activez OpenRailwayMap, qui affiche aussi les voies {廃線|はいせん|abandonnées} en pointillés. Pour remonter le temps : <a target="_blank" rel="noopener" href="https://maps.gsi.go.jp/#15/' + h.lat + '/' + h.lng + '/&base=std&ls=std%7Cort_old10&blend=0&disp=11&vs=c1g1j0h0k0l0u0t0z0r0s0m0f1">地理院地図 — photos aériennes 1961-1969 ↗</a>')}</p>
    ${extLinks(h.n.replace(/ \(.*/, ''), h.n + ' 廃線跡')}</div></div>`, h.fr); }
  if (tab === 'iko') return T.frame('haisen', 'iko', `<div class="panel" style="max-width:860px">${R(D.iko)}</div>`);
  if (tab === 'learn') return V.learn('haisen');
  if (tab === 'quiz') return V.quiz('haisen');
  const hmodes = { region: PLACE_MODES.region, closed: { label: 'Fermeture : les plus récentes', cmp: (a, b) => b.closed - a.closed, group: h => T.decade(h.closed), title: g => g }, near: PLACE_MODES.near, kana: PLACE_MODES.kana };
  run(async () => { T.bindSort('h', hmodes, byId(D.haisen)); bindFilters(); const el = $('#hsMap'); try { const { L, map } = await T.makeMap(el, { center: [37.5, 138], zoom: 5 }); D.haisen.forEach(h => L.circleMarker([h.lat, h.lng], { radius: 7, color: '#8a5a2b', fillColor: '#e7c9a1', fillOpacity: 1, weight: 3 }).addTo(map).bindPopup(`<b><ruby>${h.n}<rt>${h.k}</rt></ruby></b><br>${h.fr} (${h.closed})<br><a href="#/haisen/item/${h.id}">Voir →</a>`)); } catch (e) { el.innerHTML = esc(e.message); } });
  return T.frame('haisen', 'list', `<p>${R('{廃線|はいせん|lignes abandonnées}, {廃駅|はいえき|gares fermées}, ponts et tunnels oubliés, musées de lignes disparues. Le Japon ferme encore des lignes rurales chaque année.')}</p>
  <div id="hsMap" class="map sm" style="height:380px;margin-bottom:14px"></div>${filters('h', 'Filtrer : Hokkaidō, pont, 1987…', T.sortBar('h', hmodes))}
  ${chipRow('type', [['line', '廃線', 'はいせん', 'lignes'], ['station', '廃駅', 'はいえき', 'gares'], ['bridge', '橋梁', 'きょうりょう', 'ponts'], ['tunnel', '隧道', 'ずいどう', 'tunnels'], ['museum', '保存', 'ほぞん', 'musées']])}
  ${regChips()}<div class="grid" data-grid="h">${D.haisen.map(h => `<a class="card pad-l" href="#/haisen/item/${h.id}" data-id="${h.id}" data-reg="${h._reg}" data-type="${h.type}" data-f="${esc(T.norm(h.n + h.k + h.fr + h.pref + h.closed + h.d))}" style="--c:#8a5a2b"><span class="stripe"></span><h3 class="jp" style="margin:0">${h.n}</h3><div class="small">${h.fr}</div><div class="meta">${h.pref} · fermé en ${h.closed}</div><div class="dist small"></div>${P.has('haisen-visited', h.id) ? '<span class="badge ok">訪問済</span>' : ''}</a>`).join('')}</div>`);
};

/* ============================== 駅弁鉄 ============================== */
V.ekiben = (tab = 'list', id) => {
  if (tab === 'item') { const b = D.ekiben.find(x => x.id === id); if (!b) return '<p>Ekiben introuvable.</p>';
    return T.frame('ekiben', 'list', `<a class="back" href="#/ekiben/list">← Catalogue</a><div class="cols"><div>
    <div class="title-jp"><ruby>${b.n}<rt>${b.k}</rt></ruby></div><div class="sub">${b.fr}</div>
    <div class="collect">${T.collectBtn('ekiben-eaten', b.id, 'ekiben', '食べた Goûté', 10)}</div>
    <p>${R(b.d)}</p><div class="panel"><dl class="dl"><dt>Gare</dt><dd>${R(`{${b.st}駅|${b.stk}えき|gare de ${T.romaji(b.stk)}}`)}</dd><dt>Ligne</dt><dd class="jp">${b.line}</dd><dt>Département</dt><dd class="jp">${b.pref}</dd><dt>Fabricant</dt><dd>${b.makerk ? R(`{${b.maker}|${b.makerk}|}`) : b.maker}</dd><dt>Prix</dt><dd>${T.yen(b.price)} <span class="small muted">(indicatif, à vérifier)</span></dd><dt>Depuis</dt><dd>${b.since}</dd></dl></div>
    <h3>📷 Photos</h3>${galleryBox(b.q, 6)}</div>
    <div>${miniMap(async el => { const { L, map } = await T.makeMap(el, { center: [b.lat, b.lng], zoom: 13, orm: true }); L.marker([b.lat, b.lng]).addTo(map).bindPopup(b.st + '駅').openPopup(); }, 'map')}${extLinks(b.n + ' 駅弁')}</div></div>`, b.fr); }
  if (tab === 'bunka') return T.frame('ekiben', 'bunka', `<div class="grid lg">${D.ekibenCulture.map(a => `<div class="panel"><h3 style="margin-top:0">${R(a.t)}</h3>${R(a.b)}</div>`).join('')}</div>`);
  if (tab === 'learn') return V.learn('ekiben');
  if (tab === 'quiz') return V.quiz('ekiben');
  const emodes = { region: PLACE_MODES.region, near: PLACE_MODES.near, price: { label: 'Prix croissant', cmp: (a, b) => a.price - b.price }, kana: PLACE_MODES.kana };
  run(async () => { T.bindSort('e', emodes, byId(D.ekiben)); bindFilters(); const el = $('#ebMap'); try { const { L, map } = await T.makeMap(el, { center: [37.5, 138], zoom: 5, orm: false }); D.ekiben.forEach(b => L.circleMarker([b.lat, b.lng], { radius: 7, color: '#c2410c', fillColor: '#fed7aa', fillOpacity: 1, weight: 3 }).addTo(map).bindPopup(`<b><ruby>${b.n}<rt>${b.k}</rt></ruby></b><br>${b.st}駅 · ${T.yen(b.price)}<br><a href="#/ekiben/item/${b.id}">Voir →</a>`)); } catch (e) { el.innerHTML = esc(e.message); } });
  return T.frame('ekiben', 'list', `<p>${R('Les {駅弁|えきべん|bentō de gare} incontournables, gare par gare. Prix indicatifs : ils augmentent régulièrement.')}</p>
  <div id="ebMap" class="map sm" style="height:360px;margin-bottom:14px"></div>${filters('e', 'Filtrer : crabe, 仙台, bœuf…', T.sortBar('e', emodes))}${regChips()}
  <div class="grid" data-grid="e">${D.ekiben.map(b => `<a class="card pad-l" href="#/ekiben/item/${b.id}" data-id="${b.id}" data-reg="${b._reg}" data-f="${esc(T.norm(b.n + b.k + b.fr + b.st + b.stk + T.romaji(b.stk) + b.maker + b.pref + b.d))}" style="--c:#c2410c"><span class="stripe"></span><h3 class="jp" style="margin:0"><ruby>${b.n}<rt>${b.k}</rt></ruby></h3><div class="small">${b.fr}</div><div class="meta"><span class="jp">${b.st}駅</span> (${T.romaji(b.stk)}) · ${T.yen(b.price)}</div><div class="dist small"></div>${P.has('ekiben-eaten', b.id) ? '<span class="badge ok">食べた</span>' : ''}</a>`).join('')}</div>
  <p class="note small">Plus de 2 000 ekiben existent au Japon, et beaucoup sont saisonniers ou éphémères. Ce catalogue rassemble les grands classiques ; pour l’offre du jour, voyez les kiosques de gare et le site de l’ekibenya Matsuri.</p>`);
};
})();
