'use strict';
/* Furigana automatiques : tout kanji affiché hors <ruby> reçoit sa lecture.
   Dictionnaire T.furiDict (js/data/furi.js) : w = mots, s = segments entiers, k = kanji isolés. */
(() => {
const F = T.furiDict || { w: {}, s: {}, k: {} };
const KAN = /[々〆ヶ㐀-䶿一-鿿豈-﫿]/;
const JP = /[々〆぀-ゟ゠-ヿ㐀-䶿一-鿿豈-﫿]+/g;
const SKIP = new Set(['RUBY', 'RT', 'RP', 'SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'NOSCRIPT', 'TITLE']);
const PART = 'のがをにでとはへもやかねよ';
const SVG = 'http://www.w3.org/2000/svg';
let MAX = 1; for (const k in F.w) if (k.length > MAX) MAX = k.length;

/* Kanji inconnu : kun-yomi devant des okurigana, on-yomi dans un composé (KANJIDIC2) */
const kfall = (run, i) => {
  const [kun, on] = F.k[run[i]].split('|'), nx = run[i + 1] || '', pv = run[i - 1] || '';
  if (nx >= 'ぁ' && nx <= 'ゟ' && kun) return kun;
  if ((KAN.test(nx) || KAN.test(pv)) && on) return on;
  return kun || on;
};
/* Segment japonais → encodage « {漢字|よみ}かな » */
const encode = run => {
  if (run.length > 1 && F.w[run]) return F.w[run]; // mot entier connu : une seule lecture (東日本 → ひがしにほん)
  if (F.s[run]) return F.s[run];
  let out = '', i = 0;
  while (i < run.length) {
    let hit = '';
    for (let L = Math.min(MAX, run.length - i); L > 0; L--) { const w = run.substr(i, L); if (F.w[w]) { hit = w; break; } }
    const nx = run[i + hit.length] || '';
    if (hit && !(hit.length === 1 && F.k[hit] && F.k[hit].split('|')[0] && nx >= 'ぁ' && nx <= 'ゟ' && !PART.includes(nx))) { out += F.w[hit]; i += hit.length; continue; }
    const c = run[i];
    out += KAN.test(c) && F.k[c] ? `{${c}|${kfall(run, i)}}` : c;
    i++;
  }
  return out;
};
const toHtml = enc => enc.replace(/\{([^|}]+)\|([^}]*)\}/g, '<ruby>$1<rt>$2</rt></ruby>')
  .replace(/([々〆ヶ㐀-䶿一-鿿豈-﫿])(?![^<]*<\/ruby>)(?![^<]*<rt>)/g, '<span class="nofuri">$1</span>');
const toKana = enc => enc.replace(/\{([^|}]+)\|([^}]*)\}/g, '$2');

/* API : texte brut → HTML avec ruby / lecture en kana */
/* Suffixe de série après un numéro : H100形 → がた, E235系 → けい, 0型 → がた */
const SUF = { '形': 'がた', '型': 'がた', '系': 'けい' };
const encodeAfter = (run, prev) => /[A-Za-z0-9０-９]$/.test(prev || '') && SUF[run[0]] ? `{${run[0]}|${SUF[run[0]]}}` + (run.length > 1 ? encode(run.slice(1)) : '') : encode(run);
T.furiHtml = text => { const parts = String(text).split(/([々〆぀-ゟ゠-ヿ㐀-䶿一-鿿豈-﫿]+)/);
  return parts.map((p, i) => i % 2 ? (KAN.test(p) ? toHtml(encodeAfter(p, parts[i - 1])) : p) : T.esc(p)).join(''); };
T.kana = text => String(text).replace(JP, r => KAN.test(r) ? toKana(encode(r)) : r);
/* Nom avec lecture connue (ex. étiquette OpenStreetMap name:ja-Hira) */
T.rubyWith = (name, reading) => reading && KAN.test(name) && !KAN.test(reading) ? `<ruby>${T.esc(name)}<rt>${T.esc(reading)}</rt></ruby>` : T.esc(name);

const skipped = n => {
  for (let p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
    if (SKIP.has(p.tagName) || p.namespaceURI === SVG || p.classList.contains('nofuri')) return true;
  }
  return false;
};
const doOption = o => {
  if (o.dataset.furi) return; const t = o.textContent; if (!KAN.test(t)) return;
  o.dataset.furi = 1; o.textContent = t.replace(JP, r => KAN.test(r) ? `${r}（${toKana(encode(r))}）` : r);
};
const placeholder = el => {
  if (el.dataset.furi || !KAN.test(el.placeholder)) return;
  el.dataset.furi = 1; el.placeholder = el.placeholder.replace(JP, r => KAN.test(r) ? `${r}（${toKana(encode(r))}）` : r);
};
T.furiganize = root => {
  if (!root || !root.nodeType) return;
  if (root.nodeType === 3) root = root.parentNode;
  if (!root || root.nodeType !== 1 || !root.isConnected) return;
  const list = [];
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => KAN.test(n.data) && !skipped(n) ? 1 : 3 });
  while (tw.nextNode()) list.push(tw.currentNode);
  for (const n of list) {
    const tpl = document.createElement('template'); tpl.innerHTML = T.furiHtml(n.data);
    n.replaceWith(tpl.content);
  }
  if (root.tagName === 'OPTION') doOption(root); else root.querySelectorAll('option').forEach(doOption);
  if (root.placeholder) placeholder(root); root.querySelectorAll('[placeholder]').forEach(placeholder);
};
/* Observe tout contenu ajouté (pages, galeries, popups de carte, quiz…) */
T.furiStart = () => {
  T.furiganize(document.body);
  new MutationObserver(ms => {
    const roots = new Set();
    for (const m of ms) {
      if (m.type === 'characterData') roots.add(m.target.parentNode);
      else m.addedNodes.forEach(n => roots.add(n.nodeType === 3 ? n.parentNode : n));
    }
    roots.forEach(r => r && T.furiganize(r));
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
};
})();
