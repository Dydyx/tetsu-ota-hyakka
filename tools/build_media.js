/* Génère js/data/media.js : résultats des recherches Wikimedia Commons (photos et sons),
   légendes déjà traduites en français, pour que l'app fonctionne hors ligne.

   Usage : servir le projet en local (ex. « py -m http.server 8765 »), ouvrir l'app dans un navigateur,
   puis dans la console : await import('./tools/build_media.js').then(m => m.build())
   Le fichier media.js est proposé au téléchargement : le placer dans js/data/.
   (Wikimedia limite fortement les scripts hors navigateur : d'où l'exécution dans la page.) */
export async function build({ onProgress = console.log, save } = {}) {
  const T = window.T, D = T.data;
  const media = T.media; T.media = null; T.trTimeout = 6e5; /* vraies recherches, traductions complètes */
  /* Toutes les recherches faites par l'app (requête → nombre maximal de photos affichées) */
  const Q = new Map(); const add = (q, n) => { if (q) Q.set(q, Math.max(Q.get(q) || 0, n)); };
  D.trains.forEach(t => add(t.q, 12));
  D.lines.forEach(l => add(l.n + ' ' + l.fr.replace(/\(.*\)/, ''), 6));
  (D.spots || []).forEach(s => add(s.q, 6));
  (D.views || []).forEach(v => add(v.q, 6));
  (D.haisen || []).forEach(h => add(h.q, 8));
  (D.ekiben || []).forEach(b => add(b.q, 6));
  const keep = p => ({ page: p.page, thumb: p.thumb, big: p.big, desc: T.excerpt(p.desc, 600), ...(p.ja ? { ja: T.excerpt(p.ja, 300) } : {}), ...(p.date ? { date: p.date } : {}), artist: T.excerpt(p.artist, 160), lic: p.lic, ...(p.lat ? { lat: +p.lat.toFixed(5), lng: +p.lng.toFixed(5) } : {}) });
  const photos = {}, sounds = {}, fails = []; let i = 0;
  for (const [q, n] of Q) {
    i++;
    for (let k = 0; k < 4; k++) {
      try { const l = await T.photos(q, n); photos[q] = l.map(keep); break; }
      catch (e) { if (k === 3) fails.push(q); await new Promise(r => setTimeout(r, 5000 * (k + 1))); }
    }
    if (i % 10 === 0) onProgress(`${i}/${Q.size} recherches`);
  }
  for (const s of D.sounds) {
    try {
      let list = await T.soundFiles(s.files || []);
      if (list.length < 2 && s.q) { const more = await T.soundSearch(s.q, 4); list = list.concat(more.filter(m => !list.some(l => l.title === m.title))); }
      list = list.slice(0, 5).map(x => ({ ...x, name: x.title.replace(/\.\w+$/, '').replace(/_/g, ' ') }));
      await T.localize(list, ['desc', 'name']);
      sounds[s.id] = list.map(x => ({ name: x.name, page: x.page, src: x.src, desc: T.excerpt(x.desc, 600), ...(x.ja ? { ja: T.excerpt(x.ja, 300) } : {}), artist: T.excerpt(x.artist, 160), lic: x.lic }));
    } catch (e) { fails.push('son ' + s.id); }
  }
  T.media = media; T.trTimeout = 0;
  const out = { date: new Date().toISOString().slice(0, 10), photos, sounds };
  await fix(out, onProgress);
  return finish(out, save, fails);
}

/* Contrôle qualité : hors-sujet retirés, textes restés en anglais/japonais traduits (avec nouvel essai) */
const EN = /\b(the|of|and|at|on|in|with|from|for|is|near|between|bound)\b/gi, FR = /\b(le|la|les|de|du|des|à|au|en|et|sur|dans|vers|entre|un|une)\b/gi;
const looksEn = s => { const e = (String(s).match(EN) || []).length, f = (String(s).match(FR) || []).length; return e >= 1 && e > f; };
const OFF = /Portable Antiquities|British Museum|\bhoard\b|\bcoins?\b|Rhipidura|Swedish|Scotrail|New Zealand|JärDa|Fletcher Mathers/i;
const JAPAN = /[぀-鿿]|Japan|\bJP\b|\bJR\b|JNR|Tokyo|Osaka|Kyoto|Nagoya|Shinkansen|series|Metro|Subway|Tobu|Keio|Odakyu|\bOER\b|Kintetsu|Hankyu|Hanshin|Keikyu|Keisei|Seibu|Meitetsu|Nankai|Tennoji|Kita-Osaka/i;
export async function fix(out, onProgress = console.log) {
  const T = window.T, sleep = ms => new Promise(r => setTimeout(r, ms));
  const tr = async s => { for (let k = 0; k < 4; k++) { const v = await T.translate(s); if (!v.failed) return v; await sleep(4000 * (k + 1)); } return null; };
  for (const q in out.photos) out.photos[q] = out.photos[q].filter(p => !OFF.test(p.desc + ' ' + p.artist));
  for (const id in out.sounds) out.sounds[id] = out.sounds[id].filter(s => !OFF.test(s.name + ' ' + s.desc) && JAPAN.test(s.name + ' ' + s.desc));
  const items = [...Object.values(out.photos).flat(), ...Object.values(out.sounds).flat()];
  let n = 0;
  for (const m of items) {
    m.artist = T.credit(m.artist);
    for (const f of ['desc', 'name', 'artist']) {
      const s = m[f]; if (!s) continue;
      const ja = /[぀-ヿ]/.test(s) && f !== 'artist';
      if (!ja && !looksEn(s)) continue;
      const v = await tr(s); n++;
      if (v && v.fr && v.fr !== s) { if (ja && f === 'desc' && !m.ja) m.ja = T.excerpt(s, 300); m[f] = f === 'artist' ? v.fr : T.excerpt(v.fr, 600); }
      await sleep(250);
    }
  }
  onProgress(`contrôle qualité : ${n} textes retraduits`);
  return out;
}
export async function finish(out, save, fails = []) {
  const photos = out.photos, sounds = out.sounds;
  const js = `/* Généré par tools/build_media.js — résultats Wikimedia Commons (légendes traduites) pour l’usage hors ligne */\nT.media = ${JSON.stringify(out)};\n`;
  if (save) await save(js);
  else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([js], { type: 'text/javascript' })); a.download = 'media.js'; a.click(); }
  const nPh = Object.values(photos).reduce((a, l) => a + l.length, 0), nSn = Object.values(sounds).reduce((a, l) => a + l.length, 0);
  return { queries: Object.keys(photos).length, photos: nPh, sounds: nSn, ko: Math.round(js.length / 1024), fails };
}
