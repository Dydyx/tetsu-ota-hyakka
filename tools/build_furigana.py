"""Construit js/data/furi.js : dictionnaire de furigana pour l'affichage automatique."""
# Usage : py tools/build_furigana.py corpus.json js/data/furi.js  (corpus exporté depuis le navigateur ; tools/dl/ contient kanjidic2.xml.gz et routes.json)
import json, re, sys, collections
import fugashi
corpus_path, out_path = sys.argv[1], sys.argv[2]
C = json.load(open(corpus_path, encoding='utf-8'))
tagger = fugashi.Tagger()

KAN = '\u3005\u3006\u30f6\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff'
KANRE = re.compile('[' + KAN + ']')
JPRE = re.compile('^[\u3005\u3006\u3040-\u309f\u30a0-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+$')
def hira(s): return ''.join(chr(ord(c) - 0x60) if '\u30a1' <= c <= '\u30f6' and c != '\u30f6' else c for c in s)

def align(surface, reading):
    """Renvoie l'encodage '{漢字|よみ}かな…' ou None."""
    reading = hira(reading)
    if not KANRE.search(surface): return None
    parts = re.findall('[' + KAN + ']+|[^' + KAN + ']+', surface)
    pat = ''.join('(.+?)' if KANRE.match(p) else '(' + re.escape(hira(p)) + ')' for p in parts)
    m = re.fullmatch(pat, reading)
    if m:
        return ''.join('{%s|%s}' % (p, g) if KANRE.match(p) else p for p, g in zip(parts, m.groups()))
    return '{%s|%s}' % (surface, reading)

# --- Lectures imposées par les données de l'app (gares, lignes, termes) ---
OV = {}
for k, r in C['pairs']:
    ks, rs = k.split(), r.split()
    if len(ks) != len(rs): ks, rs = [k.replace(' ', '')], [r.replace(' ', '')]
    for a, b in zip(ks, rs):
        a = a.strip('・'); b = b.strip('・')
        if len(a) < 2 or not JPRE.match(a) or not KANRE.search(a) or not JPRE.match(b): continue
        if KANRE.search(b): continue
        OV.setdefault(a, hira(b))
import os as _os
_R = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'dl', 'routes.json')
if _os.path.exists(_R):
    for e in json.load(open(_R, encoding='utf-8'))['elements']:
        t = e.get('tags', {}); n = t.get('name', ''); h = t.get('name:ja-Hira') or t.get('name:ja_kana') or ''
        if n and h and JPRE.match(n) and KANRE.search(n) and JPRE.match(h) and not KANRE.search(h) and len(n) >= 2:
            OV.setdefault(n, hira(h))
OVK = sorted(OV, key=len, reverse=True)
OVMAX = max(map(len, OVK))

FIX = {'日本': 'にほん', '所': 'しょ', '東日本': 'ひがしにほん', '西日本': 'にしにほん'}
def analyse(run):
    """Liste de (surface, lecture) : analyse du segment entier, puis lectures imposées alignées sur les mots."""
    toks = []
    for w in tagger(run):
        kana = w.feature.kana if w.feature.kana not in (None, '*') else ''
        toks.append([w.surface, hira(kana)])
    for t in toks:
        if t[0] in FIX: t[1] = FIX[t[0]]
    starts, pos = [], 0
    for t in toks: starts.append(pos); pos += len(t[0])
    ends = [st + len(t[0]) for st, t in zip(starts, toks)]
    out, i = [], 0
    while i < len(toks):
        st, hit = starts[i], None
        for L in range(min(OVMAX, len(run) - st), 1, -1):
            w = run[st:st + L]
            if w in OV and (st + L) in ends: hit = w; break
        if hit:
            out.append((hit, OV[hit])); j = ends.index(st + len(hit)); i = j + 1
        else:
            out.append(tuple(toks[i])); i += 1
    return out

def encode_tokens(toks):
    enc = []
    for s, r in toks:
        e = align(s, r) if (r and KANRE.search(s)) else None
        enc.append((s, e))
    return enc

runs = [r for r, n in C['runs']]
import os
ROUTES = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dl', 'routes.json')
if os.path.exists(ROUTES):
    JPF = '[々〆぀-ゟ゠-ヿ㐀-䶿一-鿿豈-﫿]+'
    osm = json.load(open(ROUTES, encoding='utf-8'))['elements']
    for e in osm:
        t = e.get('tags', {})
        for k in ('name', 'name:ja', 'operator', 'from', 'to', 'network'):
            runs += re.findall(JPF, t.get(k, ''))
    print('osm relations', len(osm))
# segments des attributs (placeholder, option)
for a in C['attrs']:
    runs += re.findall('[\u3005\u3006\u3040-\u309f\u30a0-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+', a)
runs = sorted(set(r for r in runs if KANRE.search(r)))

analysed = {r: encode_tokens(analyse(r)) for r in runs}
cnt = collections.defaultdict(collections.Counter)
for r, toks in analysed.items():
    for s, e in toks:
        if e: cnt[s][e] += 1
W = {s: c.most_common(1)[0][0] for s, c in cnt.items()}
for s, r in list(OV.items()) + list(FIX.items()):
    e = align(s, r)
    if e: W[s] = e

# --- Repli : lectures kun|on par kanji (KANJIDIC2, EDRDG, CC BY-SA 4.0) ---
import gzip, xml.etree.ElementTree as ET
K = {}
KD = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'dl', 'kanjidic2.xml.gz')
for ch in ET.parse(gzip.open(KD)).getroot().iter('character'):
    c = ch.findtext('literal')
    if ch.find('codepoint/cp_value[@cp_type="jis208"]') is None: continue
    ons = [hira(r.text) for r in ch.iter('reading') if r.get('r_type') == 'ja_on']
    kuns = [r.text.strip('-').split('.')[0] for r in ch.iter('reading') if r.get('r_type') == 'ja_kun']
    kuns = [k for k in kuns if k]
    if ons or kuns: K[c] = (kuns[0] if kuns else '') + '|' + (ons[0] if ons else '')
def kfall(run, i):
    c = run[i]; kun, on = K[c].split('|')
    nxt = run[i + 1] if i + 1 < len(run) else ''; prv = run[i - 1] if i else ''
    if nxt and 'ぁ' <= nxt <= 'ゟ' and kun: return kun
    if (KANRE.match(nxt or ' ') or KANRE.match(prv or ' ')) and on: return on
    return kun or on
MAXL = 20
def greedy(run):
    out, i = '', 0
    while i < len(run):
        hit = None
        for L in range(min(MAXL, len(run) - i), 0, -1):
            if run[i:i + L] in W: hit = run[i:i + L]; break
        nx = run[i + len(hit)] if hit and i + len(hit) < len(run) else ''
        if hit and not (len(hit) == 1 and hit in K and K[hit].split('|')[0] and 'ぁ' <= nx <= 'ゟ' and nx not in 'のがをにでとはへもやかねよ'):
            out += W[hit]; i += len(hit); continue
        c = run[i]
        out += ('{%s|%s}' % (c, kfall(run, i)) if c in K else c) if KANRE.match(c) else c
        i += 1
    return out
S = {}
for r, toks in analysed.items():
    full = ''.join(e if e else s for s, e in toks)
    # kanji sans lecture dans l'analyse : utiliser le repli
    if not all(e or not KANRE.search(s) for s, e in toks):
        full = greedy(r)
    if greedy(r) != full: S[r] = full

W = {k: v for k, v in W.items() if len(k) <= MAXL}
js = '/* Généré par tools/furigana : lectures des kanji (fugashi + UniDic, corrigé par les données) */\nT.furiDict = ' + json.dumps({'w': W, 's': S, 'k': K}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(out_path, 'w', encoding='utf-8').write(js)
print('runs', len(runs), 'W', len(W), 'S', len(S), 'K', len(K), 'bytes', len(js.encode('utf-8')))
