/* 廃線 — lignes, gares et ouvrages abandonnés. type: line / station / bridge / tunnel / museum */
T.data.haisen = [
{id:'usui',n:'碓氷峠 (信越本線 横川〜軽井沢)',k:'うすいとうげ',fr:'Col d’Usui',type:'line',pref:'群馬県',lat:36.3683,lng:138.7148,closed:1997,opened:1893,
 d:'Rampe de 66,7 ‰, la plus raide des JR, d’abord en crémaillère Abt (1893-1963) puis en adhérence avec les EF63 de pousse. Fermée le 30 septembre 1997 à l’ouverture du Shinkansen de Nagano.',
 remains:'La {めがね橋|めがねばし|« pont-lunettes »} ({碓氷第三橋梁|うすいだいさんきょうりょう|pont n°3 d’Usui}, 1892, plus grand pont en briques du Japon, {重要文化財|じゅうようぶんかざい|bien culturel important}), tunnels en briques, ancienne sous-station de {丸山変電所|まるやまへんでんしょ|Maruyama}.',
 access:'Le sentier « {アプトの道|アプトのみち|chemin de l’Abt} » (6 km) relie la gare de 横川 à la めがね橋 en suivant l’ancienne voie. Au départ : {碓氷峠鉄道文化むら|うすいとうげてつどうぶんかむら|parc ferroviaire d’Usui} (conduite d’EF63, trolley).',q:'Usui third bridge megane'},
{id:'taushubetsu',n:'タウシュベツ川橋梁 (士幌線)',k:'タウシュベツがわきょうりょう (しほろせん)',fr:'Pont de la Taushubetsu',type:'bridge',pref:'北海道',lat:43.3895,lng:143.1820,closed:1987,opened:1937,
 d:'Pont en arches de béton de l’ancienne ligne Shihoro, englouti chaque année par le lac de barrage de {糠平|ぬかびら|Nukabira} : il apparaît en hiver/printemps et disparaît sous l’eau à l’automne. On le surnomme le « {幻の橋|まぼろしのはし|pont fantôme} ». Il s’effondre peu à peu.',
 remains:'Le pont lui-même et une série d’autres ponts en arches le long de la route 273 (classés {登録有形文化財|とうろくゆうけいぶんかざい|biens culturels enregistrés}).',
 access:'Belvédère au bord de la route ; accès au pied du pont uniquement via des visites guidées (route forestière fermée). Ours bruns : prudence.',q:'Taushubetsu bridge'},
{id:'taisha',n:'旧大社駅 (大社線)',k:'きゅうたいしゃえき',fr:'Ancienne gare de Taisha',type:'station',pref:'島根県',lat:35.3870,lng:132.6850,closed:1990,opened:1912,
 d:'Gare monumentale de style japonais (1924) au toit de sanctuaire, construite pour les pèlerins d’{出雲大社|いずもたいしゃ|Izumo Taisha}. Ligne fermée le 1er avril 1990.',
 remains:'Bâtiment intact ({重要文化財|じゅうようぶんかざい|bien culturel important}), quais, lanternes, une D51 exposée. Restauration récente.',
 access:'Bus depuis Izumoshi ; 10 min à pied d’Izumo Taisha.',q:'Former Taisha Station'},
{id:'sanko',n:'三江線 (宇都井駅)',k:'さんこうせん (うづいえき)',fr:'Ligne Sankō (gare d’Uzui)',type:'line',pref:'島根県・広島県',lat:34.8760,lng:132.5410,closed:2018,opened:1930,
 d:'Ligne rurale de 108 km le long du fleuve {江の川|ごうのかわ|Gōnokawa}, fermée le 31 mars 2018. La gare d’{宇都井|うづい|Uzui}, perchée à 20 m sur un viaduc, était surnommée « {天空の駅|てんくうのえき|gare du ciel} ».',
 remains:'Gare d’Uzui et viaduc ; une association y fait rouler une draisine/petit train lors d’événements (« {天空の駅|てんくうのえき|} » illuminations).',
 access:'Voiture conseillée. Consulter le site de l’association locale.',q:'Uzui Station Sanko line'},
{id:'takachiho',n:'高千穂鉄道 (高千穂橋梁)',k:'たかちほてつどう',fr:'Pont de Takachiho',type:'bridge',pref:'宮崎県',lat:32.7180,lng:131.3110,closed:2008,opened:1935,
 d:'Ancienne ligne Takachiho (ex-JNR), ravagée par le typhon de 2005, fermée officiellement en 2008. Son pont culminait à 105 m, le plus haut pont ferroviaire du Japon.',
 remains:'Le « {高千穂あまてらす鉄道|たかちほあまてらすてつどう|Takachiho Amaterasu Railway} » fait circuler une voiturette ouverte (Grand Super Cart) jusqu’au milieu du pont.',
 access:'Gare de Takachiho, ville des gorges et des mythes.',q:'Takachiho bridge railway'},
{id:'ginga',n:'ふるさと銀河線 (陸別駅)',k:'ふるさとぎんがせん',fr:'Ligne Furusato Ginga',type:'line',pref:'北海道',lat:43.4680,lng:143.7470,closed:2006,opened:1910,
 d:'Ancienne ligne JNR {池北線|ちほくせん|Chihoku}, exploitée par une compagnie du troisième secteur jusqu’au 20 avril 2006. Traverse la région la plus froide du Japon ({陸別|りくべつ|Rikubetsu}).',
 remains:'À Rikubetsu, des bénévoles font rouler les anciens autorails et proposent même de les conduire (« {りくべつ鉄道|りくべつてつどう|Rikubetsu Railway} »).',
 access:'Bus depuis Obihiro ou Kitami.',q:'Rikubetsu railway Furusato Ginga'},
{id:'yubari',n:'石勝線夕張支線',k:'せきしょうせんゆうばりしせん',fr:'Embranchement de Yūbari',type:'line',pref:'北海道',lat:43.0570,lng:141.9740,closed:2019,opened:1892,
 d:'Ligne de la ville minière en déclin de Yūbari, fermée le 1er avril 2019 à l’initiative du maire (« fermeture offensive »).',
 remains:'Gares de {清水沢|しみずさわ|Shimizusawa}, {鹿ノ谷|しかのたに|Shikanotani} ; vestiges miniers, ancienne gare de Yūbari.',
 access:'Bus depuis Shin-Yūbari.',q:'Yubari Station Sekisho line'},
{id:'rumoi',n:'留萌本線 (増毛駅)',k:'るもいほんせん (ましけえき)',fr:'Ligne Rumoi (gare de Mashike)',type:'line',pref:'北海道',lat:43.8530,lng:141.5240,closed:2026,opened:1910,
 d:'Ligne fermée par étapes : Rumoi–Mashike le 5 décembre 2016, Ishikari-Numata–Rumoi le 1er avril 2023, et le dernier tronçon Fukagawa–Ishikari-Numata le 31 mars 2026 (environ 660 personnes dans le dernier train). La gare de {増毛|ましけ|Mashike} est connue grâce au film « {駅 STATION|えき ステーション|Station} » avec Ken Takakura.',
 remains:'Gare de Mashike restaurée en point d’information touristique, quartier historique ; gares de {恵比島|えびしま|Ebishima} (décor du drama « すずらん »).',
 access:'Bus de remplacement depuis Fukagawa / Rumoi.',q:'Mashike Station'},
{id:'hidaka',n:'日高本線 (鵡川〜様似)',k:'ひだかほんせん',fr:'Ligne Hidaka (Mukawa–Samani)',type:'line',pref:'北海道',lat:42.1280,lng:142.9200,closed:2021,opened:1913,
 d:'116 km le long de la côte des haras ({サラブレッド|サラブレッド|pur-sangs}), coupés par une tempête en 2015 et jamais réparés, fermés le 1er avril 2021.',
 remains:'Voie au ras des vagues, ponts, gares de bois.',access:'Bus JR.',q:'Hidaka line coast'},
{id:'sassho',n:'札沼線 (新十津川駅)',k:'さっしょうせん (しんとつかわえき)',fr:'Ligne Sasshō (Shin-Totsukawa)',type:'station',pref:'北海道',lat:43.5340,lng:141.8730,closed:2020,opened:1931,
 d:'La gare de Shin-Totsukawa n’avait qu’un train par jour (arrivée à 10 h, départ à 10 h). Le tronçon nord fermé le 7 mai 2020 (dernier train avancé au 17 avril à cause du Covid).',
 remains:'Gare conservée avec le panneau et le quai ; écoles maternelles voisines qui saluaient le train.',access:'Bus depuis Takikawa.',q:'Shin-Totsukawa Station'},
{id:'esashi',n:'江差線 (木古内〜江差)',k:'えさしせん',fr:'Ligne Esashi',type:'line',pref:'北海道',lat:41.8690,lng:140.1300,closed:2014,opened:1913,
 d:'Ligne de montagne vers le port historique d’Esashi, fermée le 12 mai 2014.',remains:'Gares, tunnels, ponts du col d’{稲穂峠|いなほとうげ|Inaho}.',access:'Bus de Kikonai.',q:'Esashi line'},
{id:'iwaizumi',n:'岩泉線',k:'いわいずみせん',fr:'Ligne Iwaizumi',type:'line',pref:'岩手県',lat:39.8430,lng:141.7970,closed:2014,opened:1942,
 d:'Ligne de montagne célèbre pour sa gare isolée {押角|おしかど|Oshikado}. Coupée par un déraillement dû à un glissement en 2010, fermée en 2014.',remains:'Tunnel d’Oshikado (réutilisé en route), petites gares. Une association organise des parcours en draisine.',access:'Voiture.',q:'Iwaizumi line'},
{id:'shimokita',n:'大畑線',k:'おおはたせん',fr:'Ligne Ōhata',type:'line',pref:'青森県',lat:41.4000,lng:141.1650,closed:2001,opened:1939,
 d:'Ligne de la péninsule de Shimokita, exploitée par Shimokita Kōtsū jusqu’en 2001.',remains:'Gare d’Ōhata avec autorails préservés et entretenus par des bénévoles (roulages occasionnels).',access:'Bus.',q:'Ohata Station Shimokita'},
{id:'nanbu',n:'南部縦貫鉄道',k:'なんぶじゅうかんてつどう',fr:'Nanbu Jūkan Railway',type:'museum',pref:'青森県',lat:40.7350,lng:141.1530,closed:2002,opened:1962,
 d:'Petite ligne qui utilisait des {レールバス|レールバス|railbus} de 1962 (de vrais autobus sur rails). Service suspendu en 1997, fermée en 2002.',remains:'Les railbus sont préservés en état de marche à l’ancienne gare de {七戸|しちのへ|Shichinohe} et roulent lors de journées portes ouvertes.',access:'Près de la gare Shinkansen de Shichinohe-Towada.',q:'Nanbu Jukan Railway railbus'},
{id:'kuriden',n:'くりはら田園鉄道',k:'くりはらでんえんてつどう',fr:'Kurihara Den’en Railway',type:'museum',pref:'宮城県',lat:38.7700,lng:141.0690,closed:2007,opened:1921,
 d:'« Kuriden », ligne rurale fermée le 1er avril 2007.',remains:'« {くりでんミュージアム|くりでんミュージアム|Kuriden Museum} » à {若柳|わかやなぎ|Wakayanagi} : gare, dépôt et trains roulant sur un tronçon conservé.',access:'Voiture depuis Kurikoma-Kōgen.',q:'Kurihara Den-en Railway'},
{id:'shimbashi',n:'旧新橋停車場',k:'きゅうしんばしていしゃじょう',fr:'Ancienne gare de Shimbashi',type:'station',pref:'東京都',lat:35.6653,lng:139.7618,closed:1914,opened:1872,
 d:'Terminus de la toute première ligne du Japon (Shimbashi–Yokohama, 1872). Devenue gare de marchandises (Shiodome) en 1914 à l’ouverture de la gare de Tokyo.',remains:'Façade reconstruite à l’identique (2003) sur les fondations d’origine, avec une partie du quai et le {0哩標識|ゼロマイルひょうしき|repère du mile zéro}.',access:'Gare de Shimbashi, Shiodome.',q:'Old Shimbashi Station'},
{id:'manseibashi',n:'万世橋駅',k:'まんせいばしえき',fr:'Gare de Manseibashi',type:'station',pref:'東京都',lat:35.6982,lng:139.7704,closed:1943,opened:1912,
 d:'Ancien terminus de la ligne Chūō (1912) dont le bâtiment en briques était dessiné par {辰野金吾|たつのきんご|Kingo Tatsuno}, architecte de la gare de Tokyo. Fermée en 1943.',remains:'Le viaduc en briques est devenu le centre commercial « {mAAch ecute 神田万世橋|マーチエキュートかんだまんせいばし|mAAch ecute} » (2013) : on peut monter sur l’ancien quai, entre les voies de la ligne Chūō.',access:'5 min d’Akihabara ou Kanda.',q:'Manseibashi Station mAAch'},
{id:'hakubutsukan',n:'博物館動物園駅',k:'はくぶつかんどうぶつえんえき',fr:'Station Hakubutsukan-Dōbutsuen',type:'station',pref:'東京都',lat:35.7160,lng:139.7740,closed:1997,opened:1933,
 d:'Station souterraine du Keisei sous le parc d’Ueno, au pavillon d’entrée en style néo-classique. Service suspendu en 1997, fermée officiellement en 2004.',remains:'Pavillon classé ; visites ponctuelles de l’intérieur restauré (2018).',access:'Parc d’Ueno, près du Musée national.',q:'Hakubutsukan-dobutsuen station'},
{id:'harumi',n:'晴海橋梁',k:'はるみきょうりょう',fr:'Pont de Harumi',type:'bridge',pref:'東京都',lat:35.6560,lng:139.7830,closed:1989,opened:1957,
 d:'Pont de l’ancienne ligne de marchandises du port de Tokyo ({東京都港湾局専用線|とうきょうとこうわんきょくせんようせん|voies du port de Tokyo}), premier pont ferroviaire en treillis Lohse du Japon.',remains:'Pont rouillé au-dessus du canal, en cours de transformation en promenade.',access:'Harumi / Toyosu.',q:'Harumi railway bridge'},
{id:'fukuchiyama-old',n:'旧福知山線廃線敷',k:'きゅうふくちやませんはいせんじき',fr:'Ancien tracé de la ligne Fukuchiyama',type:'line',pref:'兵庫県',lat:34.8350,lng:135.3200,closed:1986,opened:1899,
 d:'Tronçon abandonné en 1986 lors de l’électrification et du déplacement de la ligne. Randonnée de ~4,7 km le long de la vallée du {武庫川|むこがわ|Muko}, officiellement ouverte au public depuis 2016.',
 remains:'Tunnels sans éclairage (lampe obligatoire), ponts métalliques, ballast, poteaux kilométriques.',access:'De la gare de {生瀬|なまぜ|Namaze} à {武田尾|たけだお|Takedao} (JR Takarazuka).',q:'Former Fukuchiyama line hiking'},
{id:'aigi',n:'愛岐トンネル群',k:'あいぎトンネルぐん',fr:'Tunnels d’Aigi',type:'tunnel',pref:'愛知県・岐阜県',lat:35.2840,lng:137.0880,closed:1966,opened:1900,
 d:'Quatorze tunnels en briques de l’ancienne ligne Chūō entre {定光寺|じょうこうじ|Jōkōji} et {古虎渓|ここけい|Kokokei}, abandonnés en 1966. Redécouverts en 2007 par une association.',remains:'Tunnels en briques ({登録有形文化財|とうろくゆうけいぶんかざい|biens culturels enregistrés}).',access:'Ouverture au public seulement quelques jours au printemps et à l’automne.',q:'Aigi tunnels'},
{id:'kurayoshi',n:'倉吉線 (山守 竹林)',k:'くらよしせん',fr:'Ligne Kurayoshi (bambouseraie)',type:'line',pref:'鳥取県',lat:35.3920,lng:133.8320,closed:1985,opened:1912,
 d:'Ligne fermée le 1er avril 1985. Près de l’ancienne gare de {山守|やまもり|Yamamori}, les rails restés en place traversent une forêt de bambous : image devenue virale.',remains:'Rails dans le bambou, tunnel de {旧山守トンネル|きゅうやまもりトンネル|Yamamori}, gare conservée et locomotive à vapeur à Kurayoshi.',access:'Voiture depuis Kurayoshi.',q:'Kurayoshi line bamboo'},
{id:'tanigumi',n:'名鉄谷汲線 (谷汲駅)',k:'めいてつたにぐみせん',fr:'Gare de Tanigumi (Meitetsu)',type:'station',pref:'岐阜県',lat:35.5420,lng:136.6170,closed:2001,opened:1926,
 d:'Ligne de tramway vers le temple {谷汲山華厳寺|たにぐみさんけごんじ|Tanigumi-san Kegon-ji}, fermée le 1er octobre 2001.',remains:'Gare et deux anciens tramways rouges (モ750, モ514) exposés.',access:'Bus depuis Ōgaki.',q:'Tanigumi Station Meitetsu'},
{id:'shimotsui',n:'下津井電鉄',k:'しもついでんてつ',fr:'Shimotsui Dentetsu',type:'line',pref:'岡山県',lat:34.4440,lng:133.8030,closed:1991,opened:1913,
 d:'Petite ligne à voie de 762 mm vers le port de Shimotsui, fermée en 1991 (dernier vestige : le Grand pont de Seto passe juste au-dessus).',remains:'Voie verte « {風の道|かぜのみち|chemin du vent} », gare de Shimotsui avec trains préservés.',access:'Bus depuis Kojima.',q:'Shimotsui Electric Railway'},
{id:'shibetsu',n:'標津線 (奥行臼駅)',k:'しべつせん (おくゆきうすえき)',fr:'Ligne Shibetsu (gare d’Okuyukiusu)',type:'station',pref:'北海道',lat:43.3880,lng:145.1600,closed:1989,opened:1933,
 d:'Ligne de l’est de Hokkaidō fermée le 30 avril 1989. La gare d’Okuyukiusu est conservée avec son autorail.',remains:'Gare en bois, quai, voies, キハ22.',access:'Voiture (Bekkai).',q:'Okuyukiusu Station'},
{id:'temiya',n:'旧手宮線',k:'きゅうてみやせん',fr:'Ancienne ligne Temiya (Otaru)',type:'line',pref:'北海道',lat:43.1990,lng:140.9980,closed:1985,opened:1880,
 d:'Tronçon de la toute première ligne de Hokkaidō (1880), qui acheminait le charbon au port d’Otaru. Fermée en 1985.',remains:'Rails conservés en pleine ville transformés en promenade ; le {小樽市総合博物館|おたるしそうごうはくぶつかん|musée d’Otaru} occupe l’ancien dépôt de Temiya (locomotive « {しづか号|しづかごう|Shizuka} »).',access:'5 min de la gare d’Otaru.',q:'Temiya line Otaru'},
{id:'horonai',n:'幌内線 (三笠鉄道村)',k:'ほろないせん (みかさてつどうむら)',fr:'Ligne Horonai (Mikasa)',type:'museum',pref:'北海道',lat:43.2560,lng:141.9100,closed:1987,opened:1882,
 d:'Ligne charbonnière fermée en 1987. Le musée « {三笠鉄道村|みかさてつどうむら|village ferroviaire de Mikasa} » fait circuler une locomotive à vapeur sur l’ancienne voie.',remains:'Musée, locomotives, quais.',access:'Voiture depuis Iwamizawa.',q:'Mikasa Railway Village'},
{id:'yanase',n:'魚梁瀬森林鉄道',k:'やなせしんりんてつどう',fr:'Chemin de fer forestier de Yanase',type:'line',pref:'高知県',lat:33.5540,lng:134.0400,closed:1963,opened:1911,
 d:'Réseau de {森林鉄道|しんりんてつどう|chemin de fer forestier} à voie étroite qui descendait les cèdres de Yanase. Ses ponts et tunnels sont les premiers ouvrages de chemin de fer forestier classés {重要文化財|じゅうようぶんかざい|biens culturels importants} (2009).',remains:'Ponts en pierre et béton, tunnels ; un petit train roule au parc de Yanase.',access:'Voiture, région d’Umaji/Yasuda.',q:'Yanase forest railway'},
{id:'kusakaru',n:'草軽電気鉄道 (北軽井沢駅)',k:'くさかるでんきてつどう',fr:'Kusakaru Electric Railway',type:'station',pref:'群馬県',lat:36.4930,lng:138.5730,closed:1962,opened:1915,
 d:'Ligne à voie étroite Karuizawa–Kusatsu, célèbre pour ses petites locomotives électriques « {カブトムシ|カブトムシ|scarabée} ». Fermée en 1962.',remains:'Gare de Kita-Karuizawa (bâtiment classé) et réplique de locomotive.',access:'Bus depuis Karuizawa.',q:'Kusakaru Electric Railway Kitakaruizawa'},
{id:'hitahikosan',n:'日田彦山線 (BRT転換)',k:'ひたひこさんせん',fr:'Ligne Hita-Hikosan (conversion en BRT)',type:'line',pref:'福岡県・大分県',lat:33.3410,lng:130.8600,closed:2023,opened:1937,
 d:'Tronçon Soeda–Yoake détruit par les pluies de 2017, transformé en {BRT|ビーアールティー|bus à haut niveau de service} « {ひこぼしライン|ひこぼしライン|Hikoboshi Line} » sur l’ancienne plateforme (2023). Même sort pour les lignes {気仙沼線|けせんぬません|Kesennuma} et {大船渡線|おおふなとせん|Ōfunato} après 2011.',
 remains:'Ancienne voie devenue route réservée aux bus, gares, ponts.',access:'Le BRT circule sur l’ancien tracé.',q:'Hikoboshi Line BRT'},
];

T.data.iko = `<p>Le 廃線マニア est un archéologue : il lit le paysage pour retrouver une ligne disparue. Les {遺構|いこう|vestiges} typiques :</p>
<ul>
<li>{築堤|ちくてい|remblai} et {切通し|きりどおし|tranchée} : bandes de terrain trop droites et à pente douce régulière.</li>
<li>{隧道|ずいどう|tunnel (terme ancien)} : portails en briques ou en pierre, parfois datés sur une plaque ({扁額|へんがく|plaque de fronton}).</li>
<li>{橋梁|きょうりょう|pont} et {橋台|きょうだい|culée}, {橋脚|きょうきゃく|pile} : souvent seuls restes au-dessus des rivières.</li>
<li>{駅舎|えきしゃ|bâtiment voyageurs}, {ホーム跡|ホームあと|vestiges de quai}, {駅名標|えきめいひょう|panneau de gare}.</li>
<li>{転車台|てんしゃだい|plaque tournante} et {給水塔|きゅうすいとう|château d’eau} pour les locomotives à vapeur.</li>
<li>{キロポスト|キロポスト|bornes kilométriques}, {境界標|きょうかいひょう|bornes de propriété} marquées « 工 » (ministère) ou « 国鉄 ».</li>
<li>Parcellaire : une rue courbe sans raison, une piste cyclable, une rangée de maisons en arc de cercle = ancienne voie !</li></ul>
<h3>Méthodes</h3>
<ul><li>Comparer cartes actuelles et anciennes : le {地理院地図|ちりいんちず|cartes du GSI} propose les {空中写真|くうちゅうしゃしん|photos aériennes} des années 1940-1970 (« 年代別の写真 »).</li>
<li>Le site « {今昔マップ|こんじゃくマップ|Konjaku Map} » superpose les cartes topographiques anciennes.</li>
<li>Livres de référence : la série « {鉄道廃線跡を歩く|てつどうはいせんあとをあるく|Marcher sur les anciennes voies} » (JTB).</li></ul>
<h3>Sécurité et règles</h3>
<ul><li>Beaucoup de vestiges sont sur des {私有地|しゆうち|terrains privés} : demander, ne pas entrer.</li>
<li>Tunnels et ponts abandonnés peuvent s’effondrer ; ne jamais y entrer sans autorisation.</li>
<li>En montagne de Hokkaidō et du Tōhoku : {熊|くま|ours} — clochette, spray, ne pas y aller seul.</li>
<li>Ne rien emporter ({鉄道部品|てつどうぶひん|pièces de chemin de fer}) : les objets appartiennent à quelqu’un.</li></ul>`;
