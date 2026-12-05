/* Sections, opérateurs, catégories, niveaux */
T.data.sections = [
  { id: 'sharyo', k: '車両鉄', r: 'しゃりょうてつ', ro: 'Sharyō-tetsu', fr: 'Connaître les trains', c: '#0a8f4a', code: 'SR',
    lead: 'Identifier chaque série, comprendre sa technique, son histoire et savoir où et quand la voir.',
    tabs: [['zukan', '図鑑', 'Encyclopédie'], ['kigo', '形式', 'Décodeur de codes'], ['nenpyo', '年表', 'Chronologie'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'rosen', k: '路線鉄', r: 'ろせんてつ', ro: 'Rosen-tetsu', fr: 'Connaître les lignes', c: '#e8581c', code: 'RS',
    lead: 'La carte ferroviaire du Japon, ligne par ligne : tracé, gares, trains, conseils de voyage.',
    tabs: [['map', '路線図', 'Carte interactive'], ['list', '路線', 'Toutes les lignes'], ['co', '会社', 'Compagnies'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'unyo', k: '運用鉄', r: 'うんようてつ', ro: 'Un\'yō-tetsu', fr: 'Affectations des trains', c: '#0b6fc2', code: 'UY',
    lead: 'Partir d’un train pour retrouver ses lignes, ses dépôts et ses services.',
    tabs: [['list', '車両→路線', 'Du train aux lignes'], ['basics', 'しくみ', 'Comprendre les 運用'], ['ressha', '列車番号', 'Décodeur de n° de train'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'tori', k: '撮り鉄', r: 'とりてつ', ro: 'Tori-tetsu', fr: 'Photographier les trains', c: '#d3262f', code: 'TR',
    lead: 'Spots mythiques, lumière, saisons, technique et bonnes manières du photographe ferroviaire.',
    tabs: [['spots', '撮影地', 'Spots photo'], ['photos', '写真', 'Photothèque'], ['sun', '光線', 'Calculateur de lumière'], ['tech', '技術', 'Technique'], ['manners', 'マナー', 'Éthique'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'nori', k: '乗り鉄', r: 'のりてつ', ro: 'Nori-tetsu', fr: 'Parcourir les lignes', c: '#d99a00', code: 'NR',
    lead: 'Les plus beaux paysages vus du train, le bon côté du wagon, les billets et les trains touristiques.',
    tabs: [['views', '車窓', 'Paysages du train'], ['kippu', 'きっぷ', 'Billets & pass'], ['kanko', '観光列車', 'Trains touristiques'], ['kanjo', '完乗', 'Carnet de lignes'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'oto', k: '音鉄', r: 'おとてつ', ro: 'Oto-tetsu', fr: 'Sons des trains et des gares', c: '#7a3fb0', code: 'OT',
    lead: 'Moteurs, onduleurs, sifflets, mélodies de départ : écouter, reconnaître, enregistrer.',
    tabs: [['train', '車両の音', 'Sons des trains'], ['eki', '駅の音', 'Sons des gares'], ['rec', '録音', 'Enregistrer'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'jikoku', k: '時刻表鉄', r: 'じこくひょうてつ', ro: 'Jikokuhyō-tetsu', fr: 'Étudier les horaires', c: '#008b8b', code: 'JK',
    lead: 'Lire un 時刻表, comprendre les ダイヤ, leurs variations et dessiner un graphique de circulation.',
    tabs: [['read', '読み方', 'Lire un horaire'], ['dia', 'ダイヤ', 'Variations'], ['graph', 'ダイヤグラム', 'Graphique interactif'], ['records', '記録', 'Records & curiosités'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'haisen', k: '廃線マニア', r: 'はいせんマニア', ro: 'Haisen mania', fr: 'Lignes et gares abandonnées', c: '#8a5a2b', code: 'HS',
    lead: 'Gares fantômes, ponts oubliés, tunnels et voies vertes : l’archéologie ferroviaire.',
    tabs: [['list', '廃線跡', 'Sites & carte'], ['iko', '遺構', 'Lire les vestiges'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
  { id: 'ekiben', k: '駅弁鉄', r: 'えきべんてつ', ro: 'Ekiben-tetsu', fr: 'Les bentō de gare', c: '#c2410c', code: 'EB',
    lead: 'Les 駅弁 emblématiques, gare par gare : histoire, prix, contenant, où les trouver.',
    tabs: [['list', '駅弁', 'Catalogue & carte'], ['bunka', '文化', 'Culture du ekiben'], ['learn', '上達', 'Progresser'], ['quiz', 'QCM', 'Quiz']] },
];

/* Niveaux (段位) par section, selon les points d’expérience */
T.data.levels = [
  { xp: 0, k: '見習い', r: 'みならい', fr: 'Apprenti' },
  { xp: 120, k: '初級', r: 'しょきゅう', fr: 'Débutant' },
  { xp: 350, k: '中級', r: 'ちゅうきゅう', fr: 'Intermédiaire' },
  { xp: 800, k: '上級', r: 'じょうきゅう', fr: 'Avancé' },
  { xp: 1600, k: '達人', r: 'たつじん', fr: 'Maître' },
];

T.data.ops = {
  JNR: ['国鉄', 'こくてつ', 'Chemins de fer nationaux (JNR, 1949-1987)'],
  JRH: ['JR北海道', 'ジェイアールほっかいどう', 'JR Hokkaidō'],
  JRE: ['JR東日本', 'ジェイアールひがしにほん', 'JR East'],
  JRC: ['JR東海', 'ジェイアールとうかい', 'JR Central'],
  JRW: ['JR西日本', 'ジェイアールにしにほん', 'JR West'],
  JRS: ['JR四国', 'ジェイアールしこく', 'JR Shikoku'],
  JRK: ['JR九州', 'ジェイアールきゅうしゅう', 'JR Kyūshū'],
  JRF: ['JR貨物', 'ジェイアールかもつ', 'JR Freight'],
  ODA: ['小田急電鉄', 'おだきゅうでんてつ', 'Odakyū'],
  KIN: ['近畿日本鉄道', 'きんきにっぽんてつどう', 'Kintetsu'],
  TOB: ['東武鉄道', 'とうぶてつどう', 'Tōbu'],
  SEI: ['西武鉄道', 'せいぶてつどう', 'Seibu'],
  KSE: ['京成電鉄', 'けいせいでんてつ', 'Keisei'],
  KQ: ['京浜急行電鉄', 'けいひんきゅうこうでんてつ', 'Keikyū'],
  MEI: ['名古屋鉄道', 'なごやてつどう', 'Meitetsu'],
  NAN: ['南海電気鉄道', 'なんかいでんきてつどう', 'Nankai'],
  HKY: ['阪急電鉄', 'はんきゅうでんてつ', 'Hankyū'],
  KHN: ['京阪電気鉄道', 'けいはんでんきてつどう', 'Keihan'],
  HSN: ['阪神電気鉄道', 'はんしんでんきてつどう', 'Hanshin'],
  TKY: ['東急電鉄', 'とうきゅうでんてつ', 'Tōkyū'],
  MET: ['東京メトロ', 'とうきょうメトロ', 'Tokyo Metro'],
  TOEI: ['都営地下鉄', 'とえいちかてつ', 'Toei (métro de Tokyo)'],
  ENO: ['江ノ島電鉄', 'えのしまでんてつ', 'Enoden'],
  HKN: ['箱根登山鉄道', 'はこねとざんてつどう', 'Hakone Tozan'],
  OIG: ['大井川鐵道', 'おおいがわてつどう', 'Ōigawa Railway'],
  KRB: ['黒部峡谷鉄道', 'くろべきょうこくてつどう', 'Kurobe Gorge Railway'],
  SAN: ['三陸鉄道', 'さんりくてつどう', 'Sanriku Railway'],
  TSU: ['津軽鉄道', 'つがるてつどう', 'Tsugaru Railway'],
  CHO: ['銚子電気鉄道', 'ちょうしでんきてつどう', 'Chōshi Dentetsu'],
  EIZ: ['叡山電鉄', 'えいざんでんてつ', 'Eizan Electric'],
  FJK: ['富士山麓電気鉄道', 'ふじさんろくでんきてつどう', 'Fujikyū'],
  IZK: ['伊豆急行', 'いずきゅうこう', 'Izukyū'],
  HOR: ['肥薩おれんじ鉄道', 'ひさつおれんじてつどう', 'Hisatsu Orange Railway'],
  ETR: ['えちごトキめき鉄道', 'えちごトキめきてつどう', 'Echigo Tokimeki'],
  MAS: ['南阿蘇鉄道', 'みなみあそてつどう', 'Minami-Aso Railway'],
  WKY: ['和歌山電鐵', 'わかやまでんてつ', 'Wakayama Electric'],
  NGD: ['長野電鉄', 'ながのでんてつ', 'Nagano Dentetsu'],
  CHC: ['秩父鉄道', 'ちちぶてつどう', 'Chichibu Railway'],
  MOK: ['真岡鐵道', 'もおかてつどう', 'Mooka Railway'],
  OSM: ['大阪メトロ', 'おおさかメトロ', 'Osaka Metro'],
  PRIV: ['その他', 'そのた', 'Divers'],
};

T.data.cats = {
  shinkansen: ['新幹線', 'しんかんせん', 'Shinkansen'],
  tokkyu: ['特急形', 'とっきゅうがた', 'Trains express'],
  tsukin: ['通勤・近郊形', 'つうきん・きんこうがた', 'Navette & régional'],
  kidosha: ['気動車', 'きどうしゃ', 'Autorails diesel/hybrides'],
  kikansha: ['機関車', 'きかんしゃ', 'Locomotives'],
  sl: ['蒸気機関車', 'じょうききかんしゃ', 'Locomotives à vapeur'],
  kanko: ['観光列車', 'かんこうれっしゃ', 'Trains touristiques & croisières'],
  special: ['事業用・試験車', 'じぎょうよう・しけんしゃ', 'Trains d’inspection & d’essai'],
  chikatetsu: ['地下鉄車両', 'ちかてつしゃりょう', 'Métro'],
  romen: ['路面電車', 'ろめんでんしゃ', 'Tramways'],
  shinkotsu: ['モノレール・新交通', 'モノレール・しんこうつう', 'Monorails & métros automatiques'],
  cable: ['ケーブルカー', 'ケーブルカー', 'Funiculaires'],
  kyakusha: ['客車', 'きゃくしゃ', 'Voitures tractées'],
  kasha: ['貨車', 'かしゃ', 'Wagons de marchandises'],
};
/* Types de lignes */
T.data.ltypes = [['sk', '新幹線', 'しんかんせん', 'Shinkansen'], ['jr', 'JR在来線', 'ジェイアールざいらいせん', 'Lignes classiques JR'], ['pv', '私鉄', 'してつ', 'Compagnies privées'], ['3s', '第三セクター', 'だいさんセクター', '3e secteur'], ['mt', '地下鉄', 'ちかてつ', 'Métro'],
  ['tram', '路面電車', 'ろめんでんしゃ', 'Tramways'], ['mono', 'モノレール・新交通', 'モノレール・しんこうつう', 'Monorails & AGT'], ['cable', 'ケーブルカー', 'ケーブルカー', 'Funiculaires'], ['rope', 'ロープウェイ', 'ロープウェイ', 'Téléphériques'], ['fret', '貨物線', 'かもつせん', 'Lignes de fret']];
/* Fiches compagnies (date de création, réseau, etc.) : T.data.co[code] = { est, km, gauge, elec, d, kind } */
T.data.co = {};
/* Termes du glossaire hors fiches : chaînes {kanji|kana|traduction} */
T.data.yogo = [];
/* Ajout compact de données (fichiers js/data/z-*.js).
   lignes : [id, nom, kana, fr, compagnie, type, km, écartement, électrification, ouverture, description, options]
   trains : [id, nom, compagnie, catégorie, année, retrait, vitesse, composition, statut, 'lignes séparées par des espaces', description, options]
   options : q (recherche photo), depot, nick, tip (trains) ; ride, services, c, loop, vmax, ends, wd, cut, st + full (liste complète saisie à la main, gares Wikidata) (lignes) */
(() => {
  const ELEC = { no: 'non électrifiée', dc15: '1 500 V DC', dc6: '600 V DC', dc75: '750 V DC', dc3: '3 000 V DC', ac20: '20 kV AC', ac25: '25 kV AC', 'dc15/ac20': '1 500 V DC / 20 kV AC', ac600: '600 V triphasé', cable: 'câble (treuil électrique)', rope: 'câble aérien' };
  const PAL = ['#0a8f4a', '#e8581c', '#0b6fc2', '#d3262f', '#d99a00', '#7a3fb0', '#008b8b', '#8a5a2b', '#c2410c', '#2e7d32', '#b5179e', '#1d4ed8', '#9a3412', '#0f766e', '#be123c', '#4d7c0f'];
  const col = op => { let h = 0; for (const c of op) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PAL[h % PAL.length]; };
  T.add = ({ ops = {}, co = {}, lines = [], trains = [], yogo = [], patch = {} }) => {
    Object.assign(T.data.ops, ops); Object.assign(T.data.co, co); T.data.yogo.push(...yogo);
    for (const [id, p] of Object.entries(patch)) { const x = T.data.trains.find(t => t.id === id) || T.data.lines.find(l => l.id === id); if (x) { const { dAdd, ...rest } = p; Object.assign(x, rest); if (dAdd) x.d = (x.d || '') + ' ' + dAdd; } else console.warn('patch: id inconnu', id); }
    for (const [id, n, k, fr, op, type, km, gauge, elec, open, d, o = {}] of lines)
      T.data.lines.push({ id, n, k, fr, op, type, km, gauge, elec: ELEC[elec] || String(elec || '').replace(/^[a-z0-9/]+(?= )/, m => ELEC[m] || m), open, d, st: o.st || [], c: o.c || col(op), vmax: o.vmax, ride: o.ride || '', services: o.services, loop: o.loop, ends: o.ends, wd: o.wd, cut: o.cut, full: o.full });
    for (const [id, n, op, cat, y, end, v, cars, st, ls, d, o = {}] of trains)
      T.data.trains.push({ id, n, op, cat, y, end: end || null, v, cars: String(cars || '—'), st, lines: ls ? ls.split(' ') : [], d, q: o.q || ((T.data.ops[op] || [, , op])[2].replace(/ \(.*\)/, '') + ' ' + n.replace(/ .*/, '').replace(/系$/, ' series').replace(/[形型]$/, '')), depot: o.depot, nick: o.nick, tip: o.tip });
  };
})();
/* Gares complètes (js/data/stations.js, généré par tools/build_stations.js depuis Wikidata) */
T.addSt = map => { for (const l of T.data.lines) if (map[l.id] && l.st.length < 2) { l.st = map[l.id]; l.full = true; } };
T.data.status = { s: ['現役', 'げんえき', 'En service', 'ok'], r: ['引退間近', 'いんたいまぢか', 'Rare / en retrait', 'warn'], x: ['引退', 'いんたい', 'Retiré', 'ko'] };

/* Ressources japonaises et internationales utiles */
T.data.resources = [
  ['Wikipedia (japonais) — 鉄道車両/路線 : la base la plus complète', 'https://ja.wikipedia.org/wiki/Portal:鉄道'],
  ['鉄道ファン / railf.jp — actualités quotidiennes du rail', 'https://railf.jp/'],
  ['鉄道コム — actualités, événements, 撮影地情報', 'https://www.tetsudo.com/'],
  ['鉄道チャンネル — actualités', 'https://tetsudo-ch.com/'],
  ['OpenRailwayMap — réseau ferré mondial', 'https://www.openrailwaymap.org/'],
  ['地理院地図 — cartes officielles (anciennes lignes visibles sur les vieilles photos aériennes)', 'https://maps.gsi.go.jp/'],
  ['Wikimedia Commons — photos et sons libres', 'https://commons.wikimedia.org/wiki/Category:Rail_transport_in_Japan'],
  ['JR東日本 えきねっと — réservations', 'https://www.eki-net.com/'],
  ['JR西日本 e5489 — réservations', 'https://e5489.jr-odekake.net/'],
  ['スマートEX — Shinkansen Tōkaidō/Sanyō/Kyūshū', 'https://smart-ex.jp/'],
  ['駅すぱあと / ジョルダン / NAVITIME — itinéraires et horaires', 'https://www.jorudan.co.jp/'],
];
