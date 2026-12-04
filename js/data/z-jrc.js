/* JR東海 — matériel et lignes (faits recoupés, textes originaux). Formats : voir z-jrh.js */
T.add({
  ops: {
    TKJ: ['東海交通事業', 'とうかいこうつうじぎょう', 'Tōkai Kōtsū Jigyō (ligne Jōhoku)'],
  },
  co: {
    JRC: { kind: 'jr', est: '1er avril 1987', km: 1429.4, gauge: '1 067 mm (Shinkansen 1 435 mm)', elec: '1 500 V DC', hq: '名古屋市', d: 'Compagnie du Shinkansen {東海道|とうかいどう|Tōkaidō}, sa principale source de revenus, et d’un réseau classique de 1 430 km centré sur Nagoya et Shizuoka. Reconnaissable à sa couleur orange, elle a retiré tout le matériel hérité de la JNR. Elle construit la ligne à sustentation magnétique {リニア中央新幹線|リニアちゅうおうしんかんせん|Chūō Shinkansen} (L0) entre Tokyo et Nagoya.' },
    TKJ: { kind: 'urban', est: '1993', km: 11.2, gauge: '1 067 mm', elec: 'non électrifiée', hq: '名古屋市', d: 'Filiale de JR Central qui exploite la ligne Jōhoku, au nord de Nagoya.' },
  },
  patch: {
    '383': { depot: '神領車両区', cars: '2 / 4 / 6', dAdd: 'Pendulation naturelle à commande et bogies auto-orientables. Voiture Green panoramique côté Nagano. Le « しなの » Nagoya–Nagano (250,8 km, environ 3 h, 13 allers-retours) est électrique depuis 1973 ; son successeur, le 385系, est en essais pour une mise en service vers l’exercice 2029.' },
    hc85: { depot: '名古屋車両区', dAdd: 'Premier train hybride de JR Central, immatriculé comme un train électrique (クモハ, モハ). Il assure les « ひだ » Nagoya–Takayama/Toyama (un train vient d’Ōsaka) depuis 2022, et les « 南紀 » Nagoya–Kii-Katsuura via la ligne de l’Ise Railway depuis 2023.' },
    '313': { depot: '大垣・神領・静岡', dAdd: 'D’innombrables sous-séries : 0/300 pour les rapides du Tōkaidō, 1000 à 1500 pour la ligne Chūō, 2000/2500 et 2300/2600 pour Shizuoka, 3000/3100 en 2 voitures à agent seul (Iida, Gotemba), 5000 à sièges réversibles en 6 voitures, 8000 ex-« セントラルライナー ».' },
    '315': { depot: '神領・静岡', dAdd: 'Bogies à surveillance continue. La 0番台 (8 voitures) roule sur la ligne Chūō Nagoya–Nakatsugawa, la 3000番台 (4 voitures) dans la région de Nagoya puis sur les lignes Gotemba et Minobu.' },
    iida: { dAdd: 'Née de la fusion de quatre compagnies privées nationalisées en 1943 : d’où ses 92 gares intermédiaires, une tous les 2,1 km en moyenne. Près de Shirō, le pont « {渡らずの橋|わたらずのはし|pont qu’on ne traverse pas} » (pont n° 6 de Mizukubo) fait un détour pour revenir sur la même rive. Seul express : le « 伊那路 » (373系).' },
    minobu: { dAdd: 'Ouverte par la compagnie privée Fuji-Minobu Railway (1913-1928), nationalisée en 1941. Express « ふじかわ » Shizuoka–Kōfu (373系) avec vue sur le Fuji.' },
    takayama: { dAdd: 'Gifu–Toyama, ouverte de 1920 à 1934 le long des vallées de Hida et de la station thermale de {下呂|げろ|Gero} ; non électrifiée (HC85, キハ25, キハ75). JR Central exploite Gifu–Inotani, JR West la fin vers Toyama.' },
  },
  lines: [
    ['jrc-gotemba', '御殿場線', 'ごてんばせん', 'Ligne Gotemba', 'JRC', 'jr', 60.2, 1067, 'dc15', 1889, 'Kōzu–Numazu par le versant est du Fuji. C’était le Tōkaidō jusqu’à l’ouverture du tunnel de {丹那|たんな|Tanna} en 1934 : on voit encore les traces de son ancienne double voie. Vue spectaculaire du Fuji.'],
    ['jrc-taketoyo', '武豊線', 'たけとよせん', 'Ligne Taketoyo', 'JRC', 'jr', 19.3, 1067, 'dc15', 1886, 'Ōbu–Taketoyo, plus ancienne ligne de la préfecture d’Aichi : elle fut construite en 1886 pour acheminer depuis le port de Taketoyo les matériaux du futur Tōkaidō. Électrifiée en 2015.'],
    ['jrc-taita', '太多線', 'たいたせん', 'Ligne Taita', 'JRC', 'jr', 17.8, 1067, 'no', 1918, 'Tajimi–Mino-Ōta, raccourci entre la ligne Chūō et la ligne Takayama (autorails キハ25).'],
    ['jrc-meisho', '名松線', 'めいしょうせん', 'Ligne Meishō', 'JRC', 'jr', 43.5, 1067, 'no', 1929, 'Matsusaka–Ise-Okitsu dans les montagnes de Mie. Elle devait relier Nabari à Matsusaka (d’où son nom), mais ne fut jamais achevée. Seulement des キハ11, croisements à Ieki.'],
    ['jrc-sangu', '参宮線', 'さんぐうせん', 'Ligne Sangū', 'JRC', 'jr', 29.1, 1067, 'no', 1893, 'Taki–Toba, la ligne du pèlerinage au grand sanctuaire d’{伊勢|いせ|Ise} (1893). Rapide « みえ » (キハ75) ; vue sur l’étang d’Ike-no-ura.'],
    ['jrc-kansai', '関西本線 (名古屋–亀山)', 'かんさいほんせん', 'Ligne Kansai (Nagoya–Kameyama)', 'JRC', 'jr', 59.9, 1067, 'dc15', 1890, 'Partie JR Central de la ligne Kansai, électrifiée en 1982. Trains 313 et 315, rapides jusqu’à Yokkaichi ; le rapide « みえ » vers Ise l’emprunte jusqu’à Kawarada. En concurrence directe avec Kintetsu.', { wd: '関西本線', cut: ['名古屋', '亀山'] }],
    ['jrc-kisei', '紀勢本線 (亀山–新宮)', 'きせいほんせん', 'Ligne Kisei (Kameyama–Shingū)', 'JRC', 'jr', 180.2, 1067, 'no', 1891, 'Partie JR Central, non électrifiée, de la ligne qui fait le tour de la péninsule de Kii (achevée en 1959). Express « 南紀 » (HC85) venant de Nagoya par l’Ise Railway. Très peu de trains entre Kameyama et Tsu.', { wd: '紀勢本線', cut: ['亀山', '新宮'] }],
    ['tkj-johoku', '城北線', 'じょうほくせん', 'Ligne Jōhoku', 'TKJ', 'pv', 11.2, 1067, 'no', 1993, 'Kachigawa–Biwajima (1993), sur la plate-forme d’une ligne fret abandonnée. Paradoxe : double voie entièrement en viaduc… mais non électrifiée, avec un seul autorail キハ11-300 et une gare provisoire à Kachigawa depuis plus de 30 ans.', { full: true, st: [['勝川','かちがわ',35.23,136.9564], ['味美','あじよし',35.2294,136.9324], ['比良','ひら',35.2287,136.9028], ['小田井','おたい',35.2209,136.8804], ['尾張星の宮','おわりほしのみや',35.2131,136.8552], ['枇杷島','びわじま',35.1987,136.8618]] }],
  ],
  trains: [
    ['jrc-373', '373系', 'JRC', 'tokkyu', 1995, null, 120, 3, 's', 'iida minobu', 'Train polyvalent (1995) capable d’assurer express et omnibus, qui a remplacé le 165. Seul express de la ligne Iida : le « {伊那路|いなじ|Inaji} » Toyohashi–Iida (2 h 30). Aussi « {ふじかわ|ふじかわ|Fujikawa} » Shizuoka–Kōfu par la ligne Minobu, et trains « Home Liner ».', { depot: '静岡車両区' }],
    ['jrc-385', '385系', 'JRC', 'tokkyu', null, null, 130, '—', 's', 'chuo-main', 'Successeur annoncé du 383 pour le « しなの » (mise en service prévue vers l’exercice 2029). Les préséries en essais testent une pendulation de nouvelle génération ; design sur le thème du vent qui traverse les Alpes.', { q: 'JR Central 385 series' }],
    ['jrc-kiha11', 'キハ11形', 'JRC', 'kidosha', 1989, null, 95, 1, 'r', 'jrc-meisho tkj-johoku', 'Petit autorail (1989) inspiré des petits autorails de la fin de la JNR, pour les lignes rurales. Il survit sur la ligne Meishō et sur la ligne Jōhoku (version 300 de 2015).'],
    ['jrc-kiha25', 'キハ25形', 'JRC', 'kidosha', 2011, null, 95, 2, 's', 'takayama jrc-taita jrc-sangu', 'Autorail inox à 3 portes (2011), au style du 313, qui a remplacé l’ancien matériel diesel de la région de Nagoya.', { depot: '名古屋車両区・美濃太田車両区' }],
    ['jrc-kiha75', 'キハ75形', 'JRC', 'kidosha', 1993, null, 120, 2, 's', 'jrc-kansai jrc-sangu', 'Autorail rapide (1993) créé pour le rapide « みえ » Nagoya–Toba : deux moteurs Cummins de 350 ch par voiture pour suivre les trains Kintetsu.'],
    ['jrc-kiya95', 'キヤ95系 « ドクター東海 »', 'JRC', 'special', 1997, null, 120, 3, 's', '', 'Train de mesure « Doctor Tōkai » dérivé de la キハ75 : il inspecte voie, caténaire et signalisation des lignes électrifiées et non électrifiées, et travaille aussi pour d’autres compagnies.', { q: 'Doctor Tokai' }],
    ['jrc-kiya97', 'キヤ97系', 'JRC', 'special', 2007, null, 110, '2 à 13', 's', '', 'Autorails de transport de rails : rames R1 à R4 pour les rails de longueur standard, rame R101 (jusqu’à 13 voitures) pour les longs rails soudés.', { q: 'JR Central KiYa 97' }],
  ],
});
