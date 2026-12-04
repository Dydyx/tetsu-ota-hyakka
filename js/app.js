'use strict';
/* Routeur, navigation, initialisation */
(() => {
const D = T.data, V = T.views, P = T.progress;
const main = $('#main');

/* ---------- Barre latérale ---------- */
const buildSidebar = () => {
  const sb = $('#sidebar');
  sb.innerHTML = `<a href="#/" data-r="">⌂ <span><span class="sn">ホーム</span><small>Accueil</small></span></a>
  <div class="grp">Disciplines</div>
  ${D.sections.map((s, i) => { const lv = P.level(P.xp(s.id)); return `<a href="#/${s.id}" data-r="${s.id}"><span class="num" style="--c:${s.c}">${s.code}<b>${String(i + 1).padStart(2, '0')}</b></span><span><span class="sn"><ruby>${s.k}<rt>${s.r}</rt></ruby></span><small>${s.fr} · ${lv.cur.k}</small></span></a>`; }).join('')}
  <div class="grp">Outils</div>
  <a href="#/rosen/map" data-r="rosen/map">🗾 <span><span class="sn">路線図</span><small>Carte du réseau</small></span></a>
  <a href="#/recherche" data-r="recherche">⌕ <span><span class="sn">検索</span><small>Recherche</small></span></a>
  <a href="#/glossaire" data-r="glossaire">辞 <span><span class="sn">用語集</span><small>Glossaire</small></span></a>
  <a href="#/moi" data-r="moi">★ <span><span class="sn">マイページ</span><small>Mon carnet · ${P.total()} XP</small></span></a>
  <a href="#/reglages" data-r="reglages">⚙ <span><span class="sn">設定</span><small>Réglages · installer</small></span></a>`;
};
T.updateNav = () => {
  buildSidebar();
  const [, a = '', b = ''] = location.hash.split('/');
  $$('#sidebar a').forEach(x => x.classList.toggle('on', x.dataset.r === a || (x.dataset.r === `${a}/${b}` && b === 'map')));
  if (a === 'rosen' && b === 'map') $$('#sidebar a[data-r="rosen"]').forEach(x => x.classList.remove('on'));
  const nav = a === '' ? 'home' : a === 'rosen' && b === 'map' ? 'map' : a === 'recherche' ? 'search' : a === 'glossaire' ? 'gloss' : a === 'moi' ? 'me' : '';
  $$('.bottomnav a').forEach(x => x.classList.toggle('on', x.dataset.nav === nav));
};

/* ---------- Routeur ---------- */
const titles = { recherche: 'Recherche', glossaire: 'Glossaire', moi: 'Mon carnet', reglages: 'Réglages' };
T.route = () => {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const [a = '', b, c] = parts;
  T.after.length = 0;
  let html, title = '';
  try {
    if (!a) html = V.home();
    else if (V[a] && D.sections.some(s => s.id === a)) { const s = T.secOf(a); html = V[a](b || s.tabs[0][0], c && decodeURIComponent(c)); title = s.k + ' ' + s.fr; }
    else if (a === 'glossaire') { html = V.glossaire(null, b); title = titles[a]; }
    else if (a === 'recherche') { html = V.recherche(null, b); title = titles[a]; }
    else if (V[a]) { html = V[a](b, c); title = titles[a] || ''; }
    else html = `<div class="panel"><h2>迷子 — Page introuvable</h2><p><a href="#/">Retour à l’accueil</a></p></div>`;
  } catch (e) { console.error(e); html = `<div class="panel"><h2>エラー</h2><p>Une erreur est survenue : ${T.esc(e.message)}</p><p><a href="#/">Retour à l’accueil</a></p></div>`; }
  main.innerHTML = html;
  document.title = (title ? title + ' — ' : '') + '鉄オタ百科';
  T.after.splice(0).forEach(f => { try { f(); } catch (e) { console.error(e); } });
  if (a === 'reglages') T.offRefresh();
  if (a === 'glossaire') T.renderGloss();
  if (a === 'recherche') { T.renderSearch(); const i = $('#srq'); if (i && matchMedia('(min-width: 961px)').matches) i.focus(); }
  document.body.classList.remove('menu-open');
  T.updateNav();
  window.scrollTo(0, 0);
};

/* ---------- Événements globaux ---------- */
$('#menuBtn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
$('#scrim').addEventListener('click', () => document.body.classList.remove('menu-open'));
$('#topSearch').addEventListener('submit', e => { e.preventDefault(); const q = $('#topSearchInput').value.trim(); location.hash = '#/recherche/' + encodeURIComponent(q); $('#topSearchInput').blur(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { T.closeModal && T.closeModal(); document.body.classList.remove('menu-open'); }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#topSearchInput').focus(); }
});
/* Actualiser la barre latérale quand l’XP change */
document.addEventListener('click', e => { if (e.target.closest('[data-collect],.opt')) setTimeout(buildSidebar, 50); });
window.addEventListener('hashchange', T.route);

/* ---------- Démarrage ---------- */
T.applySettings();
T.furiStart();
T.route();

/* ---------- PWA : service worker ---------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) T.toast('Nouvelle version disponible : rechargez la page.'); }); });
  }).catch(() => { }));
}
let deferred; window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; document.body.classList.add('can-install'); });
document.addEventListener('click', async e => { if (e.target.closest('[data-install]') && deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; document.body.classList.remove('can-install'); } });
})();
