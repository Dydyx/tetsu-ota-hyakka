'use strict';
/* Glossaire automatique + générateurs de questions + progression */
(() => {
const D = T.data;

/* ---------- Glossaire : collecte de tous les termes {kanji|kana|fr} par section ---------- */
const srcBySec = {
  sharyo: () => [D.trains, D.learn.sharyo, D.yogo], rosen: () => [D.lines, D.learn.rosen, D.co], unyo: () => [D.learn.unyo, D.ressha],
  tori: () => [D.spots, D.photoTech, D.manners, D.learn.tori], nori: () => [D.views, D.kippu, D.windowTips, D.learn.nori],
  oto: () => [D.sounds, D.recGuide, D.learn.oto], jikoku: () => [D.jikoku, D.learn.jikoku], haisen: () => [D.haisen, D.iko, D.learn.haisen],
  ekiben: () => [D.ekiben, D.ekibenCulture, D.learn.ekiben],
};
const gloss = new Map();
function walk(v, sec) {
  if (typeof v === 'string') { for (const m of v.matchAll(T.TERM_RE)) { const [, k, r, f] = m; if (!f || !f.trim()) continue; const g = gloss.get(k) || { k, r, f, secs: new Set() }; if (!g.r && r) g.r = r; if (f.length < g.f.length || !g.f) g.f = f; g.secs.add(sec); gloss.set(k, g); } }
  else if (Array.isArray(v)) v.forEach(x => walk(x, sec));
  else if (v && typeof v === 'object') Object.values(v).forEach(x => walk(x, sec));
}
Object.entries(srcBySec).forEach(([sec, f]) => walk(f(), sec));
/* Entrées du glossaire rédigées (D.yogo) : définition détaillée, priorité sur la traduction courte */
for (const y of D.yogo || []) { const g = gloss.get(y.k) || { k: y.k, r: y.r, f: y.f, secs: new Set() }; g.r = y.r || g.r; g.f = y.f; g.d = y.d; g.secs.add(y.sec || 'sharyo'); gloss.set(y.k, g); }
T.glossary = [...gloss.values()].sort((a, b) => (a.r || a.k).localeCompare(b.r || b.k, 'ja'));

/* ---------- Progression ---------- */
const P = T.progress = {
  get: () => T.store.get('profile', { xp: {}, missions: {}, collect: {}, errors: [], history: [] }),
  save: p => T.store.set('profile', p),
  addXp(sec, n) { const p = P.get(); p.xp[sec] = (p.xp[sec] || 0) + n; P.save(p); T.updateNav && T.updateNav(); },
  xp: sec => (P.get().xp[sec] || 0),
  total: () => Object.values(P.get().xp).reduce((a, b) => a + b, 0),
  level(xp) { const L = D.levels; let i = 0; while (i + 1 < L.length && xp >= L[i + 1].xp) i++; const cur = L[i], nxt = L[i + 1]; return { i, cur, nxt, pct: nxt ? Math.round((xp - cur.xp) / (nxt.xp - cur.xp) * 100) : 100 }; },
  has: (type, id) => !!(P.get().collect[type] || {})[id],
  toggle(type, id, sec, xp = 5) {
    const p = P.get(); p.collect[type] = p.collect[type] || {};
    if (p.collect[type][id]) { delete p.collect[type][id]; p.xp[sec] = Math.max(0, (p.xp[sec] || 0) - xp); }
    else { p.collect[type][id] = Date.now(); p.xp[sec] = (p.xp[sec] || 0) + xp; }
    P.save(p); T.updateNav && T.updateNav(); return !!p.collect[type][id];
  },
  count: type => Object.keys(P.get().collect[type] || {}).length,
};
T.collectSilently = (type, id) => { if (!id || P.has(type, id)) return; P.toggle(type, id, 'oto', 2); };
T.collectBtn = (type, id, sec, label, xp = 5) => {
  const on = P.has(type, id);
  return `<button class="btn sm ${on ? 'on' : ''}" data-collect="${type}|${id}|${sec}|${xp}" aria-pressed="${on}"><span class="ck">${on ? '✓' : '＋'}</span> ${label}</button>`;
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-collect]'); if (!b) return;
  const [type, id, sec, xp] = b.dataset.collect.split('|');
  const on = P.toggle(type, id, sec, +xp);
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  const ck = b.querySelector('.ck'); if (ck) ck.textContent = on ? '✓' : '＋';
  if (on) T.toast(`+${xp} XP · ${T.data.sections.find(s => s.id === sec).k}`);
});

/* ---------- Générateurs de questions ---------- */
const opName = id => (D.ops[id] || [id])[0];
const L = D.lines, TR = D.trains;
const lineName = id => { const l = L.find(x => x.id === id); return l ? l.n : id; };
function mc(q, right, pool, e, l = 1, extra = {}) {
  const wrong = T.pick([...new Set(pool.filter(x => x && x !== right))], 3);
  if (wrong.length < 3) return null;
  return { q, a: [right, ...wrong], e, l, ...extra };
}
const G = {
  sharyo() {
    const out = [];
    TR.forEach(t => {
      out.push(mc(`Quelle compagnie exploite (ou a exploité) le <b>${T.tname(t.n)}</b> ?`, opName(t.op), Object.values(D.ops).map(o => o[0]), t.d, 1));
      if (t.y) out.push(mc(`En quelle année le <b>${T.tname(t.n)}</b> a-t-il été mis en service ?`, String(t.y), [t.y - 9, t.y - 4, t.y + 5, t.y + 11, t.y - 15].map(String), `${t.n} : ${t.y}.`, 3));
      if (t.v && t.v > 30) out.push(mc(`Quelle est la vitesse maximale en service du <b>${T.tname(t.n)}</b> ?`, t.v + ' km/h', [...new Set(TR.filter(x => x.v).map(x => x.v + ' km/h'))], `${t.n} : ${t.v} km/h.`, 3));
      out.push(mc(`À quelle catégorie appartient le <b>${T.tname(t.n)}</b> ?`, D.cats[t.cat][0], Object.values(D.cats).map(c => c[0]), `${t.n} : ${D.cats[t.cat][2]}.`, 1));
      if (t.nick) out.push(mc(`Quel train porte le surnom ${T.R(t.nick)} ?`, t.n, TR.filter(x => x.cat === t.cat || Math.random() < .3).map(x => x.n), t.d, 2));
    });
    return out;
  },
  rosen() {
    const out = [];
    L.forEach(l => {
      if (l.st.length < 2) return;
      const a = l.st[0][0], b = l.st[l.st.length - 1][0];
      out.push(mc(`Quelle compagnie exploite la <b><ruby>${l.n}<rt>${l.k}</rt></ruby></b> ?`, opName(l.op), Object.values(D.ops).map(o => o[0]), `${l.fr} : ${opName(l.op)}.`, 1));
      if (!l.loop) out.push(mc(`Quelle ligne relie <b>${a}</b> et <b>${b}</b> (tracé principal) ?`, l.n, L.map(x => x.n), `${l.fr}.`, 2));
      const st = T.pick(l.st.slice(1, -1), 1)[0];
      if (st) { const others = L.filter(x => x.id !== l.id && !x.st.some(s => s[0] === st[0])).map(x => x.n); out.push(mc(`Sur quelle ligne se trouve la gare de <b><ruby>${st[0]}<rt>${st[1]}</rt></ruby></b> ?`, l.n, others, `${st[0]} (${st[1]}) — ${l.fr}.`, 2)); }
      if (l.open) out.push(mc(`En quelle année a ouvert (au moins en partie) la <b>${l.n}</b> ?`, String(l.open), [l.open - 12, l.open + 7, l.open - 25, l.open + 18].map(String), `${l.fr} : ${l.open}.`, 3));
      out.push(mc(`Quel est l’écartement de la <b>${l.n}</b> ?`, l.gauge + ' mm', ['1067 mm', '1435 mm', '762 mm', '1372 mm', '1000 mm'], `${l.gauge} mm.`, 3));
    });
    return out;
  },
  unyo() {
    const out = [];
    TR.filter(t => t.lines.length).forEach(t => {
      const right = lineName(T.pick(t.lines, 1)[0]);
      out.push(mc(`Sur quelle ligne circule le <b>${T.tname(t.n)}</b> ?`, right, L.filter(l => !t.lines.includes(l.id)).map(l => l.n), `${t.n} : ${t.lines.map(lineName).join('、')}.`, 2));
    });
    L.forEach(l => {
      const on = TR.filter(t => t.lines.includes(l.id) && t.st !== 'x'); if (!on.length) return;
      const r = T.pick(on, 1)[0];
      out.push(mc(`Quel train peut-on voir sur la <b>${l.n}</b> ?`, r.n, TR.filter(t => !t.lines.includes(l.id)).map(t => t.n), `Sur la ${l.fr} : ${on.map(t => t.n).join('、')}.`, 2));
    });
    TR.filter(t => t.depot && t.depot !== '—').forEach(t => out.push(mc(`À quel dépôt est rattaché le <b>${T.tname(t.n)}</b> (principalement) ?`, t.depot, TR.map(x => x.depot), `${t.n} : ${t.depot}.`, 3)));
    return out;
  },
  tori() {
    const out = [];
    D.spots.forEach(s => {
      out.push(mc(`Le spot <b><ruby>${s.n}<rt>${s.k}</rt></ruby></b> se trouve sur quelle ligne ?`, lineName(s.line), L.map(l => l.n), `${s.fr} — ${s.d}`, 2));
      out.push(mc(`Quel est le meilleur moment pour le spot « ${s.fr} » ?`, s.best, D.spots.map(x => x.best), s.d, 3));
    });
    return out;
  },
  nori() {
    const out = [];
    D.views.forEach(v => {
      out.push(mc(`Sur quelle ligne voit-on « ${v.fr} » depuis le train ?`, lineName(v.line), L.map(l => l.n), v.d, 1));
      if (v.side && v.side.length < 70) out.push(mc(`De quel côté s’asseoir pour « ${v.fr} » (${v.seg}) ?`, v.side, D.views.map(x => x.side).filter(x => x.length < 70), v.d, 3));
    });
    return out;
  },
  oto() {
    return D.sounds.map(s => mc(`Que désigne <b><ruby>${s.n}<rt>${s.k}</rt></ruby></b> ?`, s.fr, D.sounds.map(x => x.fr), s.d, 1));
  },
  jikoku() {
    return D.jikoku.records.map(r => mc(`Record : ${T.plain(r[0])} ?`, T.plain(r[1]), D.jikoku.records.map(x => T.plain(x[1])), T.plain(r[1]), 2));
  },
  haisen() {
    const out = [];
    D.haisen.forEach(h => {
      out.push(mc(`En quelle année a fermé <b><ruby>${h.n}<rt>${h.k}</rt></ruby></b> ?`, String(h.closed), [...new Set(D.haisen.map(x => String(x.closed)))], h.d, 2));
      out.push(mc(`Dans quel département se trouve « ${h.fr} » ?`, h.pref, [...new Set(D.haisen.map(x => x.pref))], `${h.fr} : ${h.pref}.`, 3));
    });
    return out;
  },
  ekiben() {
    const out = [];
    D.ekiben.forEach(b => {
      out.push(mc(`Dans quelle gare est né le <b><ruby>${b.n}<rt>${b.k}</rt></ruby></b> ?`, `${b.st}駅`, D.ekiben.map(x => x.st + '駅'), b.d, 1));
      out.push(mc(`Quel fabricant produit le <b>${b.n}</b> ?`, b.maker, D.ekiben.map(x => x.maker), `${b.n} : ${b.maker} (${b.st}).`, 3));
      out.push(mc(`Dans quel département se trouve la gare du <b>${b.n}</b> ?`, b.pref, D.ekiben.map(x => x.pref), `${b.st} : ${b.pref}.`, 2));
    });
    return out;
  },
};
/* Vocabulaire : questions sur les termes vus dans la section */
function vocab(sec) {
  const terms = T.glossary.filter(g => g.secs.has(sec) && g.f.length < 60);
  const all = T.glossary.filter(g => g.f.length < 60);
  const out = [];
  terms.forEach(g => {
    out.push(mc(`Que signifie <b>${g.r ? `<ruby>${g.k}<rt>${g.r}</rt></ruby>` : g.k}</b> ?`, g.f, all.map(x => x.f), `${g.k}${g.r ? ' (' + g.r + ')' : ''} : ${g.f}.`, 1, { vocab: 1 }));
    out.push(mc(`Comment dit-on « ${g.f} » en japonais ?`, g.k, all.map(x => x.k), `${g.k}${g.r ? ' (' + g.r + ')' : ''}.`, 2, { vocab: 1 }));
  });
  return out;
}
T.questions = sec => {
  const hand = (D.learn[sec].quiz || []).map((q, i) => ({ ...q, id: sec + ':h' + i }));
  const gen = (G[sec] ? G[sec]() : []).filter(Boolean).map((q, i) => ({ ...q, id: sec + ':g' + T.plain(q.q).slice(0, 60) }));
  const voc = vocab(sec).filter(Boolean).map(q => ({ ...q, id: sec + ':v' + T.plain(q.q).slice(0, 60) }));
  return { hand, gen, voc, all: [...hand, ...gen, ...voc] };
};
/* Construit une série de 10 questions selon le mode */
T.buildQuiz = (sec, mode) => {
  const { hand, gen, voc, all } = T.questions(sec);
  let pool;
  /* Erreurs : explication reprise de la question actuelle (les anciennes étaient tronquées) */
  if (mode === 'err') { const byId = new Map(all.map(q => [q.id, q])); pool = Object.values(P.get().errq || {}).filter(q => q.id.startsWith(sec + ':')).map(q => byId.has(q.id) ? { ...q, e: byId.get(q.id).e } : { ...q, e: String(q.e || '').replace(/\s*[^.!?。»]*…$/, '') }); }
  else if (mode === 'voc') pool = voc;
  else if (mode === 'mix') pool = [...T.pick(hand, 4), ...T.pick(gen, 4), ...T.pick(voc, 2)];
  else pool = all.filter(q => q.l === +mode);
  return T.pick(pool, 10).map(q => ({ ...q, opts: T.shuffle(q.a.map((a, i) => ({ a, ok: i === 0 }))) }));
};
T.recordAnswer = (sec, q, ok) => {
  const p = P.get(); p.errq = p.errq || {};
  if (ok) delete p.errq[q.id]; else p.errq[q.id] = { id: q.id, q: q.q, a: q.a, e: q.e, l: q.l, ...(q.img ? { img: q.img, credit: q.credit } : {}) };
  const keys = Object.keys(p.errq); if (keys.length > 300) keys.slice(0, keys.length - 300).forEach(k => delete p.errq[k]);
  P.save(p);
};
/* Question du jour (déterministe selon la date) */
T.daily = () => {
  const d = new Date(); const seed = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
  const sec = D.sections[seed % D.sections.length];
  const qs = T.questions(sec.id).hand; const q = qs[seed % qs.length];
  return { sec, q: { ...q, opts: q.a.map((a, i) => ({ a, ok: i === 0 })).sort((x, y) => ((T.hash(x.a) + seed) % 97) - ((T.hash(y.a) + seed) % 97)) } };
};
T.hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
})();
