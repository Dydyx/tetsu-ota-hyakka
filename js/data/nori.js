/* 乗り鉄 — paysages vus du train (車窓), billets, conseils */
T.data.views = [
{id:'fuji-sk',n:'富士山 (東海道新幹線)',k:'ふじさん',fr:'Le Fuji depuis le Shinkansen',line:'tokaido-sk',lat:35.140,lng:138.700,side:'Siège E (rangée de 2), dans les deux sens',seg:'三島 → 新富士 → 静岡',time:'Matin, décembre-février',season:'Hiver',
 d:'Le mont Fuji apparaît entre Mishima et Shin-Fuji, puis le pont du fleuve Fuji offre la vue la plus dégagée. En Nozomi, il ne reste visible qu’une ou deux minutes : préparez l’appareil dès Mishima.',
 photo:'Vitesse 1/2000 s, mise au point manuelle à l’infini, objectif collé à la vitre avec un pare-soleil en caoutchouc.',q:'Mount Fuji from Shinkansen window'},
{id:'hamanako',n:'浜名湖',k:'はまなこ',fr:'Lac Hamana',line:'tokaido-sk',lat:34.703,lng:137.600,side:'Les deux côtés (mer au sud = A, lac au nord = E)',seg:'浜松 → 豊橋',time:'Coucher du soleil',season:'Toute l’année',
 d:'Le Shinkansen traverse l’embouchure du lac Hamana sur une digue : eau des deux côtés pendant quelques secondes.',photo:'Contre-jour au couchant côté A.',q:'Lake Hamana Shinkansen'},
{id:'tateyama-hk',n:'立山連峰 (北陸新幹線)',k:'たてやまれんぽう',fr:'Monts Tateyama',line:'hokuriku-sk',lat:36.780,lng:137.500,side:'Côté sud (sièges A–C en direction de Kanazawa)',seg:'糸魚川 → 富山',time:'Matin dégagé',season:'Hiver-printemps (neige)',
 d:'Muraille enneigée des Alpes du Nord qui domine la plaine de Toyama.',photo:'Téléobjectif léger, entre deux tunnels.',q:'Tateyama mountains Hokuriku Shinkansen'},
{id:'gono-sea',n:'日本海 (五能線)',k:'にほんかい',fr:'Mer du Japon (ligne Gonō)',line:'gono',lat:40.700,lng:139.960,side:'Gauche vers Aomori / côté mer (sièges A dans la Resort Shirakami)',seg:'岩館 → 鰺ヶ沢',time:'Fin d’après-midi, coucher de soleil',season:'Été-automne',
 d:'Pendant près de 80 km, la voie suit la côte rocheuse. La Resort Shirakami ralentit aux points de vue ({千畳敷|せんじょうじき|Senjōjiki} : arrêt de 15 min).',photo:'Réserver les sièges « box » côté mer ; les fenêtres panoramiques permettent de photographier sans reflets en se plaçant près de la vitre.',q:'Gono line sea view'},
{id:'tadami-river',n:'只見川 (只見線)',k:'ただみがわ',fr:'Rivière Tadami',line:'tadami',lat:37.430,lng:139.640,side:'Gauche vers Koide (selon les ponts)',seg:'会津宮下 → 会津川口',time:'Matin brumeux',season:'Automne (début novembre), hiver',
 d:'Le train franchit plusieurs fois la rivière transformée en lacs de barrage ; brume ({川霧|かわぎり|brume de rivière}) presque quotidienne.',photo:'Photographier les reflets depuis le pont, fenêtre ouvrable sur certains trains : tenir l’appareil dedans.',q:'Tadami river train window'},
{id:'obasute-view',n:'善光寺平 (姨捨)',k:'ぜんこうじだいら',fr:'Plaine de Zenkōji vue d’Obasute',line:'shinonoi',lat:36.507,lng:138.120,side:'Droite vers Nagano',seg:'聖高原 → 姨捨 → 稲荷山',time:'Nuit (lumières de la ville) ou crépuscule',season:'Toute l’année',
 d:'L’un des trois grands paysages ferroviaires du Japon. Les omnibus s’arrêtent au rebroussement d’Obasute : on peut descendre sur le quai.',photo:'Trépied interdit à bord ; s’appuyer contre la vitre, éteindre la lumière de l’écran.',q:'Obasute night view'},
{id:'yatake',n:'矢岳越え (肥薩線)',k:'やたけごえ',fr:'Col de Yatake',line:'hisatsu',lat:32.130,lng:130.800,side:'Droite en direction de Yoshimatsu',seg:'人吉 → 矢岳 → 真幸',time:'Matin',season:'Toute l’année (ligne suspendue depuis 2020)',
 d:'Vue sur la chaîne de {霧島|きりしま|Kirishima} et la plaine d’{えびの|えびの|Ebino} : la troisième des trois grandes vues ferroviaires. Tronçon actuellement suspendu (inondations de 2020), reconstruction convenue.',photo:'—',q:'Yatake Hisatsu line view'},
{id:'ryuhyo',n:'流氷 (釧網本線)',k:'りゅうひょう',fr:'Banquise d’Okhotsk',line:'senmo',lat:43.911,lng:144.430,side:'Gauche vers Shiretoko-Shari',seg:'網走 → 北浜 → 知床斜里',time:'Matin',season:'Février - début mars',
 d:'La mer d’Okhotsk se couvre de glace flottante venue de l’Amour. Le train saisonnier « {流氷物語号|りゅうひょうものがたりごう|Ryūhyō Monogatari} » circule en février.',photo:'Surexposer de +1 IL pour garder la glace blanche.',q:'Drift ice Senmo line'},
{id:'rishiri',n:'利尻富士 (宗谷本線)',k:'りしりふじ',fr:'Fuji de Rishiri',line:'soya',lat:45.330,lng:141.650,side:'Gauche vers Wakkanai',seg:'抜海 → 南稚内',time:'Après-midi',season:'Été',
 d:'Le cône parfait de l’île de Rishiri émerge de la mer derrière les dunes.',photo:'Téléobjectif 100-200 mm.',q:'Rishiri Fuji from train'},
{id:'kushiro-marsh',n:'釧路湿原',k:'くしろしつげん',fr:'Marais de Kushiro',line:'senmo',lat:43.120,lng:144.470,side:'Les deux côtés',seg:'東釧路 → 塘路',time:'Fin d’après-midi',season:'Été (Norokko) et hiver (grues)',
 d:'Plus grande zone humide du Japon. Le Norokko (voitures ouvertes) ralentit aux points de vue ; en hiver, grues et cerfs.',photo:'—',q:'Kushiro marsh Norokko'},
{id:'shimonada-v',n:'伊予灘 (予讃線)',k:'いよなだ',fr:'Mer d’Iyo',line:'yosan',lat:33.700,lng:132.560,side:'Droite vers Uwajima',seg:'伊予上灘 → 下灘 → 喜多灘',time:'Coucher de soleil',season:'Toute l’année',
 d:'Côte bordée de mandariniers et quai de Shimonada en surplomb de la mer.',photo:'Silhouettes au couchant.',q:'Iyo-nada sea train'},
{id:'oboke',n:'大歩危・小歩危',k:'おおぼけ・こぼけ',fr:'Gorges d’Ōboke-Koboke',line:'dosan',lat:33.870,lng:133.760,side:'Droite vers Kōchi',seg:'阿波池田 → 大歩危',time:'Milieu de journée (fond de gorge éclairé)',season:'Automne',
 d:'Gorges taillées par le Yoshino, eaux turquoise et rochers en strates.',photo:'Vitesse rapide, beaucoup de poteaux.',q:'Oboke gorge train'},
{id:'amarube-v',n:'日本海と餘部 (山陰本線)',k:'あまるべ',fr:'Côte du San’in et Amarube',line:'sanin-main',lat:35.640,lng:134.600,side:'Droite vers Tottori',seg:'香住 → 餘部 → 浜坂',time:'Après-midi',season:'Hiver (mer déchaînée) ou été',
 d:'Le train passe sur le viaduc à 41 m au-dessus d’un village de pêcheurs ; la mer du Japon au bout de la vallée.',photo:'—',q:'Amarube bridge from train'},
{id:'kiso',n:'木曽路 (中央本線)',k:'きそじ',fr:'Vallée du Kiso',line:'chuo-main',lat:35.800,lng:137.650,side:'Gauche vers Nagoya en grande partie',seg:'奈良井 → 木曽福島 → 中津川',time:'Toute la journée',season:'Automne',
 d:'Vallée boisée de l’ancienne route du {中山道|なかせんどう|Nakasendō}, villages-étapes en bois.',photo:'—',q:'Kiso valley Chuo line'},
{id:'hakuba-alps',n:'北アルプス (大糸線)',k:'きたアルプス',fr:'Alpes du Nord (ligne Ōito)',line:'oito',lat:36.600,lng:137.860,side:'Gauche vers Hakuba',seg:'信濃大町 → 白馬',time:'Matin',season:'Avril-mai (neige + cerisiers)',
 d:'Sommets à 3 000 m, lacs de Kizaki, Nakatsuna et Aoki.',photo:'—',q:'Oito line Alps view'},
{id:'kurobe-v',n:'黒部峡谷',k:'くろべきょうこく',fr:'Gorges du Kurobe',line:'kurobe',lat:36.770,lng:137.620,side:'Droite vers Keyakidaira (voitures ouvertes)',seg:'宇奈月 → 欅平',time:'Matin',season:'Mai-novembre',
 d:'Le petit train serpente au bord du ravin sur 20 km, 41 tunnels et 21 ponts.',photo:'Voitures ouvertes : idéales, mais attention aux tunnels étroits.',q:'Kurobe gorge torokko'},
{id:'izu-sea',n:'相模湾と伊豆の島々',k:'さがみわん',fr:'Côte d’Izu',line:'ito-izukyu',lat:34.850,lng:139.120,side:'Gauche vers Shimoda',seg:'伊東 → 伊豆稲取 → 河津',time:'Matin (soleil sur la mer)',season:'Toute l’année',
 d:'Îles d’Ōshima, de Toshima et d’autres encore à l’horizon. Le Resort 21 a des sièges tournés vers la mer.',photo:'—',q:'Izukyu sea view'},
{id:'enoden-sea',n:'七里ヶ浜',k:'しちりがはま',fr:'Plage de Shichirigahama (Enoden)',line:'enoden',lat:35.306,lng:139.505,side:'Gauche vers Kamakura',seg:'腰越 → 稲村ヶ崎',time:'Coucher du soleil (Fuji au loin)',season:'Hiver',
 d:'Le train longe la plage ; par temps clair, le Fuji au-dessus d’Enoshima.',photo:'—',q:'Enoden sea Shichirigahama'},
{id:'orange-sea',n:'東シナ海 (肥薩おれんじ鉄道)',k:'ひがしシナかい',fr:'Mer de Chine orientale',line:'hisatsu-orange',lat:31.950,lng:130.200,side:'Droite vers Sendai',seg:'阿久根 → 薩摩高城',time:'Coucher du soleil',season:'Toute l’année',
 d:'Les trains ordinaires longent la côte au ras de l’eau. Le train-restaurant « {おれんじ食堂|おれんじしょくどう|Orange Shokudō} », qui faisait halte aux plus beaux couchers de soleil, est suspendu depuis juillet 2025.',photo:'—',q:'Hisatsu Orange Railway sunset'},
{id:'kaimon',n:'開聞岳 (指宿枕崎線)',k:'かいもんだけ',fr:'Le Kaimondake',line:'ibusuki',lat:31.190,lng:130.560,side:'Droite vers Makurazaki',seg:'指宿 → 西大山 → 開聞',time:'Matin',season:'Janvier-février (colza)',
 d:'Le « Fuji de Satsuma » posé au bord de la mer.',photo:'—',q:'Kaimondake train'},
{id:'seto-v',n:'瀬戸大橋',k:'せとおおはし',fr:'Grand pont de Seto',line:'seto-ohashi',lat:34.400,lng:133.810,side:'Les deux côtés (voiture 1 de la Marine Liner, à l’avant)',seg:'児島 → 宇多津',time:'Coucher de soleil',season:'Toute l’année',
 d:'Dix minutes au-dessus de la mer intérieure, entre les îles, sous l’autoroute.',photo:'Les poutres du pont défilent : 1/2000 s.',q:'Seto Ohashi bridge from train'},
{id:'ginza-ghost',n:'旧万世橋駅 (銀座線)',k:'きゅうまんせいばしえき',fr:'Station fantôme de Manseibashi',line:'ginza',lat:35.698,lng:139.770,side:'Gauche vers Asakusa',seg:'神田 → 末広町',time:'—',season:'—',
 d:'Un regard attentif dans le tunnel révèle les restes de quais d’une station temporaire fermée en 1931.',photo:'—',q:'Manseibashi station ghost'},
{id:'shinjiko-v',n:'宍道湖 (一畑電車)',k:'しんじこ',fr:'Le lac Shinji',line:'icb-kitamatsue',lat:35.470,lng:132.960,side:'Droite vers Matsue',seg:'一畑口 → 秋鹿町 → 松江しんじ湖温泉',time:'Coucher du soleil',season:'Toute l’année',
 d:'Après Ichibataguchi, la ligne Kita-Matsue longe la rive nord du lac Shinji, célèbre pour ses couchers de soleil ; les automotrices 7000系 et 8000系 ont de larges baies.',photo:'Objectif contre la vitre ; viser les passages où la voie touche la rive.',q:'Ichibata Railway Lake Shinji'},
{id:'nanao-bay',n:'七尾湾 (のと鉄道)',k:'ななおわん',fr:'La baie de Nanao',line:'not-nanao',lat:37.165,lng:136.890,side:'Droite vers Anamizu',seg:'西岸 → 能登鹿島 → 穴水',time:'Matin',season:'Début avril (cerisiers de Noto-Kashima)',
 d:'La ligne longe la baie de Nanao. Les cerisiers du quai de {能登鹿島|のとかしま|Noto-Kashima} surplombent la mer. Coupée par le séisme du 1er janvier 2024, la ligne a rouvert entièrement le 6 avril 2024.',photo:'Le train touristique « のと里山里海号 » marque des arrêts sur les plus beaux passages.',q:'Notokashima Station'},
{id:'hisui-sea',n:'日本海 (日本海ひすいライン)',k:'にほんかい',fr:'La mer du Japon (Hisui Line)',line:'etr-hisui',lat:37.155,lng:138.163,side:'Droite vers Itoigawa',seg:'直江津 → 谷浜 → 有間川 → 名立',time:'Fin d’après-midi',season:'Toute l’année ; hiver pour la mer agitée',
 d:'Entre Naoetsu et Itoigawa, l’ancienne ligne Hokuriku est coincée entre la mer du Japon et les montagnes ; près de Tanihama et Arimagawa, la voie touche presque la plage. Plus à l’ouest, au célèbre passage d’{親不知|おやしらず|Oyashirazu}, elle file surtout en tunnel.',photo:'Côté mer, prévoir un pare-soleil en caoutchouc contre les reflets.',q:'Nihonkai Hisui Line sea'},
{id:'mutsu-bay',n:'陸奥湾 (大湊線)',k:'むつわん',fr:'La baie de Mutsu',line:'jre-ominato',lat:40.970,lng:141.220,side:'Gauche vers Ōminato',seg:'有戸 → 吹越',time:'Après-midi',season:'Toute l’année',
 d:'Entre Arito et Fukkoshi, la ligne suit le rivage de la baie de {陸奥湾|むつわん|Mutsu} ; la voie passe tout près de l’eau.',photo:'Fenêtres côté gauche en montant vers Ōminato.',q:'Ominato Line'},
{id:'omura-bay',n:'大村湾 (西九州新幹線)',k:'おおむらわん',fr:'La baie d’Ōmura',line:'nishikyushu-sk',lat:32.920,lng:129.955,side:'Droite vers Nagasaki',seg:'嬉野温泉 → 新大村 → 諫早',time:'Fin d’après-midi',season:'Toute l’année',
 d:'Le Shinkansen de Kyūshū Ouest roule surtout en tunnel, mais autour de Shin-Ōmura il offre des vues sur la baie d’{大村湾|おおむらわん|Ōmura}.',photo:'Vues brèves entre deux tunnels : rester prêt.',q:'Omura Bay'},
];

T.data.kippu = [
 {t:'{青春18きっぷ|せいしゅんじゅうはちきっぷ|Seishun 18 Kippu}', b:`Billet saisonnier pour voyager à volonté sur les trains omnibus et rapides de toutes les JR (sans express ni Shinkansen), pour tous les âges malgré son nom. Depuis l’hiver 2024-25, il se vend en version 3 jours (10 000 ¥) ou 5 jours (12 050 ¥) <b>consécutifs</b>, pour une seule personne (l’ancien système de 5 tampons partageables a disparu). Périodes : printemps, été, hiver. Exemple 2026-27 : du 11 décembre 2026 au 11 janvier 2027. Option pour le Hokkaidō Shinkansen.`},
 {t:'{ジャパン・レール・パス|ジャパン・レール・パス|Japan Rail Pass}', b:`Pass national réservé aux visiteurs étrangers à statut « {短期滞在|たんきたいざい|séjour temporaire} ». Depuis octobre 2023 : 50 000 ¥ (7 jours), 80 000 ¥ (14 j), 100 000 ¥ (21 j) en ordinaire. Les Nozomi/Mizuho sont accessibles moyennant un billet supplémentaire. Souvent moins rentable qu’avant : comparer avec les pass régionaux.`},
 {t:'Pass régionaux', b:`JR East Pass (Tōhoku, Nagano-Niigata), JR West Kansai-Hiroshima, Hokuriku Arch Pass, JR Kyūshū Rail Pass, All Shikoku Rail Pass, Hokkaidō Rail Pass, etc. Très intéressants pour un voyage centré sur une région. Les Japonais ont aussi le « {北海道&東日本パス|ほっかいどうアンドひがしにほんパス|Hokkaidō & East Japan Pass} ».`},
 {t:'{大回り乗車|おおまわりじょうしゃ|grand détour}', b:`Règle tarifaire : dans les zones urbaines de Tokyo, Osaka, Fukuoka, Niigata, Sendai ({大都市近郊区間|だいとしきんこうくかん|zones de banlieue des grandes villes}), le prix se calcule selon le trajet le plus court, quel que soit le chemin réellement emprunté. On peut donc acheter un billet pour la gare voisine et faire une boucle de plusieurs centaines de km dans la journée, sans repasser deux fois par la même gare ni sortir. Un sport national des 乗り鉄 !`},
 {t:'{乗車券|じょうしゃけん|billet de transport} + {特急券|とっきゅうけん|supplément express}', b:`Au Japon, le prix d’un trajet = billet de base (selon la distance) + supplément pour la vitesse (express, Shinkansen) + éventuellement {グリーン券|グリーンけん|supplément 1re classe} ou {寝台券|しんだいけん|supplément couchette}. Un billet de base de plus de 100 km permet des {途中下車|とちゅうげしゃ|arrêts en route} sans surcoût (hors zones urbaines).`},
 {t:'{完乗|かんじょう|parcourir l’intégralité}', b:`Défi ultime : parcourir toutes les lignes JR (~19 000 km) ou tout le réseau japonais ({全線完乗|ぜんせんかんじょう|complétion totale}, ~27 000 km). Les fans tiennent un {乗りつぶし|のりつぶし|carnet de lignes parcourues} avec carte coloriée. Utilisez l’onglet <b>Carnet de lignes</b> de cette application.`},
 {t:'Les {秘境駅|ひきょうえき|gares isolées}', b:`Gares sans route d’accès, au milieu des montagnes : 小幌 (ligne Muroran, Hokkaidō), 小和田 et 田本 (ligne Iida), 坪尻 (Dosan), 尾盛 (Ikawa), etc. Un classement annuel établi par le spécialiste {牛山隆信|うしやまたかのぶ|Takanobu Ushiyama} les recense. S’y arrêter demande de calculer précisément le train suivant.`},
 {t:'{駅スタンプ|えきスタンプ|tampons de gare}', b:`Presque chaque gare possède un tampon encreur original. Les collectionner dans un carnet dédié est une activité typique du 乗り鉄 — et de nombreux circuits ({スタンプラリー|スタンプラリー|rallyes de tampons}) existent.`},
 {t:'{前面展望|ぜんめんてんぼう|vue frontale}', b:`S’installer derrière la cabine (« {かぶりつき|かぶりつき|collé à la vitre} ») pour voir la voie comme le conducteur. Les places panoramiques (Romancecar, Meitetsu Panorama Super, Laview, etc.) se réservent très tôt.`},
];

T.data.windowTips = `<ul>
<li>Choisir le bon côté : vérifier l’orientation (mer/montagne) et l’heure (soleil) — les fiches « paysages » de l’app l’indiquent.</li>
<li>Pour les sièges, utiliser le plan de voiture lors de la réservation ({座席表|ざせきひょう|plan des places}). Shinkansen Tōkaidō : A = côté mer/sud, E = côté Fuji/nord.</li>
<li>Coller l’objectif ou une {レンズフード|レンズフード|pare-soleil} souple contre la vitre pour supprimer les reflets ; porter des vêtements sombres.</li>
<li>Vitesse rapide (1/1000 s et plus), mise au point manuelle à l’infini, rafale.</li>
<li>Viser les grandes ouvertures : virages (on voit le train), ponts, sorties de tunnel.</li>
<li>Dans les trains à fenêtres ouvrables (lignes rurales, trains touristiques), ne jamais sortir la tête ni l’appareil.</li>
<li>Rester discret : pas de flash, ne pas gêner les voyageurs, pas de trépied.</li></ul>`;
