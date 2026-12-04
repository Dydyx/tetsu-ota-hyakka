/* 撮り鉄 — spots photo (撮影地). face = direction dans laquelle regarde l’objectif (azimut, 0 = nord, 90 = est). Valeurs approximatives. */
T.data.spots = [
{id:'fujikawa',n:'富士川橋梁',k:'ふじかわきょうりょう',fr:'Pont du fleuve Fuji',line:'tokaido-sk',lat:35.1335,lng:138.6345,face:25,trains:['n700s','n700a','dryellow'],
 best:'Matin, de novembre à février (air sec, Fuji enneigé).',lens:'24-70 mm, voire 16-35 mm pour inclure tout le Fuji',
 d:'LA carte postale du Shinkansen : une rame de 400 m traverse le pont, le mont Fuji en arrière-plan. Se placer sur la rive droite (ouest) en contrebas de la digue, côté sud du pont.',access:'15 min à pied de la gare de {新富士|しんふじ|Shin-Fuji} (JR).',q:'Fujikawa bridge Shinkansen Mount Fuji'},
{id:'satta',n:'薩埵峠',k:'さったとうげ',fr:'Col de Satta',line:'tokaido-main',lat:35.1135,lng:138.5470,face:45,trains:['ef210','e257','313'],
 best:'Matin d’hiver ; magnifique aussi au coucher du soleil (contre-jour).',lens:'70-200 mm',
 d:'Vue célèbre (déjà peinte par {歌川広重|うたがわひろしげ|Hiroshige}) : la ligne Tōkaidō, la route nationale et l’autoroute serrées entre la mer et la colline, le Fuji au fond.',access:'40 min à pied de {由比|ゆい|Yui} ou {興津|おきつ|Okitsu}.',q:'Satta Pass Tokaido line Fuji'},
{id:'nebukawa',n:'白糸川橋梁 (根府川)',k:'しらいとがわきょうりょう',fr:'Pont de Nebukawa',line:'tokaido-main',lat:35.1985,lng:139.1385,face:300,trains:['e257','e261','e233','ef210'],
 best:'Après-midi, toute l’année ; mer bleue en hiver.',lens:'24-105 mm',
 d:'Pont métallique rouge au-dessus d’un vallon, avec la baie de Sagami en fond.',access:'10 min à pied de la gare de {根府川|ねぶかわ|Nebukawa} (petite gare avec vue sur la mer).',q:'Nebukawa Shiraitogawa bridge'},
{id:'nippori',n:'下御隠殿橋',k:'しもごいんでんばし',fr:'Pont Shimo-Goinden (Nippori)',line:'yamanote',lat:35.7300,lng:139.7716,face:150,trains:['e235','e233','e5','e7','skyliner'],
 best:'Toute la journée ; vers le sud l’après-midi = contre-jour.',lens:'70-300 mm',
 d:'Passerelle surnommée « {トレインミュージアム|トレインミュージアム|musée des trains} » : Yamanote, Keihin-Tōhoku, Jōban, Utsunomiya, Takasaki, Shinkansen du Tōhoku/Jōetsu/Hokuriku et Keisei Skyliner passent dessous. Grilles anti-chute : petit objectif passe entre les barreaux.',access:'Gare de {日暮里|にっぽり|Nippori}, sortie nord.',q:'Nippori Shimogoinden bridge trains'},
{id:'yatsuyama',n:'八ツ山橋',k:'やつやまばし',fr:'Pont Yatsuyama (Shinagawa)',line:'keikyu',lat:35.6215,lng:139.7413,face:180,trains:['keikyu2100','e235','n700s'],
 best:'Matin.',lens:'24-200 mm',
 d:'Le Keikyū passe sur un pont au-dessus des voies JR, juste après un passage à niveau en pleine ville : Shinkansen, Tōkaidō et Keikyū rouge dans le même cadre.',access:'5 min de {北品川|きたしながわ|Kita-Shinagawa} (Keikyū).',q:'Yatsuyama bridge Keikyu'},
{id:'tadami1',n:'第一只見川橋梁ビューポイント',k:'だいいちただみがわきょうりょうビューポイント',fr:'Pont n°1 sur la Tadami (belvédère)',line:'tadami',lat:37.4555,lng:139.6600,face:170,trains:['kiha110'],
 best:'Début novembre (érables) ou matins brumeux de mai-juin et septembre ; aussi sous la neige.',lens:'24-70 mm',
 d:'Le pont en arc métallique au-dessus de la rivière Tadami, pris depuis un belvédère aménagé sur la colline. Un des spots ruraux les plus célèbres du Japon, rendu populaire par un photographe local.',access:'Belvédère près du {道の駅尾瀬街道みしま宿|みちのえきおぜかいどうみしまじゅく|relais routier de Mishima}, 20 min de marche de {会津西方|あいづにしかた|Aizu-Nishikata}. Seulement ~3 trains par jour : vérifier les horaires !',q:'Tadami line first bridge'},
{id:'okuoi',n:'奥大井湖上駅',k:'おくおおいこじょうえき',fr:'Gare d’Okuōikojō',line:'ikawa',lat:35.0840,lng:138.1490,face:160,trains:['ed90'],
 best:'Fin de matinée, octobre-novembre (feuillages) ou mai (vert tendre).',lens:'24-105 mm',
 d:'Gare posée sur une presqu’île de lac couleur émeraude, reliée par des ponts rouges : vue depuis le belvédère du {レインボーブリッジ|レインボーブリッジ|pont Rainbow} local.',access:'Ligne Ikawa ; belvédère accessible à pied depuis {接岨峡温泉|せっそきょうおんせん|Sessokyō-Onsen} (30 min).',q:'Okuoikojo station'},
{id:'shiogo',n:'塩郷の吊り橋',k:'しおごうのつりばし',fr:'Passerelle suspendue de Shiogō',line:'oigawa',lat:34.9478,lng:138.1295,face:270,trains:['c11'],
 best:'Passage de la SL vers midi ; printemps (cerisiers) et automne.',lens:'16-35 mm',
 d:'Plus longue passerelle suspendue du bassin de l’Ōi : on photographie la SL depuis le pont qui oscille au-dessus de la voie et de la rivière.',access:'Gare de {塩郷|しおごう|Shiogō}.',q:'Oigawa Shiogo suspension bridge steam'},
{id:'ichinoto',n:'一ノ戸川橋梁',k:'いちのとがわきょうりょう',fr:'Pont de l’Ichinoto (Yamato)',line:'banetsu-west',lat:37.6365,lng:139.7900,face:330,trains:['c57'],
 best:'Passage de la SL Banetsu Monogatari, printemps et automne.',lens:'24-105 mm',
 d:'Long pont métallique de 1910 : la C57 180 et sa fumée au-dessus de la vallée.',access:'Gare de {山都|やまと|Yamato}.',q:'Ichinotogawa bridge Yamato C57'},
{id:'obasute',n:'姨捨駅',k:'おばすてえき',fr:'Gare d’Obasute',line:'shinonoi',lat:36.5072,lng:138.1197,face:60,trains:['383','e353'],
 best:'Crépuscule et nuit (« vue nocturne »), rizières en terrasse au printemps (eau) et en automne.',lens:'16-35 mm + trépied',
 d:'Gare en rebroussement surplombant la plaine de Zenkōji : l’une des {日本三大車窓|にほんさんだいしゃそう|trois plus belles vues ferroviaires}. Rizières en terrasses {田毎の月|たごとのつき|lune dans chaque rizière}.',access:'Ligne Shinonoi, omnibus.',q:'Obasute station view'},
{id:'amarube',n:'餘部橋梁 (空の駅)',k:'あまるべきょうりょう',fr:'Viaduc d’Amarube',line:'sanin-main',lat:35.6329,lng:134.5940,face:0,trains:['kiha40'],
 best:'Fin d’après-midi ; neige en janvier-février.',lens:'16-35 mm depuis le bas, 70-200 mm depuis la colline',
 d:'Le viaduc original en treillis (1912), remplacé en 2010 par un pont en béton. Une partie de l’ancien pont est conservée comme belvédère « {空の駅|そらのえき|gare du ciel} », 41 m au-dessus du village.',access:'Gare d’{餘部|あまるべ|Amarube}, ascenseur depuis le village.',q:'Amarube bridge'},
{id:'sogo',n:'惣郷川橋梁',k:'そうごうがわきょうりょう',fr:'Pont du Sōgō',line:'sanin-main',lat:34.6040,lng:131.6640,face:20,trains:['kiha40'],
 best:'Après-midi et coucher du soleil, mer agitée en hiver.',lens:'24-70 mm',
 d:'Pont en béton à arches (1932) qui longe le rivage, enjambant l’estuaire : l’autorail semble marcher sur la mer.',access:'Entre {宇田郷|うたごう|Utagō} et {須佐|すさ|Susa}, peu de trains.',q:'Sogogawa bridge San-in'},
{id:'shimonada',n:'下灘駅',k:'しもなだえき',fr:'Gare de Shimonada',line:'yosan',lat:33.7037,lng:132.5638,face:270,trains:['iyonada','kiha40'],
 best:'Coucher du soleil (contre-jour, silhouettes).',lens:'24-70 mm',
 d:'Quai unique face à la mer d’Iyo : gare d’affiche de la JR Seishun 18 Kippu à plusieurs reprises.',access:'Omnibus de Matsuyama (~1 h).',q:'Shimonada station'},
{id:'nishioyama',n:'西大山駅',k:'にしおおやまえき',fr:'Gare de Nishi-Ōyama',line:'ibusuki',lat:31.1910,lng:130.5700,face:250,trains:['ibusuki'],
 best:'Matin (lumière de face sur le Kaimondake) ; colza en janvier-février.',lens:'24-70 mm',
 d:'Gare JR la plus au sud, avec panneau et boîte aux lettres jaune, face au Kaimondake.',access:'Ligne Ibusuki-Makurazaki.',q:'Nishi-Oyama station Kaimondake'},
{id:'onuma',n:'大沼 (駒ヶ岳)',k:'おおぬま (こまがたけ)',fr:'Lac Ōnuma et Komagatake',line:'hakodate-main',lat:41.9900,lng:140.6750,face:0,trains:['kiha261','df200'],
 best:'Matin d’automne ou de février (lac gelé).',lens:'70-200 mm',
 d:'Le volcan au sommet tronqué se reflète dans le lac : trains de fret et Hokuto dans la plaine.',access:'Gare de {大沼公園|おおぬまこうえん|Ōnumakōen}.',q:'Onuma Komagatake train'},
{id:'bakkai',n:'抜海〜南稚内 (利尻富士)',k:'ばっかい〜みなみわっかない (りしりふじ)',fr:'Côte de Bakkai et Rishiri-Fuji',line:'soya',lat:45.3460,lng:141.6600,face:270,trains:['kiha261','h100'],
 best:'Fin de journée en été (juin-septembre), ciel dégagé.',lens:'70-300 mm',
 d:'Le train longe les dunes de {サロベツ|サロベツ|Sarobetsu} avec le cône du Rishiri-Fuji sur l’horizon marin.',access:'Voiture conseillée ; gare de {抜海|ばっかい|Bakkai}.',q:'Soya line Rishiri Fuji train'},
{id:'kitahama',n:'北浜駅',k:'きたはまえき',fr:'Gare de Kitahama',line:'senmo',lat:43.9113,lng:144.4270,face:350,trains:['h100'],
 best:'Février (banquise), matin.',lens:'24-70 mm',
 d:'La gare « la plus proche de la mer » : tour d’observation sur la banquise, mur du café couvert de billets de visiteurs.',access:'Ligne Senmō depuis Abashiri.',q:'Kitahama station drift ice'},
{id:'hosooka',n:'細岡展望台',k:'ほそおかてんぼうだい',fr:'Belvédère de Hosooka (marais de Kushiro)',line:'senmo',lat:43.1055,lng:144.4410,face:300,trains:['h100'],
 best:'Coucher du soleil, été et automne ; train touristique Norokko.',lens:'70-300 mm',
 d:'Vue sur le plus grand marais du Japon, la rivière Kushiro sinueuse et le train au loin.',access:'Gare de {釧路湿原|くしろしつげん|Kushiro-Shitsugen}, 10 min à pied.',q:'Kushiro marsh Norokko train'},
{id:'todoroki',n:'驫木駅',k:'とどろきえき',fr:'Gare de Todoroki',line:'gono',lat:40.7000,lng:139.9620,face:270,trains:['hbe300','gve400'],
 best:'Coucher du soleil (juillet-août : soleil sur la mer).',lens:'24-105 mm',
 d:'Petite gare en bois au ras de la mer du Japon : silhouette de la Resort Shirakami au couchant.',access:'Peu de trains, prévoir l’horaire.',q:'Todoroki station Gono line'},
{id:'horinai',n:'大沢橋梁 (堀内)',k:'おおさわきょうりょう (ほりない)',fr:'Pont d’Ōsawa (Horinai)',line:'sanriku',lat:40.0300,lng:141.9050,face:90,trains:[],
 best:'Matin (soleil sur la mer).',lens:'24-70 mm',
 d:'Pont au-dessus d’une crique, rendu célèbre par le drama « Amachan » ; les trains y ralentissent pour la vue.',access:'Gare de {堀内|ほりない|Horinai}.',q:'Horinai Sanriku railway bridge'},
{id:'akita-omagari',n:'刈和野〜峰吉川 (秋田新幹線)',k:'かりわの〜みねよしかわ',fr:'Rizières de l’Akita Shinkansen',line:'akita-sk',lat:39.5310,lng:140.3360,face:200,trains:['e6'],
 best:'Juin-juillet (rizières vertes) ou septembre (dorées), après-midi.',lens:'70-200 mm',
 d:'La Komachi rouge sur voie unique au milieu des rizières : un contraste de couleurs parfait. Les trains locaux à voie normale (701系) y circulent aussi.',access:'Gares de la ligne Ōu, voiture conseillée.',q:'Akita Shinkansen E6 rice field'},
{id:'karuizawa',n:'碓氷峠〜浅間山 (北陸新幹線)',k:'あさまやま',fr:'Mont Asama et Hokuriku Shinkansen',line:'hokuriku-sk',lat:36.3560,lng:138.5600,face:20,trains:['e7'],
 best:'Hiver, matin, volcan enneigé.',lens:'70-300 mm',
 d:'L’E7 sur viaduc, le volcan Asama fumant derrière, entre Karuizawa et Sakudaira.',access:'Voiture ou vélo depuis {軽井沢|かるいざわ|Karuizawa}.',q:'E7 Shinkansen Asama'},
{id:'kamakurakoko',n:'鎌倉高校前1号踏切',k:'かまくらこうこうまえ',fr:'Passage à niveau de Kamakurakōkōmae',line:'enoden',lat:35.3065,lng:139.5005,face:120,trains:['enoden'],
 best:'Tôt le matin pour éviter la foule.',lens:'24-70 mm',
 d:'Passage à niveau face à la mer, devenu mondialement célèbre grâce à l’anime « Slam Dunk ». Zone saturée de touristes : rester sur le trottoir, ne pas bloquer la route ni s’arrêter sur les voies — la ville a renforcé la surveillance.',access:'Gare de {鎌倉高校前|かまくらこうこうまえ|Kamakurakōkōmae}.',q:'Kamakurakokomae crossing Enoden'},
{id:'kaisei',n:'開成〜新松田 (あしがら花紀行)',k:'かいせい〜しんまつだ',fr:'Champs de fleurs d’Ashigara',line:'odakyu',lat:35.3290,lng:139.1220,face:270,trains:['gse','mse'],
 best:'Février-mars : cerisiers précoces et colza ; matin.',lens:'70-200 mm',
 d:'Romancecar rouge et blanche au milieu des fleurs roses et jaunes.',access:'Gare de {開成|かいせい|Kaisei}.',q:'Odakyu Romancecar Kaisei rape blossom'},
{id:'nagatoro',n:'荒川橋梁 (長瀞)',k:'あらかわきょうりょう (ながとろ)',fr:'Pont de l’Arakawa (Nagatoro)',line:'chichibu',lat:36.0960,lng:139.1150,face:300,trains:['c58'],
 best:'Avril (cerisiers) et novembre ; passage de la SL Paleo.',lens:'24-105 mm',
 d:'Pont en treillis au-dessus des gorges ; la SL Paleo Express y passe à allure modérée.',access:'Gare d’{上長瀞|かみながとろ|Kami-Nagatoro} ou 親鼻.',q:'Chichibu Railway Arakawa bridge SL Paleo'},
{id:'joetsu-doai',n:'湯檜曽〜土合 (上越線)',k:'ゆびそ〜どあい',fr:'Boucle de Yubiso',line:'joetsu-line',lat:36.8060,lng:138.9770,face:330,trains:['d51','c61'],
 best:'Feuillages (fin octobre), SL Gunma Minakami.',lens:'70-200 mm',
 d:'Montagnes de Tanigawa, boucle hélicoïdale et pont de Yubiso.',access:'Gare de {湯檜曽|ゆびそ|Yubiso}.',q:'Yubiso Joetsu line'},
{id:'hayakawa',n:'出山の鉄橋',k:'でやまのてっきょう',fr:'Pont de Deyama (Hakone)',line:'hakone-tozan',lat:35.2350,lng:139.0860,face:250,trains:['allegra'],
 best:'Juin-juillet (hortensias), automne.',lens:'70-200 mm',
 d:'Pont métallique de 1888 réutilisé (ancien pont du Tōkaidō !) au-dessus du Hayakawa, vu depuis la route ou depuis le train.',access:'Belvédère près de la gare d’{大平台|おおひらだい|Ōhiradai} / route nationale 1.',q:'Hakone Tozan Deyama bridge'},
{id:'kosei-biwa',n:'近江舞子 (湖西線)',k:'おうみまいこ',fr:'Rive du lac Biwa (Kosei)',line:'kosei',lat:35.2400,lng:135.9680,face:90,trains:['683','225'],
 best:'Après-midi (soleil derrière soi), été.',lens:'24-200 mm',
 d:'Le viaduc rectiligne de la Kosei et le lac Biwa : Thunderbird à 130 km/h.',access:'Gare d’{近江舞子|おうみまいこ|Ōmi-Maiko}, plage.',q:'Kosei line Thunderbird Biwa'},
{id:'senoha',n:'瀬野八',k:'せのはち',fr:'Rampe de Seno–Hachihonmatsu',line:'sanyo-main',lat:34.4200,lng:132.6420,face:0,trains:['ef210'],
 best:'Toute la journée, trains de fret fréquents.',lens:'70-300 mm',
 d:'Rampe de 22,6 ‰ où les trains de marchandises lourds sont aidés par des {後補機|あとほき|machines de pousse} EF210-300.',access:'Gare de {瀬野|せの|Seno}.',q:'Senohachi EF210'},
{id:'kawazu',n:'河津桜 (伊豆急)',k:'かわづざくら',fr:'Cerisiers de Kawazu',line:'ito-izukyu',lat:34.7550,lng:138.9960,face:200,trains:['e261','izukyu2100'],
 best:'Mi-février à début mars.',lens:'70-200 mm',
 d:'Les premiers cerisiers roses du Japon, le long de la rivière Kawazu, avec le viaduc de l’Izukyū.',access:'Gare de {河津|かわづ|Kawazu}.',q:'Kawazu sakura Izukyu train'},
];

T.data.photoTech = [
 {t:'Les types de photos', b:`<ul>
<li>{編成写真|へんせいしゃしん|photo de rame} : la rame entière, de trois-quarts avant, nette, sans obstacle. Le « standard » des fans, exigeant sur la lumière et le cadrage.</li>
<li>{走行写真|そうこうしゃしん|photo en mouvement} : le train dans son environnement (paysage, saison, météo).</li>
<li>{流し撮り|ながしどり|filé} : on suit le train à vitesse lente (1/30 à 1/125 s) pour garder le train net et le fond flou.</li>
<li>{俯瞰|ふかん|vue plongeante} : depuis une colline, un pont, un immeuble — idéal pour les longs trains et les paysages.</li>
<li>{駅撮り|えきどり|photo en gare} : depuis le quai, accessible à tous ; respecter les lignes jaunes.</li>
<li>{夜間撮影|やかんさつえい|photo de nuit} et {バルブ撮影|バルブさつえい|pose longue} : traînées lumineuses, gares illuminées.</li>
<li>{車内撮影|しゃないさつえい|photo à bord} et {前面展望|ぜんめんてんぼう|vue frontale} (voir 乗り鉄).</li></ul>`},
 {t:'La lumière : 順光 et 逆光', b:`<p>Le vocabulaire de base : {順光|じゅんこう|lumière de face, soleil dans le dos}, {逆光|ぎゃっこう|contre-jour}, {サイド光|サイドこう|lumière latérale}. Pour un {編成写真|へんせいしゃしん|photo de rame}, on cherche le 順光 sur la face avant du train ({前面|ぜんめん|face avant}) : il faut donc connaître l’orientation de la voie et l’heure. Le {光線|こうせん|rayonnement} change avec la saison : le soleil d’hiver est bas et au sud, celui d’été haut et plus au nord le matin et le soir.</p>
<p>Utilisez l’onglet <b>Calculateur de lumière</b> : il calcule la position du soleil pour chaque spot à la date choisie.</p>`},
 {t:'Réglages de départ', b:`<ul><li>Train rapide de face : 1/1000 s minimum (1/2000 s pour un Shinkansen), mode rafale, mise au point {置きピン|おきピン|pré-réglée} sur un point où passera le nez.</li>
<li>Train de côté à 100 km/h : 1/1600 s ou filé à 1/60 s.</li>
<li>Ouvrir à f/5.6–f/8 pour que toute la rame soit nette.</li>
<li>Format RAW pour récupérer les hautes lumières des carrosseries blanches.</li>
<li>Vérifier la {ダイヤ|ダイヤ|grille horaire} : un spot sans train ne sert à rien !</li></ul>`},
 {t:'Les saisons du photographe', b:`<ul><li>Hiver : neige du Tōhoku/Hokkaidō, Fuji le plus visible (air sec), banquise d’Okhotsk.</li>
<li>Printemps : {桜|さくら|cerisiers} (fin mars Tokyo → mai Hokkaidō), {菜の花|なのはな|colza}.</li>
<li>Début d’été : rizières en eau ({水鏡|みずかがみ|miroir d’eau}) pour les reflets, hortensias.</li>
<li>Été : vert intense, orages, feux d’artifice.</li>
<li>Automne : {紅葉|こうよう|feuillages rouges}, rizières dorées, {彼岸花|ひがんばな|lycoris rouge} fin septembre.</li></ul>`},
 {t:'Où trouver l’information', b:`<p>Les sites japonais d’{撮影地ガイド|さつえいちガイド|guides de spots} (鉄道コム, ブログ de photographes, magazines « 鉄道ファン », « レイル・マガジン ») indiquent l’orientation, l’objectif et les horaires. Les {運用情報|うんようじょうほう|informations d’affectation} (voir 運用鉄) permettent de savoir quel train passera. Les {臨時列車|りんじれっしゃ|trains spéciaux} et {甲種輸送|こうしゅゆそう|transferts de matériel neuf} sont annoncés par les fans sur les réseaux sociaux.</p>`},
];

T.data.manners = `<p>Le Japon a un vrai problème de {撮り鉄|とりてつ|photographes ferroviaires} irrespectueux : intrusions sur les voies, arbres coupés pour dégager la vue, insultes envers le personnel, foules lors des derniers trains ({葬式鉄|そうしきてつ|« fans des funérailles », qui accourent aux derniers jours d’un train}). Les compagnies arrêtent parfois des trains à cause de fans sur les voies. Être un bon 撮り鉄, c’est :</p>
<ol><li>Ne jamais entrer dans l’emprise ferroviaire ({線路内立ち入り|せんろないたちいり|intrusion sur les voies}) — c’est un délit.</li>
<li>Ne pas utiliser le flash vers la cabine de conduite.</li>
<li>Ne pas toucher à la végétation ni aux propriétés privées (rizières, champs : demander !).</li>
<li>Ne pas bloquer les quais, les passages, les routes ; ranger les trépieds aux heures de pointe.</li>
<li>Ne pas crier sur les autres voyageurs ni sur le personnel qui « gâche » la photo.</li>
<li>Repartir avec ses déchets ; se garer correctement.</li>
<li>Respecter le droit à l’image et ne pas publier les visages sans consentement.</li></ol>
<p class="note">Une maxime japonaise : « {撮らせていただく|とらせていただく|on nous fait l’honneur de nous laisser photographier} ». L’humilité est la première qualité.</p>`;
