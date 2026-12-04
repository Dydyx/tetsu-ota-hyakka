/* 地下鉄 — Tokyo Metro, Toei, métros municipaux, Osaka Metro. Formats : voir z-jrh.js */
T.add({
  ops: {
    SAP: ['札幌市交通局', 'さっぽろしこうつうきょく', 'Métro de Sapporo'],
    SEN: ['仙台市交通局', 'せんだいしこうつうきょく', 'Métro de Sendai'],
    YOK: ['横浜市交通局', 'よこはましこうつうきょく', 'Métro de Yokohama'],
    NGY: ['名古屋市交通局', 'なごやしこうつうきょく', 'Métro de Nagoya'],
    KYT: ['京都市交通局', 'きょうとしこうつうきょく', 'Métro de Kyoto'],
    KOB: ['神戸市交通局', 'こうべしこうつうきょく', 'Métro de Kōbe'],
    FUK: ['福岡市交通局', 'ふくおかしこうつうきょく', 'Métro de Fukuoka'],
  },
  co: {
    MET: { kind: 'metro', est: '2004 (Eidan 1941, première ligne 1927)', km: 195.0, gauge: '1 435 mm (Ginza, Marunouchi) / 1 067 mm', elec: '600 V DC par 3e rail / 1 500 V DC par caténaire', hq: '東京都台東区', d: 'Successeur de l’office public Eidan, Tokyo Metro exploite 9 des 13 lignes de métro de Tokyo. Sa ligne Ginza (1927) fut le premier métro d’Asie. Tout son matériel est en aluminium ; la plupart de ses lignes sont prolongées par des services directs sur les réseaux JR et privés de banlieue.' },
    TOEI: { kind: 'metro', est: '1960 (ligne Asakusa)', km: 109.0, gauge: '1 435 mm (Asakusa, Ōedo) / 1 372 mm (Shinjuku) / 1 067 mm (Mita)', elec: '1 500 V DC', hq: '東京都新宿区', d: 'Métro du Bureau des transports de la ville de Tokyo (4 lignes), qui exploite aussi le tramway Arakawa, le Nippori-Toneri Liner et des bus. Chaque ligne a l’écartement des réseaux privés avec lesquels elle échange des trains : d’où trois écartements différents.' },
    OSM: { kind: 'metro', est: '2018 (métro municipal ouvert en 1933)', km: 133.1, gauge: '1 435 mm', elec: '750 V DC (3e rail) / 1 500 V DC (Sakaisuji)', hq: '大阪市', d: 'Ancien métro municipal d’Osaka, privatisé en 2018. Sa ligne Midōsuji (1933) fut le premier métro public du Japon. Deux lignes à moteur linéaire et le New Tram (AGT) de la baie. La ligne Chūō a été prolongée jusqu’à l’île de Yumeshima pour l’Expo 2025.' },
    SAP: { kind: 'metro', est: '1971', km: 48.0, gauge: 'pneus sur piste avec rail de guidage central', elec: '750 V DC', hq: '札幌市', d: 'Métro sur pneus unique en son genre, guidé par un rail central, ouvert pour les Jeux olympiques d’hiver de 1972. Les sections aériennes sont couvertes d’abris contre la neige.' },
    SEN: { kind: 'metro', est: '1987', km: 28.7, gauge: '1 067 mm (Namboku) / 1 435 mm (Tōzai)', elec: '1 500 V DC', hq: '仙台市', d: 'Deux lignes en croix : Namboku (1987) et Tōzai (2015), cette dernière à moteur linéaire.' },
    YOK: { kind: 'metro', est: '1972', km: 53.4, gauge: '1 435 mm', elec: '750 V DC 3e rail (Blue Line) / 1 500 V DC (Green Line)', hq: '横浜市', d: 'Blue Line (lignes 1 et 3) et Green Line (ligne 4, moteur linéaire). La ligne 2 n’a jamais été construite. Prolongement de la Blue Line vers Shin-Yurigaoka en projet.' },
    NGY: { kind: 'metro', est: '1957', km: 93.3, gauge: '1 435 mm (petit gabarit, 3e rail) / 1 067 mm (grand gabarit, caténaire)', elec: '600 V DC / 1 500 V DC', hq: '名古屋市', d: 'Six lignes dont la Meijō, seule ligne circulaire de métro du Japon, et la Kamiiida, la plus courte (800 m). Les lignes à grand gabarit échangent des trains avec Meitetsu.' },
    KYT: { kind: 'metro', est: '1981', km: 31.2, gauge: '1 435 mm', elec: '1 500 V DC', hq: '京都市', d: 'Deux lignes en croix sous la ville impériale : Karasuma (nord-sud, trains directs Kintetsu jusqu’à Nara) et Tōzai (est-ouest, trains directs Keihan vers Ōtsu).' },
    KOB: { kind: 'metro', est: '1977', km: 38.1, gauge: '1 435 mm', elec: '1 500 V DC', hq: '神戸市', d: 'Lignes Seishin-Yamate, Kaigan (moteur linéaire) et Hokushin, ancienne ligne privée municipalisée en 2020 sous les monts Rokkō.' },
    FUK: { kind: 'metro', est: '1981', km: 31.4, gauge: '1 067 mm (Kūkō, Hakozaki) / 1 435 mm (Nanakuma)', elec: '1 500 V DC', hq: '福岡市', d: 'Surnommé « フクチカ ». Sa ligne Kūkō est le seul métro japonais qui dessert directement un aéroport : 5 minutes de Hakata à l’aéroport de Fukuoka. Trains directs avec la ligne JR Chikuhi.' },
  },
  patch: {
    ginza1000: { depot: '上野検車区', dAdd: 'Il a remplacé le 01系 entre 2011 et 2017. Au dépôt d’Ueno, les trains franchissent un passage à niveau sur la voie publique, le troisième rail étant interrompu.' },
    ginza: { dAdd: 'Asakusa–Shibuya (14,2 km, 1927-1939), à écartement normal et troisième rail en 600 V ; voitures de 16 m en rames de 6.' },
  },
  lines: [
    /* Tokyo Metro */
    ['met-marunouchi', '東京メトロ丸ノ内線', 'とうきょうメトロまるのうちせん', 'Ligne Marunouchi', 'MET', 'mt', 27.4, 1435, '600 V DC (3e rail)', 1954, 'Ikebukuro–Ogikubo (24,2 km, 1954-1962) et branche Nakano-Sakaue–Hōnanchō (3,2 km). Rouge, elle passe à l’air libre à Ochanomizu au-dessus de la rivière Kanda et dans la gare aérienne de Yotsuya.'],
    ['met-hibiya', '東京メトロ日比谷線', 'とうきょうメトロひびやせん', 'Ligne Hibiya', 'MET', 'mt', 20.3, 1067, 'dc15', 1961, 'Kita-Senju–Naka-Meguro (1961-1964), achevée pour les JO de Tokyo 1964. Trains directs Tōbu ; train payant « THライナー ».'],
    ['met-tozai', '東京メトロ東西線', 'とうきょうメトロとうざいせん', 'Ligne Tōzai', 'MET', 'mt', 30.8, 1067, 'dc15', 1964, 'Nakano–Nishi-Funabashi (1964-1969), parmi les lignes les plus bondées du monde. Son pont sur l’Arakawa (1 236 m) est le plus long des métros japonais. Trains directs JR Chūō et Tōyō Rapid.'],
    ['met-chiyoda', '東京メトロ千代田線', 'とうきょうメトロちよだせん', 'Ligne Chiyoda', 'MET', 'mt', 24.0, 1067, 'dc15', 1969, 'Kita-Ayase–Yoyogi-Uehara (1969-1979). Trains directs JR Jōban et Odakyū ; la Romancecar MSE y circule.'],
    ['met-yurakucho', '東京メトロ有楽町線', 'とうきょうメトロゆうらくちょうせん', 'Ligne Yūrakuchō', 'MET', 'mt', 28.3, 1067, 'dc15', 1974, 'Wakōshi–Shin-Kiba (1974-1988). Trains directs Tōbu Tōjō et Seibu ; train « S-TRAIN ».'],
    ['met-hanzomon', '東京メトロ半蔵門線', 'とうきょうメトロはんぞうもんせん', 'Ligne Hanzōmon', 'MET', 'mt', 16.8, 1067, 'dc15', 1978, 'Shibuya–Oshiage (1978-2003), entre les lignes Tōkyū Den-en-toshi et Tōbu Skytree.'],
    ['met-namboku', '東京メトロ南北線', 'とうきょうメトロなんぼくせん', 'Ligne Namboku', 'MET', 'mt', 21.3, 1067, 'dc15', 1991, 'Meguro–Akabane-Iwabuchi (1991-2000), première ligne de Tokyo équipée de portes palières et de conduite automatique (ATO). Dépôt souterrain à Ōji.'],
    ['met-fukutoshin', '東京メトロ副都心線', 'とうきょうメトロふくとしんせん', 'Ligne Fukutoshin', 'MET', 'mt', 11.9, 1067, 'dc15', 1994, 'Kotake-Mukaihara–Shibuya (1994-2008), qui relie Ikebukuro, Shinjuku et Shibuya et permet des trains directs de Saitama (Tōbu, Seibu) jusqu’à Yokohama (Tōkyū, Minatomirai).'],
    /* Toei */
    ['toei-asakusa', '都営地下鉄浅草線', 'とえいちかてつあさくさせん', 'Ligne Toei Asakusa', 'TOEI', 'mt', 18.3, 1435, 'dc15', 1960, 'Nishi-Magome–Oshiage (1960-1968), premier métro japonais conçu pour l’échange de trains avec les privés (Keisei, Keikyū) : trains directs Narita–Haneda.'],
    ['toei-mita', '都営地下鉄三田線', 'とえいちかてつみたせん', 'Ligne Toei Mita', 'TOEI', 'mt', 26.5, 1067, 'dc15', 1968, 'Meguro–Nishi-Takashimadaira (1968-2000) ; la section Meguro–Shirokane-Takanawa est partagée avec la ligne Namboku. Trains directs Tōkyū Meguro et Sōtetsu.'],
    ['toei-shinjuku', '都営地下鉄新宿線', 'とえいちかてつしんじゅくせん', 'Ligne Toei Shinjuku', 'TOEI', 'mt', 23.5, 1372, 'dc15', 1978, 'Shinjuku–Moto-Yawata (1978-1989), à 1 372 mm comme Keiō ; elle franchit l’Arakawa à l’air libre.'],
    ['toei-oedo', '都営地下鉄大江戸線', 'とえいちかてつおおえどせん', 'Ligne Toei Ōedo', 'TOEI', 'mt', 40.7, 1435, 'dc15', 1991, 'Hikarigaoka–Tochōmae (1991-2000), en forme de « 6 » ; métro à petit gabarit et moteur linéaire, le plus profond de Tokyo.'],
    /* Sapporo */
    ['sap-namboku', '札幌市営地下鉄南北線', 'さっぽろしえいちかてつなんぼくせん', 'Métro de Sapporo, ligne Namboku', 'SAP', 'mt', 14.3, null, '750 V DC (3e rail)', 1971, 'Asabu–Makomanai (1971-1978), ouverte pour les JO d’hiver de 1972 ; la section aérienne Hiragishi–Makomanai est couverte d’un abri contre la neige.'],
    ['sap-tozai', '札幌市営地下鉄東西線', 'さっぽろしえいちかてつとうざいせん', 'Métro de Sapporo, ligne Tōzai', 'SAP', 'mt', 20.1, null, '750 V DC', 1976, 'Miyanosawa–Shin-Sapporo (1976-1999).'],
    ['sap-toho', '札幌市営地下鉄東豊線', 'さっぽろしえいちかてつとうほうせん', 'Métro de Sapporo, ligne Tōhō', 'SAP', 'mt', 13.6, null, '750 V DC', 1988, 'Sakaemachi–Fukuzumi (1988-1994), desserte du Sapporo Dome.'],
    /* Sendai */
    ['sen-namboku', '仙台市地下鉄南北線', 'せんだいしちかてつなんぼくせん', 'Métro de Sendai, ligne Namboku', 'SEN', 'mt', 14.8, 1067, 'dc15', 1987, 'Izumi-Chūō–Tomizawa (1987-1992).'],
    ['sen-tozai', '仙台市地下鉄東西線', 'せんだいしちかてつとうざいせん', 'Métro de Sendai, ligne Tōzai', 'SEN', 'mt', 13.9, 1435, 'dc15', 2015, 'Yagiyama-Zoological-Park–Arai (décembre 2015), métro à moteur linéaire.'],
    /* Yokohama */
    ['yok-blue', '横浜市営地下鉄ブルーライン', 'よこはましえいちかてつブルーライン', 'Métro de Yokohama, Blue Line', 'YOK', 'mt', 40.4, 1435, '750 V DC (3e rail)', 1972, 'Shōnandai–Azamino par Kannai et Yokohama : réunion des lignes 1 (1972-1999) et 3 (1976-1993). Prolongement vers Shin-Yurigaoka en projet.'],
    ['yok-green', '横浜市営地下鉄グリーンライン', 'よこはましえいちかてつグリーンライン', 'Métro de Yokohama, Green Line', 'YOK', 'mt', 13.0, 1435, 'dc15', 2008, 'Hiyoshi–Nakayama (2008), ligne 4 à moteur linéaire ; prolongement vers Tsurumi en projet.'],
    /* Nagoya */
    ['ngy-higashiyama', '名古屋市営地下鉄東山線', 'なごやしえいちかてつひがしやません', 'Métro de Nagoya, ligne Higashiyama', 'NGY', 'mt', 20.6, 1435, '600 V DC (3e rail)', 1957, 'Takabata–Fujigaoka : le premier métro de Nagoya (1957), un train toutes les 2 minutes en pointe.'],
    ['ngy-meijo', '名古屋市営地下鉄名城線', 'なごやしえいちかてつめいじょうせん', 'Métro de Nagoya, ligne Meijō', 'NGY', 'mt', 26.4, 1435, '600 V DC (3e rail)', 1965, 'Seule ligne de métro circulaire du Japon (bouclée en 2004), plus longue que la boucle JR d’Osaka.', { loop: true }],
    ['ngy-meiko', '名古屋市営地下鉄名港線', 'なごやしえいちかてつめいこうせん', 'Métro de Nagoya, ligne Meikō', 'NGY', 'mt', 6.0, 1435, '600 V DC (3e rail)', 1971, 'Kanazawa–Nagoyakō, vers le port de Nagoya.'],
    ['ngy-tsurumai', '名古屋市営地下鉄鶴舞線', 'なごやしえいちかてつつるまいせん', 'Métro de Nagoya, ligne Tsurumai', 'NGY', 'mt', 20.4, 1067, 'dc15', 1977, 'Kami-Otai–Akaike (1977-1993), trains directs Meitetsu Inuyama et Toyota.'],
    ['ngy-sakuradori', '名古屋市営地下鉄桜通線', 'なごやしえいちかてつさくらどおりせん', 'Métro de Nagoya, ligne Sakura-dōri', 'NGY', 'mt', 19.1, 1067, 'dc15', 1989, 'Taikō-dōri–Tokushige (1989-2011).'],
    ['ngy-kamiiida', '名古屋市営地下鉄上飯田線', 'なごやしえいちかてつかみいいだせん', 'Métro de Nagoya, ligne Kamiiida', 'NGY', 'mt', 0.8, 1067, 'dc15', 2003, 'Heian-dōri–Kamiiida : la plus courte ligne de métro du Japon (800 m), prolongée par la ligne Meitetsu Komaki.', { ends: ['平安通', '上飯田'] }],
    /* Kyoto */
    ['kyt-karasuma', '京都市営地下鉄烏丸線', 'きょうとしえいちかてつからすません', 'Métro de Kyoto, ligne Karasuma', 'KYT', 'mt', 13.7, 1435, 'dc15', 1981, 'Kokusaikaikan–Takeda (1981-1997), trains directs Kintetsu jusqu’à Nara.'],
    ['kyt-tozai', '京都市営地下鉄東西線', 'きょうとしえいちかてつとうざいせん', 'Métro de Kyoto, ligne Tōzai', 'KYT', 'mt', 17.5, 1435, 'dc15', 1997, 'Rokujizō–Uzumasa-Tenjingawa (1997-2008), portes palières pleine hauteur ; trains directs Keihan Keishin vers Ōtsu.'],
    /* Kobe */
    ['kob-seishin', '神戸市営地下鉄西神・山手線', 'こうべしえいちかてつせいしん・やまてせん', 'Métro de Kōbe, ligne Seishin-Yamate', 'KOB', 'mt', 22.7, 1435, 'dc15', 1977, 'Shin-Kōbe–Seishin-Chūō (1977-1987), aérienne vers la ville nouvelle de Gakuen-toshi.'],
    ['kob-hokushin', '神戸市営地下鉄北神線', 'こうべしえいちかてつほくしんせん', 'Métro de Kōbe, ligne Hokushin', 'KOB', 'mt', 7.5, 1435, 'dc15', 1988, 'Shin-Kōbe–Tanigami par un long tunnel sous les monts Rokkō : ancienne compagnie Hokushin Kyūkō, municipalisée en juin 2020 avec une forte baisse des tarifs.'],
    ['kob-kaigan', '神戸市営地下鉄海岸線', 'こうべしえいちかてつかいがんせん', 'Métro de Kōbe, ligne Kaigan', 'KOB', 'mt', 7.9, 1435, 'dc15', 2001, 'Sannomiya-Hanadokeimae–Shin-Nagata (2001), métro automatisé à moteur linéaire et petit gabarit.'],
    /* Osaka Metro */
    ['osm-midosuji', 'Osaka Metro御堂筋線', 'おおさかメトロみどうすじせん', 'Osaka Metro, ligne Midōsuji', 'OSM', 'mt', 24.5, 1435, '750 V DC (3e rail)', 1933, 'Esaka–Nakamozu : ouverte le 20 mai 1933 entre Umeda et Shinsaibashi, premier métro public du Japon, aux voûtes Art déco. La plus fréquentée d’Osaka ; trains directs Kita-Osaka Kyūkō.'],
    ['osm-tanimachi', 'Osaka Metro谷町線', 'おおさかメトロたにまちせん', 'Osaka Metro, ligne Tanimachi', 'OSM', 'mt', 28.1, 1435, '750 V DC (3e rail)', 1967, 'Dainichi–Yaominami (1967-1983), la plus longue du réseau.'],
    ['osm-yotsubashi', 'Osaka Metro四つ橋線', 'おおさかメトロよつばしせん', 'Osaka Metro, ligne Yotsubashi', 'OSM', 'mt', 11.4, 1435, '750 V DC (3e rail)', 1942, 'Nishi-Umeda–Suminoekōen (1942-1972), doublure de la Midōsuji.'],
    ['osm-chuo', 'Osaka Metro中央線', 'おおさかメトロちゅうおうせん', 'Osaka Metro, ligne Chūō', 'OSM', 'mt', 21.1, 1435, '750 V DC (3e rail)', 1961, 'Yumeshima–Nagata, prolongée en janvier 2025 jusqu’à l’île de Yumeshima pour l’Expo 2025 ; trains directs Kintetsu Keihanna (« ゆめはんな »).'],
    ['osm-sennichimae', 'Osaka Metro千日前線', 'おおさかメトロせんにちまえせん', 'Osaka Metro, ligne Sennichimae', 'OSM', 'mt', 12.6, 1435, '750 V DC (3e rail)', 1969, 'Nodahanshin–Minami-Tatsumi (1969-1981), en rames de 4 voitures.'],
    ['osm-sakaisuji', 'Osaka Metro堺筋線', 'おおさかメトロさかいすじせん', 'Osaka Metro, ligne Sakaisuji', 'OSM', 'mt', 8.5, 1435, 'dc15', 1969, 'Tenjimbashisuji-Rokuchōme–Tengachaya (1969-1993), seule ligne à caténaire, en service direct avec Hankyū jusqu’à Kyoto.'],
    ['osm-nagahori', 'Osaka Metro長堀鶴見緑地線', 'おおさかメトロながほりつるみりょくちせん', 'Osaka Metro, ligne Nagahori Tsurumi-ryokuchi', 'OSM', 'mt', 15.0, 1435, '1 500 V DC', 1990, 'Taishō–Kadoma-minami : premier métro à moteur linéaire en service commercial au Japon (mars 1990), pour l’Expo des fleurs.'],
    ['osm-imazatosuji', 'Osaka Metro今里筋線', 'おおさかメトロいまざとすじせん', 'Osaka Metro, ligne Imazatosuji', 'OSM', 'mt', 11.9, 1435, '1 500 V DC', 2006, 'Itakano–Imazato (2006), à moteur linéaire ; seule ligne sans correspondance avec la boucle JR.'],
    /* Fukuoka */
    ['fuk-kuko', '福岡市地下鉄空港線', 'ふくおかしちかてつくうこうせん', 'Métro de Fukuoka, ligne Kūkō', 'FUK', 'mt', 13.1, 1067, 'dc15', 1981, 'Meinohama–Fukuokakūkō (1981-1993) : seul métro japonais desservant directement un aéroport, à 5 minutes de Hakata. Trains directs JR Chikuhi.'],
    ['fuk-hakozaki', '福岡市地下鉄箱崎線', 'ふくおかしちかてつはこざきせん', 'Métro de Fukuoka, ligne Hakozaki', 'FUK', 'mt', 4.7, 1067, 'dc15', 1982, 'Nakasu-Kawabata–Kaizuka (1982-1986), correspondance avec la ligne Nishitetsu Kaizuka.'],
    ['fuk-nanakuma', '福岡市地下鉄七隈線', 'ふくおかしちかてつななくません', 'Métro de Fukuoka, ligne Nanakuma', 'FUK', 'mt', 13.6, 1435, 'dc15', 2005, 'Hashimoto–Hakata (2005), à moteur linéaire, prolongée de Tenjin-Minami à Hakata en mars 2023.'],
  ],
  trains: [
    /* Tokyo Metro */
    ['met-2000', '2000系 (丸ノ内線)', 'MET', 'chikatetsu', 2019, null, 75, 6, 's', 'met-marunouchi', 'Train de la ligne Marunouchi (2019), rouge écarlate à motif « sine curve » rappelant l’ancien 300形, fenêtres rondes et espaces libres ; 53 rames ont remplacé le 02系.'],
    ['met-15000', '15000系 / 05系 / 07系 (東西線)', 'MET', 'chikatetsu', 1988, null, 100, 10, 's', 'met-tozai', 'Trains de la ligne Tōzai : 05系 (1988, 430 voitures en 18 ans, dont des rames vendues à Jakarta), 07系 (venu de la ligne Yūrakuchō) et 15000系 (2010) à portes de 1,8 m pour la foule.'],
    ['met-13000', '13000系 (日比谷線)', 'MET', 'chikatetsu', 2017, null, 110, 7, 's', 'met-hibiya', 'Voitures de 20 m à 4 portes (2017), standardisées avec le Tōbu 70000.'],
    ['met-16000', '16000系 (千代田線)', 'MET', 'chikatetsu', 2010, null, 100, 10, 's', 'met-chiyoda', 'Train de la ligne Chiyoda (2010), à porte frontale décalée ; 37 rames.'],
    ['met-17000', '17000系 / 10000系 (有楽町線・副都心線)', 'MET', 'chikatetsu', 2006, null, 100, '8 / 10', 's', 'met-yurakucho met-fukutoshin', '10000系 (2006), premier train neuf de Tokyo Metro, et 17000系 (2021), brun et or.'],
    ['met-9000', '9000系 (南北線)', 'MET', 'chikatetsu', 1991, null, 110, '6 / 8', 's', 'met-namboku', 'Train à conduite automatique (1991) de la ligne Namboku, aux portes palières.'],
    ['met-18000', '18000系 / 08系 / 8000系 (半蔵門線)', 'MET', 'chikatetsu', 1981, null, 100, 10, 's', 'met-hanzomon', '8000系 (1981, premiers bogies sans traverse du Japon ; deux rames restantes en juin 2026), 08系 (2003) et 18000系 (2021) violet.'],
    /* Toei */
    ['toei-5500', '5500形 (浅草線)', 'TOEI', 'chikatetsu', 2018, null, 120, 8, 's', 'toei-asakusa keikyu keisei-sky', 'Train de la ligne Asakusa (2018), design inspiré du kabuki de Higashi-Ginza, rose « ローズピンク » ; il roule jusqu’à Haneda et Narita.'],
    ['toei-6500', '6500形 / 6300形 (三田線)', 'TOEI', 'chikatetsu', 1993, null, 110, '6 / 8', 's', 'toei-mita tky-meguro', '6300 (1993, conduite automatique à agent seul) et 6500 (2022), premier train neuf de la ligne en 22 ans, en 8 voitures pour les directs Tōkyū et Sōtetsu.'],
    ['toei-10300', '10-300形 (新宿線)', 'TOEI', 'chikatetsu', 2005, null, 110, 10, 's', 'toei-shinjuku kio-keio', 'Train de la ligne Shinjuku dérivé de l’E231 (2005), à écartement 1 372 mm ; deux faces différentes selon les lots.'],
    ['toei-12000', '12-000形 / 12-600形 (大江戸線)', 'TOEI', 'chikatetsu', 1991, null, 70, 8, 's', 'toei-oedo', 'Premier métro à moteur linéaire du Kantō (1991), magenta, à petit gabarit ; 12-600 depuis 2012.'],
    ['toei-e5000', 'E5000形', 'TOEI', 'kikansha', 2006, null, 70, 2, 's', 'toei-oedo toei-asakusa', 'Locomotives électriques jumelées (2006) qui remorquent les rames de la ligne Ōedo jusqu’à l’atelier de Magome par un raccordement à Shiodome.', { q: 'Toei E5000' }],
    /* Sapporo / Sendai / Yokohama */
    ['sap-5000', '5000形 / 8000形 / 9000形', 'SAP', 'chikatetsu', 1995, null, 70, '4 à 7', 's', 'sap-namboku sap-tozai sap-toho', 'Rames sur pneus de Sapporo : 5000 (1995, ligne Namboku, 4 portes par face), 8000 (1998, ligne Tōzai, orange) et 9000 (2015, ligne Tōhō, bleu ciel, à agent seul).'],
    ['sen-3000', '3000系 / 1000N系 / 2000系', 'SEN', 'chikatetsu', 1987, null, 70, 4, 's', 'sen-namboku sen-tozai', 'Namboku : 1000N (1987, rénové) remplacé depuis octobre 2024 par le 3000 ; Tōzai : 2000 (2015) à moteur linéaire et bogies orientables.'],
    ['yok-4000', '4000形 / 3000形 (ブルーライン)', 'YOK', 'chikatetsu', 1992, null, 80, 6, 's', 'yok-blue', 'Blue Line : famille 3000 (A, N, R, S, V, de 1992 à 2017) et 4000 (2022) aux sièges plus larges.'],
    ['yok-10000', '10000形 (グリーンライン)', 'YOK', 'chikatetsu', 2008, null, 80, '4 / 6', 's', 'yok-green', 'Rames courtes (15,5 m) à moteur linéaire de la Green Line (2008), allongées à 6 voitures depuis 2022.'],
    /* Nagoya / Kyoto / Kobe */
    ['ngy-n1000', 'N1000形 / 5050形 (東山線)', 'NGY', 'chikatetsu', 1992, null, 65, 6, 's', 'ngy-higashiyama', 'Petit gabarit : 5050 (1992), qui a remplacé les « 黄電 » jaunes, et N1000 (2008).'],
    ['ngy-2000', '2000形 (名城線・名港線)', 'NGY', 'chikatetsu', 1989, null, 65, 6, 's', 'ngy-meijo ngy-meiko', 'Train de la ligne circulaire (1989), 36 rames.'],
    ['ngy-n3000', 'N3000形 / 3050形 (鶴舞線)', 'NGY', 'chikatetsu', 1993, null, 100, 6, 's', 'ngy-tsurumai', '3050 (1993) et N3000 (2012, aluminium Hitachi), en service direct sur Meitetsu.'],
    ['ngy-6000', '6000形 / 6050形 (桜通線)', 'NGY', 'chikatetsu', 1987, null, 75, 5, 's', 'ngy-sakuradori', 'Premier train inox de Nagoya (1987) et sa suite 6050 (2010).'],
    ['ngy-7000', '7000形 (上飯田線)', 'NGY', 'chikatetsu', 2003, null, 100, 4, 's', 'ngy-kamiiida mei-komaki', 'Rare métro à sièges transversaux (2003), en service direct sur la ligne Meitetsu Komaki.'],
    ['kyt-20', '20系 / 10系 (烏丸線)', 'KYT', 'chikatetsu', 1981, null, 90, 6, 's', 'kyt-karasuma', '10系 (1981) et 20系 (2022), dont le design a été choisi par vote des habitants, orné d’artisanat de Kyoto (Good Design 2022, prix Laurel 2023).'],
    ['kyt-50', '50系 (東西線)', 'KYT', 'chikatetsu', 1997, null, 75, 6, 's', 'kyt-tozai', 'Voitures de 16 m à gabarit réduit (1997) de la ligne Tōzai.'],
    ['kob-6000', '6000形', 'KOB', 'chikatetsu', 2019, null, 90, 6, 's', 'kob-seishin kob-hokushin', 'Premier train neuf en 25 ans (2019) : 29 rames remplacent les séries 1000, 2000 et 3000.'],
    ['kob-5000', '5000形 (海岸線)', 'KOB', 'chikatetsu', 2001, null, 70, 4, 's', 'kob-kaigan', 'Rames à moteur linéaire et petit gabarit de la ligne Kaigan (2001).'],
    /* Osaka Metro */
    ['osm-30000', '30000系 / 新20系', 'OSM', 'chikatetsu', 1991, null, 70, '6 / 10', 's', 'osm-midosuji osm-tanimachi', 'Midōsuji : 21系 (1991) et 30000 (2011). Tanimachi : 22系 et 30000 violets, rejoints par les 30000A (2022) construits pour l’Expo 2025, à pointillés dorés.'],
    ['osm-400', '400系', 'OSM', 'chikatetsu', 2023, null, 95, 6, 's', 'osm-chuo kin-keihanna', 'Train de la ligne Chūō (juin 2023) au design de « vaisseau spatial », livré pour l’Expo 2025.'],
    ['osm-23', '23系 / 25系 / 66系', 'OSM', 'chikatetsu', 1990, null, 70, '4 à 8', 's', 'osm-yotsubashi osm-sennichimae osm-sakaisuji', 'Matériel de 1990-1991 : 23系 (Yotsubashi), 25系 (Sennichimae, 4 voitures) et 66系 (Sakaisuji, caténaire, service direct Hankyū).'],
    ['osm-70', '70系 / 80系', 'OSM', 'chikatetsu', 1990, null, 70, 4, 's', 'osm-nagahori osm-imazatosuji', 'Métros à moteur linéaire : 70系 (1990), premier au Japon en service commercial, et 80系 (2006) orange de la ligne Imazatosuji.'],
    /* Fukuoka */
    ['fuk-4000', '4000系 / 2000N系 / 1000N系', 'FUK', 'chikatetsu', 1981, null, 100, 6, 's', 'fuk-kuko fuk-hakozaki jrk-chikuhi', 'Lignes Kūkō et Hakozaki : 1000N (1981, rénové), 2000N (rénové 2021) et 4000 (novembre 2024), 18 rames qui remplacent le 1000N.'],
    ['fuk-3000', '3000系 / 3000A系', 'FUK', 'chikatetsu', 2005, null, 80, 4, 's', 'fuk-nanakuma', 'Rames à moteur linéaire de la ligne Nanakuma (2005), dessinées par Alexander Neumeister (auteur du Shinkansen 500) ; 3000A (2022) pour le prolongement à Hakata.'],
  ],
});
