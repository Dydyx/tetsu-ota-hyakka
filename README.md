# 鉄オタ百科 — Tetsu-ota hyakka

Encyclopédie et parcours d'apprentissage pour les passionnés de trains japonais, en français, avec les termes techniques en kanji + furigana + traduction.

**Application en ligne :** https://dydyx.github.io/tetsu-ota-hyakka/ (installable sur smartphone : PWA)

## Les 9 disciplines
| | Discipline | Contenu |
|---|---|---|
| 車両鉄 | Trains | 689 séries et véhicules (Shinkansen, express, trains de banlieue, autorails, locomotives, tramways, monorails, funiculaires, wagons de fret…), photos géolocalisées, spots, décodeur de codes (クモハ…), chronologie |
| 路線鉄 | Lignes | Carte interactive (GSI + OpenRailwayMap), 562 lignes de 175 compagnies (JR, grands réseaux privés, métros, 3e secteur, lignes locales, tramways, monorails, funiculaires, fret) avec fiches compagnies et liste complète des gares, identification de toute voie via OpenStreetMap |
| 運用鉄 | Affectations | Du train vers ses lignes, roulements, décodeur de numéros de train |
| 撮り鉄 | Photo | 30 spots, calculateur de lumière (順光/逆光) heure par heure, photothèque, technique, manières |
| 乗り鉄 | Voyage | 22 paysages (côté, moment, saison), billets/pass, trains touristiques, carnet de lignes parcourues |
| 音鉄 | Sons | Sons des trains et des gares, extraits libres Wikimedia Commons, guide d'enregistrement |
| 時刻表鉄 | Horaires | Lire un 時刻表, ダイヤ改正, diagramme horaire interactif, records |
| 廃線マニア | Lignes abandonnées | 30 sites sur carte, vestiges, accès, photos aériennes anciennes |
| 駅弁鉄 | Ekiben | 28 bentō de gare : gare, prix indicatif, fabricant, photos |

Un glossaire réunit tous les termes techniques (kanji, lecture, traduction, définition). Chaque discipline a son QCM (questions rédigées + générées + vocabulaire + révision des erreurs) et un parcours de progression en 4 niveaux avec missions.

## Technique
Site statique sans dépendance de build : HTML/CSS/JS, Leaflet (chargé à la demande), service worker hors ligne. Progression stockée localement (export/import JSON).

Hors ligne : les résultats de toutes les recherches Wikimedia Commons (légendes traduites, auteurs, licences) sont intégrés dans `js/data/media.js`, généré par `tools/build_media.js` (à lancer dans la console du navigateur, voir l'en-tête du fichier). Les images et sons eux-mêmes se téléchargent depuis Réglages → Mode hors ligne (cache `tetsu-pack`).

Gares : la liste ordonnée des gares de chaque ligne (nom, lecture, position) provient de Wikidata (CC0) via `tools/build_stations.js` (Node, `node tools/build_stations.js [ids…]`), qui génère `js/data/stations.js` ; lectures manquantes complétées par la première phrase de l'article de Wikipédia japonais.

## Sources et licences
Textes rédigés à partir de sources publiques (sites des compagnies JR et privées, Wikipedia japonais, presse ferroviaire). Photos et sons : Wikimedia Commons, chargés à l'exécution avec auteur et licence. Gares : Wikidata (CC0). Cartes : 国土地理院 (GSI), © contributeurs OpenStreetMap, OpenRailwayMap (CC-BY-SA).

Furigana : tous les kanji affichés reçoivent automatiquement leur lecture (`js/furi.js`) grâce à un dictionnaire généré (`js/data/furi.js`) par analyse morphologique UniDic (fugashi), corrigé par les lectures des données de l'app et les noms de lignes OpenStreetMap ; repli par kanji avec [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (EDRDG, CC BY-SA 4.0). Prix et horaires indicatifs.
