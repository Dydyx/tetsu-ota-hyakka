/* 時刻表鉄 — horaires */
T.data.jikoku = {
 read: [
  {t:'Le {時刻表|じこくひょう|indicateur horaire} papier', b:`<p>Deux « bibles » mensuelles : le <b>{JTB時刻表|ジェイティービーじこくひょう|indicateur JTB}</b> et le <b>{JR時刻表|ジェイアールじこくひょう|indicateur JR}</b> (Kōtsū Shimbun). Plus de 1 000 pages couvrant tous les trains JR, privés, ferries et bus express du Japon. Le numéro de mars, qui suit la {ダイヤ改正|ダイヤかいせい|révision des horaires}, est le plus vendu. Les {時刻表鉄|じこくひょうてつ|amateurs d’horaires} y planifient des voyages imaginaires ({机上旅行|きじょうりょこう|voyage sur le bureau}) !</p>`},
  {t:'Lire une page', b:`<p>Les trains sont en <b>colonnes</b> (verticales), les gares en <b>lignes</b>. En haut de colonne : {列車番号|れっしゃばんごう|numéro du train}, {列車名|れっしゃめい|nom du train}, type (特急, 快速, etc.). Les pages sont séparées en {下り|くだり|trains descendants, qui s’éloignent de Tokyo / du point d’origine de la ligne} et {上り|のぼり|trains montants, vers Tokyo}.</p>
<p>Symboles courants :</p><ul>
<li><b>レ</b> : le train passe sans s’arrêter ({通過|つうか|passage sans arrêt}).</li>
<li><b>‖</b> : le train n’emprunte pas ce tronçon (autre itinéraire).</li>
<li><b>…</b> ou vide : pas de desserte / fin de parcours.</li>
<li><b>着 / 発</b> : {着|ちゃく|arrivée} / {発|はつ|départ}.</li>
<li><b>◆</b> : train {臨時|りんじ|spécial / non quotidien} ; voir les notes de bas de colonne pour les jours.</li>
<li>Petit chiffre à côté de l’heure : {番線|ばんせん|numéro de voie}.</li></ul>`},
  {t:'Exemple', b:'__TT__'},
  {t:'Les outils numériques', b:`<p>Aujourd’hui, on utilise surtout les {乗換案内|のりかえあんない|calculateurs d’itinéraire} (Yahoo!乗換案内, ジョルダン, NAVITIME, 駅すぱあと) et les {駅の時刻表|えきのじこくひょう|horaires par gare} des sites des compagnies (JRおでかけネット, えきねっと, etc.). Les données ouvertes du {公共交通オープンデータセンター|こうきょうこうつうオープンデータセンター|Centre des données ouvertes des transports publics} (ODPT) donnent accès aux horaires et positions en temps réel de nombreuses lignes de Tokyo, via une clé développeur gratuite.</p>`},
 ],
 dia: [
  {t:'{平日|へいじつ|jours ouvrables} et {土休日|どきゅうじつ|samedis, dimanches et fériés}', b:`<p>Presque toutes les lignes ont deux grilles : semaine et week-end/fériés. En semaine, plus de trains en pointe, des {通勤快速|つうきんかいそく|rapides pour navetteurs}, des {ライナー|ライナー|trains à places réservées pour navetteurs} ; le week-end, davantage de trains touristiques (Romancecar vers Hakone, trains vers les parcs). Certaines lignes ont une troisième grille pour le samedi.</p>`},
  {t:'La {ダイヤ改正|ダイヤかいせい|révision annuelle des horaires}', b:`<p>Chaque année, généralement un samedi de mi-mars, toutes les JR révisent leurs horaires en même temps : nouveaux trains, suppressions, nouvelles gares. C’est un événement pour les fans : derniers trains d’une série ({ラストラン|ラストラン|dernière course}), premiers trains ({一番列車|いちばんれっしゃ|premier train}). Des révisions partielles ont lieu à d’autres dates (ouverture de ligne, automne).</p>`},
  {t:'{臨時列車|りんじれっしゃ|trains spéciaux} et {季節列車|きせつれっしゃ|trains saisonniers}', b:`<p>Pendant {お盆|おぼん|la fête des morts, mi-août}, {年末年始|ねんまつねんし|fin et début d’année} et la {ゴールデンウィーク|ゴールデンウィーク|Golden Week}, les compagnies ajoutent des trains. Ils figurent dans le 時刻表 avec des notes de jours. Les {団体臨時列車|だんたいりんじれっしゃ|trains affrétés} et les {回送|かいそう|trains haut-le-pied (sans voyageurs)} n’y figurent pas : c’est le domaine du 運用鉄.</p>`},
  {t:'{終夜運転|しゅうやうんてん|service toute la nuit}', b:`<p>Le soir du 31 décembre, de nombreuses lignes (Yamanote, Keikyū, Keisei, métros, etc.) circulaient toute la nuit pour le {初詣|はつもうで|première visite au sanctuaire}. Depuis la pandémie, ce service a été très réduit ou remplacé par quelques trains tardifs : à vérifier chaque année.</p>`},
  {t:'Perturbations : {運転見合わせ|うんてんみあわせ|interruption} et {間引き運転|まびきうんてん|service réduit}', b:`<p>Neige, typhons ({計画運休|けいかくうんきゅう|suppressions planifiées}, annoncées la veille), séismes, {人身事故|じんしんじこ|accident de personne}. Le {遅延証明書|ちえんしょうめいしょ|certificat de retard} est distribué dès 5 minutes de retard en pointe pour justifier son retard au travail.</p>`},
  {t:'Les {始発|しはつ|premiers trains} et {終電|しゅうでん|derniers trains}', b:`<p>La vie nocturne japonaise est rythmée par le 終電 (vers minuit-0 h 30 à Tokyo). Plusieurs compagnies ont avancé leurs derniers trains depuis 2021 pour faciliter la maintenance nocturne.</p>`},
 ],
 records: [
  ['Plus longue ligne classique','{山陰本線|さんいんほんせん|ligne San’in}, 673,8 km'],
  ['Plus long trajet sans changement (classique)','La « {サンライズ出雲|サンライズいずも|Sunrise Izumo} » : Tokyo–Izumoshi, ~953 km en ~12 h'],
  ['Plus long trajet Shinkansen direct','Tokyo–Hakata en Nozomi : 1 069 km, ~5 h'],
  ['Moins de trains par jour','Certaines lignes rurales n’ont que 3 à 5 trains par jour dans chaque sens (tronçon central du Tadami, nord du Sōya, etc.).'],
  ['Densité record','Tōkaidō Shinkansen : jusqu’à 12 Nozomi/heure ; ligne Yamanote : un train toutes les 2 min en pointe ; Meitetsu-Nagoya : 2 voies pour des dizaines de trains/heure.'],
  ['Plus haute gare JR','{野辺山|のべやま|Nobeyama}, 1 345,67 m (ligne Koumi)'],
  ['Gares extrêmes JR','Nord : {稚内|わっかない|Wakkanai} ; Sud : {西大山|にしおおやま|Nishi-Ōyama} ; Est : {根室|ねむろ|Nemuro} (depuis la fermeture de Higashi-Nemuro en mars 2025) ; Ouest : {佐世保|させぼ|Sasebo}'],
  ['Ponctualité','Retard moyen annuel du Tōkaidō Shinkansen inférieur à une minute, catastrophes naturelles comprises.'],
  ['Train le plus rapide en service','Hayabusa/Komachi à 320 km/h (Tōhoku) ; record d’essai de la L0 à 603 km/h (2015).'],
  ['Horaire « 1 train par jour »','Gares desservies par un seul train par jour dans un sens : un classique du 時刻表鉄 (ex. certains arrêts de lignes rurales).'],
 ],
 /* Exemple d’horaire stylisé (ligne fictive inspirée d’une ligne de banlieue avec omnibus et rapide) */
 sample: {
  st: ['始発駅','中央','川辺','緑台','港前','山下','終点'],
  trains: [
   {no:'1101M',type:'普通',t:['6:00','6:04','6:09','6:13','6:18','6:22','6:27']},
   {no:'3201M',type:'快速',t:['6:10','6:13','レ','レ','6:22','レ','6:29']},
   {no:'1103M',type:'普通',t:['6:15','6:19','6:24','6:28','6:33','6:37','6:42']},
   {no:'9001M',type:'臨時快速◆',t:['6:25','6:28','レ','レ','6:37','‖','‖']},
   {no:'1105M',type:'普通',t:['6:30','6:34','6:39','6:43','6:48','6:52','6:57']},
  ]
 }
};

/* Règles de numérotation des trains (列車番号) — pour le décodeur 運用鉄 */
T.data.ressha = {
 suffix: { M: 'train électrique automoteur ({電車|でんしゃ|EMU})', D: 'autorail ({気動車|きどうしゃ|DMU})', '': 'train {客車|きゃくしゃ|tracté par locomotive} ou train de marchandises', other: 'D’autres lettres (K, H, T, S, Y, C, etc.) servent localement chez JR East et JR West à distinguer les secteurs ou les compagnies d’origine des trains en service direct.' },
};
