'use strict';
/* Vues communes : accueil, cadre de section, progression, QCM, glossaire, recherche, profil, réglages */
(() => {
const D = T.data, V = T.views, P = T.progress, R = T.R, esc = T.esc;
const S = id => D.sections.find(s => s.id === id);
T.secOf = S;

/* ---------- Panneau de gare ---------- */
T.eki = (s, sub) => {
  const i = D.sections.indexOf(s), prev = D.sections[(i + D.sections.length - 1) % D.sections.length], next = D.sections[(i + 1) % D.sections.length];
  return `<div class="eki" style="--sec:${s.c}">
    <div class="eki-top"><span class="num" style="--c:${s.c}">${s.code}<b>${String(i + 1).padStart(2, '0')}</b></span>
    <div class="eki-name"><ruby>${s.k}<rt>${s.r}</rt></ruby></div></div>
    <div class="eki-fr">${s.ro} — ${s.fr}${sub ? ` · <span class="muted">${sub}</span>` : ''}</div>
    <div class="eki-band"><a href="#/${prev.id}">‹ <span>${prev.k}</span></a><span class="here"></span><a href="#/${next.id}"><span>${next.k}</span> ›</a></div>
  </div>`;
};
T.frame = (secId, tab, body, sub) => {
  const s = S(secId);
  document.documentElement.style.setProperty('--sec', s.c);
  return `${T.eki(s, sub)}<nav class="tabs" aria-label="Onglets">${s.tabs.map(([id, jp, fr]) => `<a href="#/${s.id}/${id}" class="${id === tab ? 'on' : ''}"><span class="jp">${jp}</span>${fr}</a>`).join('')}</nav>${body}`;
};
T.badgeSt = st => { const x = D.status[st]; return `<span class="badge ${x[3]}"><ruby>${x[0]}<rt>${x[1]}</rt></ruby> ${x[2]}</span>`; };
T.opBadge = op => { const o = D.ops[op] || [op, '', '']; return `<span class="badge" title="${esc(o[2])}">${o[0]}</span>`; };

/* ---------- Accueil ---------- */
V.home = () => {
  document.documentElement.style.setProperty('--sec', '#14213d');
  const tot = P.total(), lv = P.level(tot / 4);
  const dq = T.daily();
  const cards = D.sections.map((s, i) => { const x = P.xp(s.id), l = P.level(x); return `<a class="seccard" href="#/${s.id}" style="--c:${s.c}">
    <span class="num" style="--c:${s.c}">${s.code}<b>${String(i + 1).padStart(2, '0')}</b></span>
    <div style="min-width:0;flex:1"><div class="t"><ruby>${s.k}<rt>${s.r}</rt></ruby></div><p><b>${s.fr}</b> — ${s.lead}</p>
    <div class="spread small muted" style="margin-top:6px"><span><ruby>${l.cur.k}<rt>${l.cur.r}</rt></ruby> · ${x} XP</span><span>${l.nxt ? 'prochain : ' + l.nxt.k : '最高位'}</span></div>
    <div class="lvbar"><i style="width:${l.pct}%"></i></div></div></a>`; }).join('');
  return `<div class="eki" style="--sec:#14213d"><div class="eki-top"><span class="num" style="--c:#f4a62a">TO<b>00</b></span><div class="eki-name"><ruby>鉄<rt>てつ</rt></ruby>オタ<ruby>百科<rt>ひゃっか</rt></ruby></div></div>
    <div class="eki-fr">L’encyclopédie et l’école des otakus du train japonais</div>
    <div class="eki-band"><span>${D.trains.length} trains · ${D.lines.length} lignes · ${D.spots.length} spots photo</span><span class="here"></span><span>${D.haisen.length} sites abandonnés · ${D.ekiben.length} ekiben</span></div></div>
  <div class="hero">
    <div class="panel daily"><div class="spread"><h2 style="margin:0">今日の一問 <span class="muted small">Question du jour</span></h2><a class="badge" href="#/${dq.sec.id}/quiz" style="border-color:${dq.sec.c}">${dq.sec.k}</a></div>
      <div id="dailyBox">${T.qHtml(dq.q, 'daily')}</div></div>
    <div class="panel"><h2 style="margin-top:0">マイページ <span class="muted small">Ma progression</span></h2>
      <div class="rank"><div class="k"><ruby>${lv.cur.k}<rt>${lv.cur.r}</rt></ruby></div><div><b>${lv.cur.fr}</b><br><span class="muted small">${tot} XP au total</span></div></div>
      <div class="lvbar" style="--c:#f4a62a"><i style="width:${lv.pct}%"></i></div>
      <div class="kpi" style="margin-top:12px"><div><b>${P.count('sharyo-seen')}</b><small>trains vus</small></div><div><b>${P.count('rosen-ridden')}</b><small>lignes parcourues</small></div><div><b>${P.count('ekiben-eaten')}</b><small>ekiben goûtés</small></div></div>
      <p class="small" style="margin-bottom:0"><a href="#/moi">Voir mon carnet complet →</a></p></div>
  </div>
  <h2>Les 9 disciplines <span class="muted small">— choisissez votre voie</span></h2>
  <div class="secgrid">${cards}</div>
  <div class="panel" style="margin-top:20px"><h3 style="margin-top:0">Comment utiliser 鉄オタ百科</h3>
  <ol><li><b>Explorer</b> : chaque discipline a son {図鑑|ずかん|encyclopédie illustrée}, ses cartes et ses outils.</li>
  <li><b>S’entraîner</b> : les QCM proposent trois niveaux, un mode vocabulaire et un mode révision de vos erreurs.</li>
  <li><b>Pratiquer</b> : l’onglet {上達|じょうたつ|progresser} donne des missions de terrain qui rapportent de l’expérience.</li>
  <li><b>Collectionner</b> : cochez les trains vus, lignes parcourues, ekiben goûtés… votre carnet reste sur votre appareil.</li></ol>
  <p class="small muted">Les termes clés s’affichent en japonais avec {振り仮名|ふりがな|lecture en kana} et traduction ; vous pouvez masquer l’une ou l’autre dans les réglages.</p></div>`.replace(T.TERM_RE, (m, k, r, f) => T.term(k, r, f));
};

/* ---------- Bloc question (utilisé pour le QCM et la question du jour) ---------- */
T.qHtml = (q, ctx) => `<div class="qtext">${R(q.q)}</div>${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="Photo à identifier">${q.credit ? `<div class="small muted" style="margin:-8px 0 10px">${esc(q.credit)}</div>` : ''}` : ''}
  <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-q="${ctx}" data-i="${i}">${R(o.a)}</button>`).join('')}</div><div class="qfb"></div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.opt[data-q]'); if (!b || b.disabled) return;
  const ctx = b.dataset.q, i = +b.dataset.i, box = b.closest('.opts');
  const q = ctx === 'daily' ? T.daily().q : T._quiz.items[T._quiz.i];
  const ok = q.opts[i].ok;
  $$('.opt', box).forEach((o, j) => { o.disabled = true; if (q.opts[j].ok) o.classList.add('ok'); else if (j === i) o.classList.add('ko'); });
  const fb = box.nextElementSibling;
  fb.innerHTML = `<div class="expl"><b>${ok ? '正解！ Bonne réponse' : '残念… Mauvaise réponse'}</b>${q.e ? `<div>${R(q.e)}</div>` : ''}
    ${ctx === 'daily' ? '' : `<div style="margin-top:10px"><button class="btn primary" id="qNext">${T._quiz.i + 1 < T._quiz.items.length ? 'Question suivante →' : 'Voir le résultat'}</button></div>`}</div>`;
  if (ctx === 'daily') { const k = 'daily:' + new Date().toDateString(); if (!T.store.get(k)) { T.store.set(k, 1); if (ok) { P.addXp(T.daily().sec.id, 15); T.toast('+15 XP · question du jour'); } } return; }
  const Q = T._quiz; if (ok) Q.score++; Q.answers.push(ok); if (q.id) T.recordAnswer(Q.sec, q, ok);
  $('#qNext').focus();
});
document.addEventListener('click', e => { if (e.target.id === 'qNext') { T._quiz.i++; T.renderQuiz(); } });

/* ---------- Onglet QCM ---------- */
const MODE_FR = { 1: 'Débutant', 2: 'Intermédiaire', 3: 'Expert', mix: 'Mélange', voc: 'Vocabulaire', err: 'Révision des erreurs', photo: 'Photo' };
V.quiz = secId => {
  const s = S(secId), { hand, gen, voc, all } = T.questions(secId);
  const errs = Object.keys(P.get().errq || {}).filter(k => k.startsWith(secId + ':')).length;
  const lv = n => all.filter(q => q.l === n).length;
  const modes = [['1', '初級', 'Débutant', lv(1)], ['2', '中級', 'Intermédiaire', lv(2)], ['3', '上級', 'Expert', lv(3)], ['mix', 'ミックス', 'Mélange équilibré', all.length], ['voc', '語彙', 'Vocabulaire japonais', voc.length], ['err', '復習', 'Réviser mes erreurs', errs]];
  if (secId === 'sharyo' || secId === 'tori') modes.splice(4, 0, ['photo', '写真', 'Identifier un train en photo', D.trains.length]);
  const hist = (P.get().history || []).filter(h => h.sec === secId).slice(-5).reverse();
  return T.frame(secId, 'quiz', `<div class="quiz" id="quizBox"><p>${all.length} questions disponibles (${hand.length} rédigées, ${gen.length} générées à partir de l’encyclopédie, ${voc.length} de vocabulaire). Chaque série compte 10 questions ; chaque bonne réponse rapporte de l’expérience selon le niveau.</p>
  <div class="lvlpick">${modes.map(([m, jp, fr, n]) => `<button class="card" data-mode="${m}" ${n ? '' : 'disabled'}><div class="jpbig" style="font-size:1.3rem">${jp}</div><div><b>${fr}</b></div><div class="small muted">${n} question${n > 1 ? 's' : ''}</div></button>`).join('')}</div>
  ${hist.length ? `<h3>Dernières séries</h3><ul class="small">${hist.map(h => `<li>${new Date(h.t).toLocaleDateString('fr-FR')} — ${MODE_FR[h.mode] || h.mode} : <b>${h.score}/${h.n}</b> (+${h.xp} XP)</li>`).join('')}</ul>` : ''}</div>`);
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  const sec = location.hash.split('/')[1], mode = b.dataset.mode;
  T._quiz = { sec, mode, i: 0, score: 0, answers: [], items: [] };
  if (mode === 'photo') { $('#quizBox').innerHTML = '<p>Préparation des photos…</p><div class="skel" style="height:240px"></div>'; T._quiz.items = await T.photoQuiz(sec); }
  else T._quiz.items = T.buildQuiz(sec, mode);
  if (!T._quiz.items.length) { $('#quizBox').innerHTML = '<p>Aucune question pour ce mode (connexion nécessaire pour les photos).</p>'; return; }
  T.renderQuiz();
});
T.renderQuiz = () => {
  const Q = T._quiz, box = $('#quizBox'); if (!box) return;
  if (Q.i >= Q.items.length) {
    const mult = { 1: 5, 2: 8, 3: 12, mix: 8, voc: 6, err: 6, photo: 10 }[Q.mode] || 6, xp = Q.score * mult + (Q.score === Q.items.length ? 20 : 0);
    P.addXp(Q.sec, xp); const p = P.get(); p.history = (p.history || []).concat({ sec: Q.sec, mode: Q.mode, score: Q.score, n: Q.items.length, xp, t: Date.now() }).slice(-200); P.save(p);
    const pct = Q.score / Q.items.length;
    box.innerHTML = `<div class="panel" style="text-align:center"><div class="score">${Q.score} / ${Q.items.length}</div>
      <p>${pct === 1 ? '満点！ Parfait !' : pct >= .7 ? 'お見事！ Très bien !' : pct >= .4 ? 'もう少し！ Encore un effort !' : 'がんばろう！ Courage, révisez l’encyclopédie !'}</p>
      <p><b>+${xp} XP</b> en ${S(Q.sec).k}</p><div class="row" style="justify-content:center"><button class="btn primary" data-mode="${Q.mode}">Rejouer</button><a class="btn" href="#/${Q.sec}/quiz" onclick="if (location.hash === this.getAttribute('href')) { T.route(); return false; }">Changer de mode</a><a class="btn" href="#/${Q.sec}/learn">Mes missions</a></div></div>`;
    return;
  }
  const q = Q.items[Q.i];
  box.innerHTML = `<div class="qhead"><span>Question ${Q.i + 1} / ${Q.items.length}</span><span>Score : ${Q.score}</span></div><div class="qprog"><i style="width:${Q.i / Q.items.length * 100}%"></i></div>${T.qHtml(q, 'quiz')}`;
};
/* Quiz photo : identifier la série sur une photo Wikimedia Commons */
T.photoQuiz = async sec => {
  const pool = D.trains.filter(t => t.q), items = [];
  for (const t of T.pick(pool, 8)) {
    try {
      const ph = (await T.photos(t.q, 3))[0]; if (!ph || (!navigator.onLine && !(await T.cached(T.thumbAt(ph.thumb, 330))))) continue;
      const others = T.pick(pool.filter(x => x.id !== t.id && (x.cat === t.cat || Math.random() < .25)), 3);
      if (others.length < 3) continue;
      items.push({ q: 'Quel train apparaît sur cette photo ?', img: T.thumbAt(ph.thumb, navigator.onLine ? 500 : 330), credit: `© ${ph.artist} · ${ph.lic} · Wikimedia Commons`, a: [t.n, ...others.map(o => o.n)], opts: T.shuffle([{ a: t.n, ok: true }, ...others.map(o => ({ a: o.n, ok: false }))]), e: `${t.n} (${T.data.ops[t.op][0]}). ${T.excerpt(ph.desc, 160)}`, l: 2, id: `${sec}:p${t.id}` });
    } catch (e) { }
    if (items.length >= 6) break;
  }
  return items;
};

/* ---------- Onglet Progresser ---------- */
V.learn = secId => {
  const s = S(secId), L = D.learn[secId], xp = P.xp(secId), lv = P.level(xp), m = (P.get().missions[secId] || {});
  const xpL = [10, 20, 30, 50];
  return T.frame(secId, 'learn', `<div class="cols"><div>
    <div class="panel"><div class="rank"><div class="k"><ruby>${lv.cur.k}<rt>${lv.cur.r}</rt></ruby></div><div><b>${lv.cur.fr}</b> en ${s.k}<br><span class="muted small">${xp} XP${lv.nxt ? ` · encore ${lv.nxt.xp - xp} XP pour ${lv.nxt.k} (${lv.nxt.fr})` : ' · rang maximal'}</span></div></div><div class="lvbar" style="--c:${s.c}"><i style="width:${lv.pct}%"></i></div>
    <p style="margin-bottom:0">${R(L.intro)}</p></div>
    ${L.levels.map(([title, ms], li) => `<div class="panel"><div class="lvl-h"><span class="k"><ruby>${D.levels[li + 1].k}<rt>${D.levels[li + 1].r}</rt></ruby></span><span><b>${title}</b> <span class="muted small">· ${xpL[li]} XP par mission</span></span></div>
      <ul class="missions">${ms.map((t, mi) => { const id = li + '-' + mi; return `<li><input type="checkbox" id="m-${id}" data-mission="${secId}|${id}|${xpL[li]}" ${m[id] ? 'checked' : ''}><label for="m-${id}">${R(t)}</label></li>`; }).join('')}</ul></div>`).join('')}
  </div><div>
    <div class="panel"><h3>Méthode conseillée</h3><ol class="small"><li>Lire 5 fiches de l’encyclopédie par jour, en lisant à voix haute les termes japonais.</li><li>Faire une série de QCM par jour : commencer en 初級, passer en 中級 à 80 % de réussite.</li><li>Réviser ses erreurs (mode 復習) chaque semaine.</li><li>Valider des missions de terrain : rien ne remplace l’observation réelle.</li><li>Tenir son carnet : chaque objet coché rapporte de l’expérience.</li></ol></div>
    <div class="panel"><h3>Ressources japonaises</h3><ul class="small">${D.resources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('')}</ul></div>
    <div class="panel"><h3>Niveaux (段位)</h3><ul class="small">${D.levels.map(l => `<li><b><ruby>${l.k}<rt>${l.r}</rt></ruby></b> ${l.fr} — dès ${l.xp} XP</li>`).join('')}</ul></div>
  </div></div>`);
};
document.addEventListener('change', e => {
  const c = e.target.closest('[data-mission]'); if (!c) return;
  const [sec, id, xp] = c.dataset.mission.split('|'); const p = P.get(); p.missions[sec] = p.missions[sec] || {};
  if (c.checked) { p.missions[sec][id] = Date.now(); p.xp[sec] = (p.xp[sec] || 0) + +xp; T.toast(`Mission accomplie ! +${xp} XP`); }
  else { delete p.missions[sec][id]; p.xp[sec] = Math.max(0, (p.xp[sec] || 0) - +xp); }
  P.save(p); T.updateNav();
});

/* ---------- Glossaire ---------- */
V.glossaire = (args, query = '') => {
  document.documentElement.style.setProperty('--sec', '#14213d');
  const q = decodeURIComponent(query || '');
  return `<h1><ruby>用語集<rt>ようごしゅう</rt></ruby> <span class="muted small">Glossaire — ${T.glossary.length} termes</span></h1>
  <p class="muted">Tous les termes japonais utilisés dans l’application, avec leur lecture et leur traduction. Les pastilles indiquent les disciplines où ils apparaissent.</p>
  <div class="filters"><input class="input grow" id="glq" placeholder="Filtrer : 編成, ressort, ekiben…" value="${esc(q)}"></div><div id="glList"></div>`;
};
T.renderGloss = () => {
  const box = $('#glList'); if (!box) return; const q = T.norm($('#glq').value);
  const list = T.glossary.filter(g => !q || T.norm(g.k + ' ' + g.r + ' ' + g.f + ' ' + (g.d ? T.plain(g.d) : '')).includes(q));
  box.innerHTML = list.slice(0, 400).map(g => `<div class="gloss-item"><span class="term k">${g.r ? `<ruby>${g.k}<rt>${g.r}</rt></ruby>` : `<span class="jp">${g.k}</span>`}</span> — ${esc(g.f)} <span class="row" style="display:inline-flex;gap:4px">${[...g.secs].map(s => `<a class="badge" style="border-color:${S(s).c}" href="#/${s}">${S(s).k}</a>`).join('')}</span>${g.d ? `<div class="small muted">${R(g.d)}</div>` : ''}</div>`).join('') + (list.length > 400 ? '<p class="muted">… affinez la recherche.</p>' : '');
};

/* ---------- Recherche ---------- */
T.searchIndex = () => T._idx || (T._idx = [
  ...D.trains.map(x => ({ t: '車両', h: `#/sharyo/train/${x.id}`, n: x.n, s: `${D.ops[x.op][0]} · ${D.cats[x.cat][2]}`, z: x.n + ' ' + T.plain(x.nick) + ' ' + x.q + ' ' + D.ops[x.op].join(' ') })),
  ...D.lines.map(x => ({ t: '路線', h: `#/rosen/line/${x.id}`, n: x.n, s: x.fr, z: x.n + x.k + x.fr + x.st.map(s => s[0] + s[1]).join(' ') })),
  ...D.spots.map(x => ({ t: '撮影地', h: `#/tori/spot/${x.id}`, n: x.n, s: x.fr, z: x.n + x.k + x.fr })),
  ...D.views.map(x => ({ t: '車窓', h: `#/nori/view/${x.id}`, n: x.n, s: x.fr, z: x.n + x.k + x.fr })),
  ...D.sounds.map(x => ({ t: '音', h: `#/oto/sound/${x.id}`, n: x.n, s: x.fr, z: x.n + x.k + x.fr })),
  ...D.haisen.map(x => ({ t: '廃線', h: `#/haisen/item/${x.id}`, n: x.n, s: x.fr, z: x.n + x.k + x.fr + x.pref })),
  ...D.ekiben.map(x => ({ t: '駅弁', h: `#/ekiben/item/${x.id}`, n: x.n, s: `${x.st}駅 · ${x.fr}`, z: x.n + x.k + x.fr + x.st + x.stk + x.maker })),
  ...T.glossary.map(g => ({ t: '用語', h: `#/glossaire/${encodeURIComponent(g.k)}`, n: g.k, s: g.f, z: g.k + g.r + g.f })),
].map(x => ({ ...x, z: T.norm(x.z) })));
V.recherche = (args, q = '') => {
  document.documentElement.style.setProperty('--sec', '#14213d');
  return `<h1><ruby>検索<rt>けんさく</rt></ruby> <span class="muted small">Recherche</span></h1><div class="filters"><input class="input grow" id="srq" type="search" placeholder="N700S, 只見, めがね橋, ekiben au crabe…" value="${esc(decodeURIComponent(q || ''))}" autofocus></div><div id="srList"></div>`;
};
T.renderSearch = () => {
  const box = $('#srList'); if (!box) return; const q = T.norm($('#srq').value.trim());
  if (q.length < 1) { box.innerHTML = '<p class="muted">Tapez un nom de train, de ligne, de gare, de bentō ou un terme japonais.</p>'; return; }
  const words = q.split(/\s+/); const res = T.searchIndex().filter(x => words.every(w => x.z.includes(w))).slice(0, 80);
  box.innerHTML = res.length ? `<div class="grid">${res.map(x => `<a class="card" href="${x.h}"><span class="badge">${x.t}</span><h4 class="jp" style="margin-top:6px">${x.n}</h4><div class="meta">${R(x.s)}</div></a>`).join('')}</div>` : '<p class="muted">Aucun résultat.</p>';
};

/* ---------- Mon carnet ---------- */
V.moi = () => {
  document.documentElement.style.setProperty('--sec', '#14213d');
  const p = P.get(), c = t => P.count(t);
  const kanjoKm = D.lines.filter(l => P.has('rosen-ridden', l.id)).reduce((a, l) => a + l.km, 0), totKm = D.lines.reduce((a, l) => a + l.km, 0);
  const stats = [['sharyo-seen', 'trains vus', D.trains.length], ['sharyo-shot', 'trains photographiés', D.trains.length], ['sharyo-rode', 'trains empruntés', D.trains.length], ['rosen-ridden', 'lignes parcourues', D.lines.length], ['tori-visited', 'spots photo visités', D.spots.length], ['nori-seen', 'paysages vus', D.views.length], ['oto-heard', 'sons écoutés', D.sounds.length], ['oto-rec', 'sons enregistrés', D.sounds.length], ['haisen-visited', 'sites abandonnés visités', D.haisen.length], ['ekiben-eaten', 'ekiben goûtés', D.ekiben.length]];
  return `<h1>マイページ <span class="muted small">Mon carnet</span></h1>
  <div class="grid">${D.sections.map(s => { const x = P.xp(s.id), l = P.level(x); return `<a class="card pad-l" href="#/${s.id}/learn" style="--c:${s.c}"><span class="stripe"></span><div class="spread"><b class="jp">${s.k}</b><span class="small muted">${x} XP</span></div><div><ruby>${l.cur.k}<rt>${l.cur.r}</rt></ruby> — ${l.cur.fr}</div><div class="lvbar" style="--c:${s.c}"><i style="width:${l.pct}%"></i></div></a>`; }).join('')}</div>
  <h2>Collections</h2><div class="kpi">${stats.map(([k, label, n]) => `<div><b>${c(k)}<span class="small muted"> / ${n}</span></b><small>${label}</small></div>`).join('')}
  <div><b>${Math.round(kanjoKm).toLocaleString('fr-FR')}<span class="small muted"> km</span></b><small>parcourus (${Math.round(kanjoKm / totKm * 100)} % des lignes de l’app)</small></div></div>
  <h2>Sauvegarde</h2><p class="small muted">Votre progression est enregistrée uniquement sur cet appareil. Exportez-la pour la transférer sur un autre appareil.</p>
  <div class="row"><button class="btn" id="exportBtn">Exporter (fichier JSON)</button><label class="btn">Importer<input type="file" id="importFile" accept="application/json" hidden></label><button class="btn" id="resetBtn">Tout réinitialiser</button></div>`;
};
document.addEventListener('click', e => {
  if (e.target.id === 'exportBtn') { const blob = new Blob([JSON.stringify(P.get(), null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tetsuota-progression.json'; a.click(); }
  if (e.target.id === 'resetBtn' && confirm('Effacer toute la progression (XP, missions, carnet) ? Action irréversible.')) { P.save({ xp: {}, missions: {}, collect: {}, errq: {}, history: [] }); T.route(); T.updateNav(); }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'importFile') return; const f = e.target.files[0]; if (!f) return;
  f.text().then(t => { const j = JSON.parse(t); if (!j.xp || !j.collect) throw 0; P.save(j); T.toast('Progression importée'); T.route(); T.updateNav(); }).catch(() => T.toast('Fichier invalide'));
});

/* ---------- Réglages ---------- */
T.settings = () => T.store.get('settings', { furi: true, tr: true, theme: 'auto' });
T.applySettings = () => { const s = T.settings(); document.body.classList.toggle('no-furi', !s.furi); document.body.classList.toggle('no-tr', !s.tr); if (s.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = s.theme; };
V.reglages = () => {
  document.documentElement.style.setProperty('--sec', '#14213d');
  const s = T.settings();
  return `<h1><ruby>設定<rt>せってい</rt></ruby> <span class="muted small">Réglages</span></h1>
  <div class="panel"><label class="row"><input type="checkbox" data-set="furi" ${s.furi ? 'checked' : ''}> Afficher les {振り仮名|ふりがな|lectures en kana} au-dessus des kanji</label><br>
  <label class="row"><input type="checkbox" data-set="tr" ${s.tr ? 'checked' : ''}> Afficher la traduction française entre parenthèses</label>
  <p class="small muted">Astuce d’apprentissage : masquez les traductions pour vous tester, puis les furigana quand vous êtes à l’aise.</p>
  <label>Thème : <select class="input" data-set="theme">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<option value="${v}" ${s.theme === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <div class="panel"><h3>Installer l’application</h3><p><b>iPhone / iPad</b> : ouvrir dans Safari → bouton Partager → « Sur l’écran d’accueil ».<br><b>Android</b> : Chrome → menu ⋮ → « Installer l’application » (ou la bannière proposée).<br><b>Ordinateur</b> : Chrome/Edge → icône d’installation dans la barre d’adresse.</p>
  <p class="small muted">Une fois installée, l’application fonctionne hors connexion : voir le panneau « Mode hors ligne » ci-dessous.</p></div>
  <div class="panel" id="offPanel"><h3>Mode hors ligne</h3>
  <p class="small">Déjà inclus dans l’application, sans rien télécharger : toutes les fiches, les QCM, ainsi que les légendes (traduites en français), auteurs et licences des <b>${T.packUrls(false).length} photos</b> et <b>${T.packSounds().length + T.packSounds(true).length} sons</b> issus de Wikimedia Commons.</p>
  <p class="small">Les images et les sons eux-mêmes sont trop lourds pour être intégrés d’office : téléchargez-les ici une fois, en Wi-Fi de préférence. Ils restent ensuite sur l’appareil.</p>
  <div id="offStatus" class="small muted">Vérification…</div>
  <div class="lvbar" style="--c:#0a8f4a;margin:8px 0" hidden id="offBar"><i style="width:0%"></i></div>
  <label class="row small"><input type="checkbox" id="offSounds"> Inclure aussi les sons</label>
  <p class="small muted" id="offSize"></p>
  <div class="row" style="margin-top:8px"><button class="btn primary" id="offGo">Télécharger pour le hors ligne</button><button class="btn" id="offStop" hidden>Mettre en pause</button><button class="btn" id="offDel">Supprimer les fichiers téléchargés</button></div>
  <p class="small muted">Les photos de chaque page consultée sont aussi gardées automatiquement. Les fonds de carte ne sont disponibles hors ligne que pour les zones déjà affichées.</p>
  <button class="btn" id="clearCache">Vider le cache des photos et cartes consultées</button></div>
  <div class="panel"><h3>Sources et licences</h3><p class="small">Contenus rédigés en français à partir de sources publiques japonaises et internationales (sites des compagnies, Wikipedia japonais, presse ferroviaire). Photos et sons : Wikimedia Commons (licences libres, auteurs crédités sous chaque média). Cartes : 国土地理院 (GSI), OpenStreetMap, OpenRailwayMap. Furigana automatiques : analyse morphologique UniDic (fugashi), noms de lignes OpenStreetMap et <a target="_blank" rel="noopener" href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC2</a> (EDRDG, CC BY-SA 4.0). Identification des voies : Overpass API et API OpenStreetMap (ODbL). Les prix, horaires et statuts évoluent : vérifiez auprès des compagnies avant un voyage. Données à jour de décembre 2026.</p></div>`.replace(T.TERM_RE, (m, k, r, f) => T.term(k, r, f));
};
document.addEventListener('change', e => {
  const c = e.target.closest('[data-set]'); if (!c) return; const s = T.settings();
  s[c.dataset.set] = c.type === 'checkbox' ? c.checked : c.value; T.store.set('settings', s); T.applySettings();
});
/* ---------- Mode hors ligne : téléchargement des photos et sons ---------- */
const mo = b => (b / 1048576).toFixed(b < 10485760 ? 1 : 0).replace('.', ',') + ' Mo';
T.offRefresh = async () => {
  const el = $('#offStatus'); if (!el) return; const s = await T.packStatus(); if (!s) { el.textContent = 'Stockage hors ligne indisponible sur ce navigateur.'; return; }
  let used = ''; try { const e = await navigator.storage.estimate(); used = ` · espace utilisé par l’app : ${mo(e.usage || 0)}`; } catch (x) { }
  el.innerHTML = `Téléchargés : <b>${s.photos} / ${s.nPhotos}</b> photos · <b>${s.sounds} / ${s.nSounds}</b> sons${used}`;
  const big = T.packSounds(true), sz = $('#offSize');
  if (sz) sz.textContent = `Taille estimée : photos ≈ ${mo(s.nPhotos * T.PACK_KO.photo * 1024)} · sons ≈ ${mo(T.packSounds().reduce((a, x) => a + (x.ko || T.PACK_KO.sound), 0) * 1024)}.${big.length ? ` Les ${big.length} enregistrements de trajets complets (plus de 10 Mo chacun) restent écoutables en ligne uniquement.` : ''}`;
  const btn = $('#offGo'); if (btn && !T.pack.run) btn.textContent = s.photos ? (s.photos < s.nPhotos ? 'Reprendre le téléchargement' : 'Mettre à jour') : 'Télécharger pour le hors ligne';
};
const offProgress = st => {
  const el = $('#offStatus'), bar = $('#offBar'); if (!el) return;
  bar.hidden = false; bar.firstElementChild.style.width = (st.total ? st.done / st.total * 100 : 100) + '%';
  el.innerHTML = st.end ? `${T.pack.stop ? 'En pause' : 'Terminé'} : ${st.done} / ${st.total} fichiers (${mo(st.bytes)} téléchargés cette fois)${st.fail ? ` · ${st.fail} échec(s), relancez plus tard` : ''}`
    : `Téléchargement… <b>${st.done} / ${st.total}</b> fichiers · ${mo(st.bytes)}`;
  if (st.end) { $('#offStop').hidden = true; $('#offGo').disabled = false; setTimeout(T.offRefresh, 1500); }
};
document.addEventListener('click', async e => {
  if (e.target.id === 'offGo') {
    if (!navigator.onLine) { T.toast('Connexion nécessaire pour télécharger.'); return; }
    e.target.disabled = true; $('#offStop').hidden = false; T.downloadPack($('#offSounds').checked, offProgress);
  }
  if (e.target.id === 'offStop') T.pack.stop = true;
  if (e.target.id === 'offDel' && confirm('Supprimer les photos et sons téléchargés pour le hors ligne ? Vous pourrez les télécharger à nouveau.')) { T.pack.stop = true; try { await caches.delete('tetsu-pack'); } catch (x) { } T.toast('Fichiers hors ligne supprimés'); T.offRefresh(); }
});
document.addEventListener('click', async e => { if (e.target.id === 'clearCache') { try { for (const k of await caches.keys()) if (/img|tile|api/.test(k)) await caches.delete(k); T.toast('Cache vidé'); } catch (x) { T.toast('Impossible de vider le cache'); } } });
document.addEventListener('input', e => { if (e.target.id === 'glq') T.renderGloss(); if (e.target.id === 'srq') T.renderSearch(); });
})();
