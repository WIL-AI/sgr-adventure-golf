/**
 * Gut Wissmannshof - News Database & Data Layer
 * Provides authentic resort news, image catalog, localStorage persistence & server sync.
 */

const NEWS_IMAGE_PRESETS = [
    {
        id: 'resort_clubhouse_sunset',
        title: 'Clubhaus, 18. Grün & Resorthotel im Sonnenuntergang',
        category: 'Resort / Abendstimmung',
        url: 'assets/hero_resort_clubhouse_sunset.jpg'
    },
    {
        id: 'course_crater_bunker',
        title: 'Spektakuläre Krater-Bunkeranlage & Fairways (Drohne)',
        category: 'Platz / Signature Hole',
        url: 'assets/hero_course_crater_bunker.jpg'
    },
    {
        id: 'lake_island_green',
        title: 'Spiegelnder See mit Inselgrün & Steinmauer',
        category: 'Platz / Signature Hole',
        url: 'assets/hero_lake_island_green.jpg'
    },
    {
        id: 'driving_range_bays',
        title: 'Moderne überdachte Driving Range Abschlagplätze',
        category: 'Akademie / Training',
        url: 'assets/gallery_driving_range_bays.jpg'
    },
    {
        id: 'putting_green_fountain',
        title: 'Putting Green, Fontänensee & Blumenbeet',
        category: 'Platz / Training',
        url: 'assets/gallery_putting_green_fountain.jpg'
    },
    {
        id: 'summer_lake_clouds',
        title: 'Sommerlicher Seeblick & Naturpanorama',
        category: 'Platz / Natur',
        url: 'assets/gallery_summer_lake_clouds.jpg'
    },
    {
        id: 'sunset_fairway_trees',
        title: 'Sonnenuntergang über den sanften Spielbahnen',
        category: 'Platz / Atmosphäre',
        url: 'assets/gallery_sunset_fairway_trees.jpg'
    },
    {
        id: 'gut_wissmannshof_building_nature',
        title: 'Gut Wissmannshof Holzgebäude & Sommerblumenwiese',
        category: 'Resort / Natur',
        url: 'assets/gallery_gut_wissmannshof_building_nature.jpg'
    },
    {
        id: 'fairway_sunset_glow',
        title: 'Abendsonne über den weiten Fairways',
        category: 'Platz / Atmosphäre',
        url: 'assets/hero_fairway_sunset_glow.jpg'
    },
    {
        id: 'golden_hour_tree',
        title: 'Sonnenuntergang am See (Golden Hour)',
        category: 'Platz / Atmosphäre',
        url: 'assets/gallery_golden_hour_tree_lake.jpg'
    },
    {
        id: 'sunset_canyon',
        title: 'Sonnenuntergang über den Fairways',
        category: 'Platz / Atmosphäre',
        url: 'assets/gallery_sunset_canyon_lake.jpg'
    },
    {
        id: 'island_green',
        title: 'Inselgrün mit Waldkulisse',
        category: 'Platz / Signature Hole',
        url: 'assets/gallery_island_green_pineforest.jpg'
    },
    {
        id: 'lavender_fairway',
        title: 'Fairway mit Lavendelblüte',
        category: 'Platz / Natur',
        url: 'assets/gallery_lavender_fairway.jpg'
    },
    {
        id: 'bunker_stonewall',
        title: 'Bunker mit Natursteinmauer',
        category: 'Platz / Design',
        url: 'assets/gallery_bunker_stonewall_water.jpg'
    },
    {
        id: 'fairway_waves',
        title: 'Sanfte Fairway-Wellen & Eichen',
        category: 'Platz / Panorama',
        url: 'assets/gallery_fairway_waves_oak.jpg'
    },
    {
        id: 'panorama_dunes',
        title: 'Dünen-Panorama & Wasser',
        category: 'Platz / Panorama',
        url: 'assets/gallery_panorama_dunes_lake.jpg'
    },
    {
        id: 'flag_pin',
        title: 'Fahne im Abendlicht',
        category: 'Golf / Detail',
        url: 'assets/gallery_flag_pin.jpg'
    },
    {
        id: 'resort_hotel',
        title: 'Resort Hotel Außenansicht',
        category: 'Hotel / Resort',
        url: 'assets/resort_hotel.jpg'
    },
    {
        id: 'restaurant_indoor',
        title: 'Restaurant Wissmannshof Interieur',
        category: 'Gastronomie',
        url: 'assets/restaurant_indoor.webp'
    },
    {
        id: 'hotel_room',
        title: 'Elegante Suite / Hotelzimmer',
        category: 'Hotel / Wohnen',
        url: 'assets/hotel_room.webp'
    }
];

const DEFAULT_NEWS = [
    {
        "id": "news-1790673755396",
        "status": "published",
        "publishFrom": null,
        "publishUntil": null,
        "category": "turniere",
        "categoryLabel": {
            "de": "Turniere & Events",
            "en": "Tournaments & Events",
            "nl": "Toernooien & Events"
        },
        "featured": false,
        "date": "2026-09-15",
        "image": "assets/news_clubmeisterschaften_2026.jpg",
        "imageCaption": {
            "de": "",
            "en": ""
        },
        "cropPosX": 50,
        "cropPosY": 37,
        "cropZoom": 1,
        "title": {
            "de": "Hochspannung auf den Grüns: Die Clubmeisterschaften 2026",
            "en": "Hochspannung auf den Grüns: Die Clubmeisterschaften 2026"
        },
        "teaser": {
            "de": "Die Clubmeisterschaften 2026 im Sport- & Golf-Resort Gut Wissmannshof: Es sind die Tage im Kalenderjahr, an denen der Puls auf dem ersten Abschlag spürbar höher schlägt...",
            "en": "Die Clubmeisterschaften 2026 im Sport- & Golf-Resort Gut Wissmannshof: Es sind die Tage im Kalenderjahr, an denen der Puls auf dem ersten Abschlag spürbar höher schlägt..."
        },
        "author": "Service-Center SGR",
        "readTime": "5 Min.",
        "content": {
            "de": "<p>Die Clubmeisterschaften 2026 im Sport- & Golf-Resort Gut WissmannshofEs sind die Tage im Kalenderjahr, an denen der Puls auf dem ersten Abschlag spürbar höher schlägt. Die Clubmeisterschaften im Sport- & Golf-Resort Gut Wissmannshof bildeten auch in diesem Spätsommer den sportlichen und emotionalen Höhepunkt der Saison. Gespielt über zwei anspruchsvolle Runden im klassischen Zählspiel auf der Kombination Blau/Gelb, verlangte der Platz den Teilnehmerinnen und Teilnehmern neben technischer Präzision vor allem mentale Stärke und Durchhaltevermögen ab.   Am Ende standen nicht nur hervorragende Scores zu Buche, sondern vor allem große sportliche Momente, fairer Respekt und die Freude über verdiente Titelträger.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-1790673755396_1.jpg\" alt=\"UNSERE CLUBMEISTER 2026\" loading=\"lazy\">\n    <figcaption>UNSERE CLUBMEISTER 2026</figcaption>\n</figure>\n\n<p>Offene Herrenklasse: Frank Wiegand triumphiert souverän<br>In der Königsklasse der Herren demonstrierte Frank Wiegand bereits am ersten Turniertag seine Extraklasse. Mit einer herausragenden 68er-Runde (vier unter Par) legte er den Grundstein für seinen Gesamtsieg. Auch wenn der Finaltag mit einer 79er-Runde fordernder wurde, ließ er mit einem Gesamtscore von 147 Schlägen (+5) nichts mehr anbrennen und sicherte sich hochverdient den Titel des Clubmeisters.   Auf Rang zwei folgte Jörg Bieshaar, der mit einer starken 69 am Samstag furios eröffnet hatte, sich am Sonntag jedoch der Konstanz des Siegers beugen musste (156 Schläge). Das Podium komplettierte Heinz Arend, der mit Runden von 75 und 83 Schlägen (gesamt 158) einen soliden und mannschaftsdienlichen dritten Platz einfuhr.   1. Platz (Clubmeister): Frank Wiegand – 147 Schläge (68 / 79)   2. Platz: Jörg Bieshaar – 156 Schläge (69 / 87)   3. Platz: Heinz Arend – 158 Schläge (75 / 83)</p>\n\n<p>Offene Damenklasse: Katrin Söder behält die Nerven <br>Bei den Damen bewies Katrin Söder bemerkenswerten Kampfgeist. Nach einer 96er-Auftaktrunde fand sie am Finaltag zu gewohnter Sicherheit und verbesserte sich deutlich auf eine starke 87. Mit insgesamt 183 Schlägen belohnte sie sich mit dem verdienten Titel der Clubmeisterin. Den zweiten Platz sicherte sich Tanja Bekel mit zwei kämpferischen Runden und insgesamt 223 Schlägen (111 / 112).   1. Platz (Clubmeisterin): Katrin Söder – 183 Schläge (96 / 87)   2. Platz: Tanja Bekel – 223 Schläge (111 / 112)</p>\n\n<p>Altersklasse 50: Konstanz und packende Duelle</p>\n\n<p>Herren AK 50: Marek Prena setzt sich durch<br>Ein sportlich hochklassiges und enges Duell lieferte sich das Führungstrio der AK 50 Herren. Am Ende setzte sich Marek Prena dank bemerkenswerter Ausgeglichenheit durch: Runden von 78 und 82 Schlägen (160 gesamt) brachten ihm den Titel ein. Dicht auf den Fersen blieb ihm Ronald Fraser, der mit 164 Schlägen (81 / 83) den Silberrang belegte, gefolgt von Jochen Witt, der mit 166 Schlägen (79 / 87) Rang drei sicherte.   1. Platz: Marek Prena – 160 Schläge (78 / 82)   2. Platz: Ronald Fraser – 164 Schläge (81 / 83)   3. Platz: Jochen Witt – 166 Schläge (79 / 87)</p>\n\n<p>Damen AK 50: Olga Schwartz dreht am Finaltag auf<br>In der AK 50 der Damen sorgte Olga Schwartz für die spielentscheidende Wendung: Nach 107 Schlägen am Samstag spielte sie am Sonntag eine beherzte 99er-Schlussrunde und kletterte mit 206 Schlägen an die Spitze des Tableaus. Petra Konermann, die nach Tag eins noch geführt hatte, belegte mit 214 Schlägen Rang zwei, vor Tatjana Muster, die mit 222 Schlägen Dritte wurde.   1. Platz: Olga Schwartz – 206 Schläge (107 / 99)   2. Platz: Petra Konermann – 214 Schläge (103 / 111)   3. Platz: Tatjana Muster – 222 Schläge (106 / 116)</p>\n\n<p>Altersklasse 65: Erfahrung und Millimeterentscheidungen</p>\n\n<p>Herren AK 65: Rainer Wilms triumphiert im Wimpernschlagfinale<br>An Dramatik kaum zu überbieten war die Entscheidung bei den Senioren. Rainer Wilms sicherte sich mit Runden von 88 und 94 Schlägen (182 gesamt) denkbar knapp den Gesamtsieg. Dahinter herrschte absolute Schlaggleichheit: Sowohl Otto Lintze (91 / 93) als auch Hayo Böttcher (87 / 97) beendeten das Turnier mit 184 Schlägen. Gemäß Reglement und Handicap-Wertung ging Platz zwei an Otto Lintze, Hayo Böttcher freute sich über den dritten Rang auf dem Podest.   1. Platz: Rainer Wilms – 182 Schläge (88 / 94)   2. Platz: Otto Lintze – 184 Schläge (91 / 93)   3. Platz: Hayo Böttcher – 184 Schläge (87 / 97)</p>\n\n<p>Damen AK 65: Souveräner Start-Ziel-Sieg für Helga Stahlberg<br>In der Damenkonkurrenz der AK 65 dominierte Helga Stahlberg das Geschehen. Mit Runden von 96 und 101 Schlägen blieb sie als einzige Spielerin unter der 200er-Marke und gewann mit 197 Schlägen souverän. Den zweiten Platz eroberte Angelika Tippelt mit einer geschlossenen Mannschaftsleistung von 203 Schlägen (103 / 100), gefolgt von Dr. Roswitha Jung auf Rang drei (211 Schläge).   1. Platz: Helga Stahlberg – 197 Schläge (96 / 101)   2. Platz: Angelika Tippelt – 203 Schläge (103 / 100)   3. Platz: Dr. Roswitha Jung – 211 Schläge (107 / 104)</p>\n\n<p>Wir gratulieren allen Clubmeisterinnen und Clubmeistern sowie allen Platzierten ganz herzlich zu ihren herausragenden Leistungen und danken allen Teilnehmern für ein stimmungsvolles Meisterschaftswochenende!</p>",
            "en": "<p>Die Clubmeisterschaften 2026 im Sport- & Golf-Resort Gut WissmannshofEs sind die Tage im Kalenderjahr, an denen der Puls auf dem ersten Abschlag spürbar höher schlägt. Die Clubmeisterschaften im Sport- & Golf-Resort Gut Wissmannshof bildeten auch in diesem Spätsommer den sportlichen und emotionalen Höhepunkt der Saison. Gespielt über zwei anspruchsvolle Runden im klassischen Zählspiel auf der Kombination Blau/Gelb, verlangte der Platz den Teilnehmerinnen und Teilnehmern neben technischer Präzision vor allem mentale Stärke und Durchhaltevermögen ab.   Am Ende standen nicht nur hervorragende Scores zu Buche, sondern vor allem große sportliche Momente, fairer Respekt und die Freude über verdiente Titelträger.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-1790673755396_2.jpg\" alt=\"UNSERE CLUBMEISTER 2026\" loading=\"lazy\">\n    <figcaption>UNSERE CLUBMEISTER 2026</figcaption>\n</figure>\n\n<p>Offene Herrenklasse: Frank Wiegand triumphiert souverän<br>In der Königsklasse der Herren demonstrierte Frank Wiegand bereits am ersten Turniertag seine Extraklasse. Mit einer herausragenden 68er-Runde (vier unter Par) legte er den Grundstein für seinen Gesamtsieg. Auch wenn der Finaltag mit einer 79er-Runde fordernder wurde, ließ er mit einem Gesamtscore von 147 Schlägen (+5) nichts mehr anbrennen und sicherte sich hochverdient den Titel des Clubmeisters.   Auf Rang zwei folgte Jörg Bieshaar, der mit einer starken 69 am Samstag furios eröffnet hatte, sich am Sonntag jedoch der Konstanz des Siegers beugen musste (156 Schläge). Das Podium komplettierte Heinz Arend, der mit Runden von 75 und 83 Schlägen (gesamt 158) einen soliden und mannschaftsdienlichen dritten Platz einfuhr.   1. Platz (Clubmeister): Frank Wiegand – 147 Schläge (68 / 79)   2. Platz: Jörg Bieshaar – 156 Schläge (69 / 87)   3. Platz: Heinz Arend – 158 Schläge (75 / 83)</p>\n\n<p>Offene Damenklasse: Katrin Söder behält die Nerven <br>Bei den Damen bewies Katrin Söder bemerkenswerten Kampfgeist. Nach einer 96er-Auftaktrunde fand sie am Finaltag zu gewohnter Sicherheit und verbesserte sich deutlich auf eine starke 87. Mit insgesamt 183 Schlägen belohnte sie sich mit dem verdienten Titel der Clubmeisterin. Den zweiten Platz sicherte sich Tanja Bekel mit zwei kämpferischen Runden und insgesamt 223 Schlägen (111 / 112).   1. Platz (Clubmeisterin): Katrin Söder – 183 Schläge (96 / 87)   2. Platz: Tanja Bekel – 223 Schläge (111 / 112)</p>\n\n<p>Altersklasse 50: Konstanz und packende Duelle</p>\n\n<p>Herren AK 50: Marek Prena setzt sich durch<br>Ein sportlich hochklassiges und enges Duell lieferte sich das Führungstrio der AK 50 Herren. Am Ende setzte sich Marek Prena dank bemerkenswerter Ausgeglichenheit durch: Runden von 78 und 82 Schlägen (160 gesamt) brachten ihm den Titel ein. Dicht auf den Fersen blieb ihm Ronald Fraser, der mit 164 Schlägen (81 / 83) den Silberrang belegte, gefolgt von Jochen Witt, der mit 166 Schlägen (79 / 87) Rang drei sicherte.   1. Platz: Marek Prena – 160 Schläge (78 / 82)   2. Platz: Ronald Fraser – 164 Schläge (81 / 83)   3. Platz: Jochen Witt – 166 Schläge (79 / 87)</p>\n\n<p>Damen AK 50: Olga Schwartz dreht am Finaltag auf<br>In der AK 50 der Damen sorgte Olga Schwartz für die spielentscheidende Wendung: Nach 107 Schlägen am Samstag spielte sie am Sonntag eine beherzte 99er-Schlussrunde und kletterte mit 206 Schlägen an die Spitze des Tableaus. Petra Konermann, die nach Tag eins noch geführt hatte, belegte mit 214 Schlägen Rang zwei, vor Tatjana Muster, die mit 222 Schlägen Dritte wurde.   1. Platz: Olga Schwartz – 206 Schläge (107 / 99)   2. Platz: Petra Konermann – 214 Schläge (103 / 111)   3. Platz: Tatjana Muster – 222 Schläge (106 / 116)</p>\n\n<p>Altersklasse 65: Erfahrung und Millimeterentscheidungen</p>\n\n<p>Herren AK 65: Rainer Wilms triumphiert im Wimpernschlagfinale<br>An Dramatik kaum zu überbieten war die Entscheidung bei den Senioren. Rainer Wilms sicherte sich mit Runden von 88 und 94 Schlägen (182 gesamt) denkbar knapp den Gesamtsieg. Dahinter herrschte absolute Schlaggleichheit: Sowohl Otto Lintze (91 / 93) als auch Hayo Böttcher (87 / 97) beendeten das Turnier mit 184 Schlägen. Gemäß Reglement und Handicap-Wertung ging Platz zwei an Otto Lintze, Hayo Böttcher freute sich über den dritten Rang auf dem Podest.   1. Platz: Rainer Wilms – 182 Schläge (88 / 94)   2. Platz: Otto Lintze – 184 Schläge (91 / 93)   3. Platz: Hayo Böttcher – 184 Schläge (87 / 97)</p>\n\n<p>Damen AK 65: Souveräner Start-Ziel-Sieg für Helga Stahlberg<br>In der Damenkonkurrenz der AK 65 dominierte Helga Stahlberg das Geschehen. Mit Runden von 96 und 101 Schlägen blieb sie als einzige Spielerin unter der 200er-Marke und gewann mit 197 Schlägen souverän. Den zweiten Platz eroberte Angelika Tippelt mit einer geschlossenen Mannschaftsleistung von 203 Schlägen (103 / 100), gefolgt von Dr. Roswitha Jung auf Rang drei (211 Schläge).   1. Platz: Helga Stahlberg – 197 Schläge (96 / 101)   2. Platz: Angelika Tippelt – 203 Schläge (103 / 100)   3. Platz: Dr. Roswitha Jung – 211 Schläge (107 / 104)</p>\n\n<p>Wir gratulieren allen Clubmeisterinnen und Clubmeistern sowie allen Platzierten ganz herzlich zu ihren herausragenden Leistungen und danken allen Teilnehmern für ein stimmungsvolles Meisterschaftswochenende!</p>"
        }
    },
    {
        "id": "news-baerli-cup-clubmeister-2026",
        "status": "published",
        "publishFrom": null,
        "publishUntil": null,
        "category": "turniere",
        "categoryLabel": {
            "de": "Turniere & Events",
            "en": "Tournaments & Events",
            "nl": "Toernooien & Events"
        },
        "featured": false,
        "date": "2026-09-28",
        "image": "assets/news_baerlicup_2026.jpg",
        "imageCaption": {
            "de": "",
            "en": ""
        },
        "cropPosX": 50,
        "cropPosY": 28,
        "cropZoom": 1,
        "title": {
            "de": "Bärli-Cup 2026: Ein Tag, der in Erinnerung bleibt Golf spielen, Gemeinschaft erleben und Gutes tun",
            "en": "Bärli-Cup 2026: Ein Tag, der in Erinnerung bleibt Golf spielen, Gemeinschaft erleben und Gutes tun"
        },
        "teaser": {
            "de": "27. September 2026 | 56 Teilnehmerinnen und Teilnehmer | 3.300 € Spende für das Hospiz Hann. Münden Der Bärli-Cup 2026 war weit mehr als ein Golfturnier. Er war ein Tag voller Herzlichkeit,…",
            "en": "27. September 2026 | 56 Teilnehmerinnen und Teilnehmer | 3.300 € Spende für das Hospiz Hann. Münden Der Bärli-Cup 2026 war weit mehr als ein Golfturnier. Er war ein Tag voller Herzlichkeit,…"
        },
        "author": "Turnierleitung & Vorstand",
        "readTime": "3 Min.",
        "content": {
            "de": "<p>27. September 2026 | 56 Teilnehmerinnen und Teilnehmer | 3.300 € Spende für das Hospiz Hann. Münden</p>\n\n<p>Der Bärli-Cup 2026 war weit mehr als ein Golfturnier. Er war ein Tag voller Herzlichkeit, Gemeinschaft, sportlicher Begeisterung und gelebter Solidarität. Bei traumhaftem Spätsommerwetter trafen sich 56 Teilnehmerinnen und Teilnehmer auf der Anlage des Golfresorts Gut Wissmannshof, um gemeinsam einen unvergesslichen Tag zu erleben und gleichzeitig einen wichtigen Beitrag für einen guten Zweck zu leisten.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_5.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Bereits am Morgen versprach der wolkenlose Himmel beste Voraussetzungen für einen außergewöhnlichen Turniertag. Der Platz präsentierte sich in einem hervorragenden Zustand. Der perfekt gepflegte Golfplatz und die beeindruckende Kulisse des Wissmannshofs sorgten für ideale Bedingungen und begeisterten die Teilnehmer während der gesamten Runde.</p>\n\n<p>Nicht nur die sportlichen Leistungen standen im Mittelpunkt, sondern vor allem die Freude am gemeinsamen Spiel. Über den gesamten Tag hinweg war die positive Stimmung auf dem Platz spürbar. Viele bekannte Gesichter trafen sich wieder, neue Kontakte wurden geknüpft und zahlreiche schöne Gespräche begleiteten die Runde.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_6.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Nach den ersten neun Löchern konnten sich die Spielerinnen und Spieler bei einer hervorragend vorbereiteten Zwischenverpflegung stärken, bevor die zweite Runde in Angriff genommen wurde. Auch am Abend blieben gastronomisch keine Wünsche offen. Das reichhaltige Grillbuffet wurde von den Teilnehmern sehr gelobt und bildete den perfekten Rahmen für den gemeinsamen Ausklang eines langen Golftages.</p>\n\n<p>Ein besonderer Höhepunkt war die abschließende Spendenscheckübergabe zugunsten des Hospizes Hann. Münden. Die Übergabe des Spendenschecks über 3.300 € an Jens Northemann vom Hospiz Hann. Münden war einer der emotionalen Höhepunkte des Tages.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_7.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Der Bärli-Cup hat sich zu mehr als einem Golfturnier entwickelt. Die Verbindung aus sportlichem Wettbewerb, Gemeinschaft und sozialem Engagement macht den besonderen Charakter dieser Veranstaltung aus.</p>\n\n<p>Die Organisatoren bedanken sich herzlich bei allen Teilnehmerinnen und Teilnehmern, Sponsoren, Helferinnen und Helfern, dem Greenkeeping-Team, Frank Wiegand, Nick Reimann sowie dem gesamten Gastronomie-Team des Gut Wissmannshofs. Durch dieses gemeinsame Engagement wurde der Bärli-Cup 2026 zu einem ganz besonderen Ereignis.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_8.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Mit traumhaftem Wetter, bester Stimmung, einem Golfplatz in Top-Zustand und vielen glücklichen Gesichtern bleibt der Bärli-Cup 2026 allen Beteiligten als wunderbarer Tag voller Gemeinschaft, Genuss und sportlicher Freude in Erinnerung.</p>\n\n<p>Fazit<br>Der Bärli-Cup 2026 war ein voller Erfolg: Traumhaftes Wetter, perfekte Platzbedingungen, hervorragende Gastronomie, beste Stimmung und vor allem eine beeindruckende Spendensumme von 3.300 € für das Hospiz Hann. Münden.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_9.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Ein Tag voller Begegnungen, sportlicher Freude und gelebter Menschlichkeit, der allen Beteiligten noch lange in Erinnerung bleiben wird.</p>\n\n<p>Vielen Dank an alle, die diesen besonderen Tag möglich gemacht haben. Wir freuen uns schon heute auf den Bärli-Cup 2027!</p>\n\n<p>Kati & Frank</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_10.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>",
            "en": "<p>27. September 2026 | 56 Teilnehmerinnen und Teilnehmer | 3.300 € Spende für das Hospiz Hann. Münden</p>\n\n<p>Der Bärli-Cup 2026 war weit mehr als ein Golfturnier. Er war ein Tag voller Herzlichkeit, Gemeinschaft, sportlicher Begeisterung und gelebter Solidarität. Bei traumhaftem Spätsommerwetter trafen sich 56 Teilnehmerinnen und Teilnehmer auf der Anlage des Golfresorts Gut Wissmannshof, um gemeinsam einen unvergesslichen Tag zu erleben und gleichzeitig einen wichtigen Beitrag für einen guten Zweck zu leisten.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_11.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Bereits am Morgen versprach der wolkenlose Himmel beste Voraussetzungen für einen außergewöhnlichen Turniertag. Der Platz präsentierte sich in einem hervorragenden Zustand. Der perfekt gepflegte Golfplatz und die beeindruckende Kulisse des Wissmannshofs sorgten für ideale Bedingungen und begeisterten die Teilnehmer während der gesamten Runde.</p>\n\n<p>Nicht nur die sportlichen Leistungen standen im Mittelpunkt, sondern vor allem die Freude am gemeinsamen Spiel. Über den gesamten Tag hinweg war die positive Stimmung auf dem Platz spürbar. Viele bekannte Gesichter trafen sich wieder, neue Kontakte wurden geknüpft und zahlreiche schöne Gespräche begleiteten die Runde.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_12.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Nach den ersten neun Löchern konnten sich die Spielerinnen und Spieler bei einer hervorragend vorbereiteten Zwischenverpflegung stärken, bevor die zweite Runde in Angriff genommen wurde. Auch am Abend blieben gastronomisch keine Wünsche offen. Das reichhaltige Grillbuffet wurde von den Teilnehmern sehr gelobt und bildete den perfekten Rahmen für den gemeinsamen Ausklang eines langen Golftages.</p>\n\n<p>Ein besonderer Höhepunkt war die abschließende Spendenscheckübergabe zugunsten des Hospizes Hann. Münden. Die Übergabe des Spendenschecks über 3.300 € an Jens Northemann vom Hospiz Hann. Münden war einer der emotionalen Höhepunkte des Tages.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_13.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Der Bärli-Cup hat sich zu mehr als einem Golfturnier entwickelt. Die Verbindung aus sportlichem Wettbewerb, Gemeinschaft und sozialem Engagement macht den besonderen Charakter dieser Veranstaltung aus.</p>\n\n<p>Die Organisatoren bedanken sich herzlich bei allen Teilnehmerinnen und Teilnehmern, Sponsoren, Helferinnen und Helfern, dem Greenkeeping-Team, Frank Wiegand, Nick Reimann sowie dem gesamten Gastronomie-Team des Gut Wissmannshofs. Durch dieses gemeinsame Engagement wurde der Bärli-Cup 2026 zu einem ganz besonderen Ereignis.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_14.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Mit traumhaftem Wetter, bester Stimmung, einem Golfplatz in Top-Zustand und vielen glücklichen Gesichtern bleibt der Bärli-Cup 2026 allen Beteiligten als wunderbarer Tag voller Gemeinschaft, Genuss und sportlicher Freude in Erinnerung.</p>\n\n<p>Fazit<br>Der Bärli-Cup 2026 war ein voller Erfolg: Traumhaftes Wetter, perfekte Platzbedingungen, hervorragende Gastronomie, beste Stimmung und vor allem eine beeindruckende Spendensumme von 3.300 € für das Hospiz Hann. Münden.</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_15.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>Ein Tag voller Begegnungen, sportlicher Freude und gelebter Menschlichkeit, der allen Beteiligten noch lange in Erinnerung bleiben wird.</p>\n\n<p>Vielen Dank an alle, die diesen besonderen Tag möglich gemacht haben. Wir freuen uns schon heute auf den Bärli-Cup 2027!</p>\n\n<p>Kati & Frank</p>\n\n<figure class=\"article-figure centered\">\n    <img src=\"assets/news_inline_news-baerli-cup-clubmeister-2026_16.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>"
        }
    },
    {
        "id": "news-quirmbach-2026",
        "status": "published",
        "publishFrom": null,
        "publishUntil": null,
        "category": "golfschule",
        "categoryLabel": {
            "de": "Golfschule",
            "en": "Golf Academy",
            "nl": "Golfacademie"
        },
        "featured": false,
        "date": "2026-09-20",
        "image": "assets/news_quirmbach_2026.jpg",
        "imageCaption": {
            "de": "",
            "en": ""
        },
        "cropPosX": 50,
        "cropPosY": 40,
        "cropZoom": 1,
        "title": {
            "de": "Stefan Quirmbach startet bei uns als „Signature Pro“",
            "en": "Stefan Quirmbach startet bei uns als „Signature Pro“"
        },
        "teaser": {
            "de": "Liebe Mitglieder, schon heute arbeiten wir an Vorhaben, die Euren Besuch auf Gut Wissmannshof im kommenden Jahr abwechslungsreicher machen werden. Dazu gehört der vollständige Ausbau des…",
            "en": "Liebe Mitglieder, schon heute arbeiten wir an Vorhaben, die Euren Besuch auf Gut Wissmannshof im kommenden Jahr abwechslungsreicher machen werden. Dazu gehört der vollständige Ausbau des…"
        },
        "author": "SC",
        "readTime": "3 Min.",
        "content": {
            "de": "<p>Liebe Mitglieder,</p>\n\n<p>schon heute arbeiten wir an Vorhaben, die Euren Besuch auf Gut Wissmannshof im kommenden Jahr abwechslungsreicher machen werden. Dazu gehört der vollständige Ausbau des Canyon-Kurses — und einige Ergänzungen, mit denen wir Euch zu gegebener Zeit gern überraschen möchten.</p>\n\n<p>Auch unsere Golfschule richten wir dafür neu aus. Bereits jetzt zeichnet sich ab, dass wir Euch ab 2027 neue Formate anbieten können: Themenkurse zum langen Spiel, zum Bunker oder zum Putten, Themeneinheiten direkt auf dem Platz, flexiblere Zeitfenster für Euer Einzeltraining — und neue Turnierformate stehen ebenfalls in unseren Überlegungen.</p>\n\n<p>Das Ziel dahinter ist einfach: Dass Ihr Euer Spiel Stück für Stück verbessert und weniger Schläge auf Eurer Scorekarte stehen habt.</p>\n\n<p>Das vollständige Golfschulkonzept 2027 stellen wir Euch vor, sobald die laufenden Gespräche abgeschlossen sind. Eine maßgebliche Entscheidung können wir Euch jedoch heute bereits mitteilen: Ab Beginn des Jahres 2027 wird es auf unserer Anlage eine besondere sportliche Handschrift geben — Stefan Quirmbach wird als „Signature Pro“ im Sport- und Golf-Resort Gut Wissmannshof tätig sein.</p>\n\n<p>Den meisten von Euch dürfte sein Name vertraut sein. Stefan Quirmbach hat den deutschen Golfsport über Jahrzehnte mitgeprägt — als Präsident der PGA of Germany von 2000 bis 2021, damit als am längsten amtierender Präsident in der Geschichte des Verbandes. Seit 2021 ist er dessen Ehrenpräsident. Er ist Master Professional und Health Professional der PGA of Germany, seit 1996 Five-Star Professional der PGA of Europe und wurde 2022 als erstes deutsches PGA-Mitglied mit der renommierten Christer Lindberg Bowl ausgezeichnet.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-quirmbach-2026_17.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>In den vergangenen 23 Jahren hat Stefan Quirmbach seine eigene Golfschule im Hardenberg Golfresort geleitet; davor haben seine Frau Katharina und er das Golfresort Semlin am See im Namen von drei Investoren aufgebaut.</p>\n\n<p>Was bedeutet „Signature Pro“?<br>Stefan Quirmbach übernimmt bei uns keine Leitungsfunktion in der Golfschule. Er arbeitet eigenständig und in eigener Verantwortung und wird dabei einen Kundenkreis betreuen, den er aus dem gesamten Bundesgebiet mit nach Gut Wissmannshof bringt.</p>\n\n<p>Sein Training ist von hohem technischen Anspruch geprägt und wird durch moderne Systeme zur Bewegungs- und Ballfluganalyse unterstützt. Auf dem Wissmannshof wird er Einzelunterricht sowie ausgewählte Spezialkurse anbieten und parallel dazu auch weiterhin seine Trainingsreisen durchführen. Informationen zu seinem Angebot auf dem Wissmannshof findet Ihr ab Dezember auf www.stefanquirmbach.de.</p>\n\n<p>Für Euch bedeutet das: Auch Ihr könnt Stefan Quirmbach zukünftig hier auf dem Wissmannshof für Euer eigenes Training buchen. Dieses Angebot ergänzt das bestehende Trainingsangebot unserer Anlage.</p>\n\n<p>Unsere Golfschule:<br>Was Ihr an unserer Golfschule schätzt, bleibt Euch selbstverständlich erhalten. Sie bleibt Eure erste Adresse für den laufenden Unterrichtsbetrieb — und wir bauen sie aus. Neben Daniel Wünsche wird Euch künftig auch ein Junior Pro zur Verfügung stehen. Damit können wir das Angebot für Mitglieder und Gäste deutlich erweitern und verschiedene Einstiegsangebote für alle, die neu zum Golf kommen oder nach längerer Pause wieder einsteigen, ermöglichen.</p>\n\n<p>Für Eure Trainingsplanung gilt wie gewohnt: Die verfügbaren Trainerzeiten der Golfschule findet Ihr im Timetable in PC CADDIE — dort könnt Ihr Eure Unterrichtsstunden direkt buchen.</p>\n\n<p>Wir freuen uns auf das Jahr 2027 und darauf, gemeinsam mit Euch die nächsten sportlichen Schritte auf dem Wissmannshof zu gehen.</p>\n\n<p>Ihr Team vom Sport- & Golf-Resort Gut Wissmannshof</p>",
            "en": "<p>Liebe Mitglieder,</p>\n\n<p>schon heute arbeiten wir an Vorhaben, die Euren Besuch auf Gut Wissmannshof im kommenden Jahr abwechslungsreicher machen werden. Dazu gehört der vollständige Ausbau des Canyon-Kurses — und einige Ergänzungen, mit denen wir Euch zu gegebener Zeit gern überraschen möchten.</p>\n\n<p>Auch unsere Golfschule richten wir dafür neu aus. Bereits jetzt zeichnet sich ab, dass wir Euch ab 2027 neue Formate anbieten können: Themenkurse zum langen Spiel, zum Bunker oder zum Putten, Themeneinheiten direkt auf dem Platz, flexiblere Zeitfenster für Euer Einzeltraining — und neue Turnierformate stehen ebenfalls in unseren Überlegungen.</p>\n\n<p>Das Ziel dahinter ist einfach: Dass Ihr Euer Spiel Stück für Stück verbessert und weniger Schläge auf Eurer Scorekarte stehen habt.</p>\n\n<p>Das vollständige Golfschulkonzept 2027 stellen wir Euch vor, sobald die laufenden Gespräche abgeschlossen sind. Eine maßgebliche Entscheidung können wir Euch jedoch heute bereits mitteilen: Ab Beginn des Jahres 2027 wird es auf unserer Anlage eine besondere sportliche Handschrift geben — Stefan Quirmbach wird als „Signature Pro“ im Sport- und Golf-Resort Gut Wissmannshof tätig sein.</p>\n\n<p>Den meisten von Euch dürfte sein Name vertraut sein. Stefan Quirmbach hat den deutschen Golfsport über Jahrzehnte mitgeprägt — als Präsident der PGA of Germany von 2000 bis 2021, damit als am längsten amtierender Präsident in der Geschichte des Verbandes. Seit 2021 ist er dessen Ehrenpräsident. Er ist Master Professional und Health Professional der PGA of Germany, seit 1996 Five-Star Professional der PGA of Europe und wurde 2022 als erstes deutsches PGA-Mitglied mit der renommierten Christer Lindberg Bowl ausgezeichnet.</p>\n\n<figure class=\"article-figure full-width\">\n    <img src=\"assets/news_inline_news-quirmbach-2026_18.jpg\" alt=\"Gut Wissmannshof Impression\" loading=\"lazy\">\n</figure>\n\n<p>In den vergangenen 23 Jahren hat Stefan Quirmbach seine eigene Golfschule im Hardenberg Golfresort geleitet; davor haben seine Frau Katharina und er das Golfresort Semlin am See im Namen von drei Investoren aufgebaut.</p>\n\n<p>Was bedeutet „Signature Pro“?<br>Stefan Quirmbach übernimmt bei uns keine Leitungsfunktion in der Golfschule. Er arbeitet eigenständig und in eigener Verantwortung und wird dabei einen Kundenkreis betreuen, den er aus dem gesamten Bundesgebiet mit nach Gut Wissmannshof bringt.</p>\n\n<p>Sein Training ist von hohem technischen Anspruch geprägt und wird durch moderne Systeme zur Bewegungs- und Ballfluganalyse unterstützt. Auf dem Wissmannshof wird er Einzelunterricht sowie ausgewählte Spezialkurse anbieten und parallel dazu auch weiterhin seine Trainingsreisen durchführen. Informationen zu seinem Angebot auf dem Wissmannshof findet Ihr ab Dezember auf www.stefanquirmbach.de.</p>\n\n<p>Für Euch bedeutet das: Auch Ihr könnt Stefan Quirmbach zukünftig hier auf dem Wissmannshof für Euer eigenes Training buchen. Dieses Angebot ergänzt das bestehende Trainingsangebot unserer Anlage.</p>\n\n<p>Unsere Golfschule:<br>Was Ihr an unserer Golfschule schätzt, bleibt Euch selbstverständlich erhalten. Sie bleibt Eure erste Adresse für den laufenden Unterrichtsbetrieb — und wir bauen sie aus. Neben Daniel Wünsche wird Euch künftig auch ein Junior Pro zur Verfügung stehen. Damit können wir das Angebot für Mitglieder und Gäste deutlich erweitern und verschiedene Einstiegsangebote für alle, die neu zum Golf kommen oder nach längerer Pause wieder einsteigen, ermöglichen.</p>\n\n<p>Für Eure Trainingsplanung gilt wie gewohnt: Die verfügbaren Trainerzeiten der Golfschule findet Ihr im Timetable in PC CADDIE — dort könnt Ihr Eure Unterrichtsstunden direkt buchen.</p>\n\n<p>Wir freuen uns auf das Jahr 2027 und darauf, gemeinsam mit Euch die nächsten sportlichen Schritte auf dem Wissmannshof zu gehen.</p>\n\n<p>Ihr Team vom Sport- & Golf-Resort Gut Wissmannshof</p>"
        }
    }
];

// Storage key
const NEWS_STORAGE_KEY = 'sgr_resort_news_v6';
const NEWS_DELETED_KEY = 'sgr_resort_news_deleted_v6';
const LEGACY_STORAGE_KEYS = ['sgr_resort_news', 'sgr_resort_news_v2', 'sgr_resort_news_v3', 'sgr_resort_news_v4', 'sgr_resort_news_v5', 'sgr_resort_news_deleted_v5'];
const OBSOLETE_IDS = new Set(['news-001', 'news-002', 'news-003', 'news-004', 'news-005', 'news-006', 'news-oktoberfest-2026']);

/**
 * News Repository API
 * Synchronous local access with async server sync, automatic cleanup of obsolete mock items,
 * and JSON persistence.
 */
const NewsRepository = {
    _cached: null,

    /**
     * Cleanse a news array from deprecated mock entries
     */
    _sanitize: function(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(item => item && item.id && !OBSOLETE_IDS.has(item.id));
    },

    getAll: function() {
        if (this._cached && Array.isArray(this._cached) && this._cached.length > 0) {
            return this._cached;
        }

        // Clean legacy storage keys
        try {
            LEGACY_STORAGE_KEYS.forEach(k => localStorage.removeItem(k));
        } catch (e) {}

        let deletedIds = new Set();
        try {
            const delStr = localStorage.getItem(NEWS_DELETED_KEY);
            if (delStr) {
                const parsed = JSON.parse(delStr);
                if (Array.isArray(parsed)) deletedIds = new Set(parsed);
            }
        } catch (e) {}

        // Try primary key
        try {
            const stored = localStorage.getItem(NEWS_STORAGE_KEY);
            if (stored !== null) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    const clean = this._sanitize(parsed).filter(i => !deletedIds.has(i.id));
                    if (clean.length > 0) {
                        this._cached = clean;
                        return clean;
                    }
                }
            }
        } catch (e) {
            console.warn('Could not read news from localStorage:', e);
        }

        const fallback = DEFAULT_NEWS.filter(i => !deletedIds.has(i.id));
        this._cached = fallback;
        try {
            localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(fallback));
        } catch (e) {}

        return fallback;
    },

    /**
     * Attempts to fetch the latest authentic news dataset from data/news.json or api/news.php
     * Performs an intelligent merge: server updates override stale local articles, while keeping local drafts.
     */
    syncFromServer: async function() {
        const endpoints = ['https://infoboard.wissmannshof.golf/api/infoscreen/news?format=articles', 'data/news.json', '/data/news.json', './data/news.json', 'api/news.php'];
        
        let deletedIds = new Set();
        try {
            const delStr = localStorage.getItem(NEWS_DELETED_KEY);
            if (delStr) {
                const parsed = JSON.parse(delStr);
                if (Array.isArray(parsed)) deletedIds = new Set(parsed);
            }
        } catch (e) {}

        for (const url of endpoints) {
            try {
                const sep = url.includes('?') ? '&' : '?';
                const resp = await fetch(url + sep + 't=' + Date.now(), { cache: 'no-store' });
                if (resp.ok) {
                    const data = await resp.json();
                    if (Array.isArray(data) && data.length > 0) {
                        const cleanServerData = this._sanitize(data).filter(i => !deletedIds.has(i.id));
                        if (cleanServerData.length > 0) {
                            const localArticles = this.getAll();
                            const merged = [...localArticles];

                            cleanServerData.forEach(serverItem => {
                                if (deletedIds.has(serverItem.id)) return;
                                const existingIndex = merged.findIndex(i => i.id === serverItem.id);
                                if (existingIndex >= 0) {
                                    merged[existingIndex] = serverItem;
                                } else {
                                    merged.push(serverItem);
                                }
                            });

                            this._cached = merged;
                            try {
                                localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(merged));
                            } catch (e) {}
                            return merged;
                        }
                    }
                }
            } catch (err) {}
        }

        // Return current local articles (localStorage takes precedence over static fallbacks)
        return this.getAll();
    },

    saveAll: function(newsList) {
        if (!Array.isArray(newsList)) return false;
        const cleanList = this._sanitize(newsList);
        this._cached = cleanList;
        try {
            localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(cleanList));
            window.dispatchEvent(new CustomEvent('sgr_news_updated', { detail: cleanList }));
        } catch (e) {
            console.error('Failed to save news to localStorage:', e);
        }

        // Asynchronously push to server API and GitHub Cloud Sync
        this.pushToServerSync(cleanList);

        return true;
    },

    /**
     * Push news dataset to central server and GitHub repository automatically
     */
    pushToServerSync: async function(cleanList) {
        const list = cleanList || this.getAll();
        let serverSaved = false;
        let githubSaved = false;

        let ghToken = '';
        try {
            ghToken = (localStorage.getItem('sgr_gh_token') || sessionStorage.getItem('sgr_gh_token') || '')
                .trim()
                .replace(/[^\x20-\x7E]/g, '');
        } catch (e) {}

        // 1. Central SGR Cloud Backend Sync (infoboard.wissmannshof.golf) - immune to browser CORS / Adblockers
        try {
            const centralRes = await fetch('https://infoboard.wissmannshof.golf/api/infoscreen/news', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ articles: list, ghToken: ghToken })
            });
            if (centralRes.ok) {
                const centralJson = await centralRes.json().catch(() => null);
                if (centralJson && centralJson.success) {
                    serverSaved = true;
                    if (centralJson.githubSynced) {
                        githubSaved = true;
                    }
                    console.log('✅ News synchronized via central SGR Server (infoboard.wissmannshof.golf)');
                }
            }
        } catch (e) {
            console.warn('Central SGR sync notice:', e);
        }

        // 2. Local PHP API fallback (if server supports PHP)
        try {
            const phpRes = await fetch('api/news.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(list)
            });
            if (phpRes.ok) {
                const resJson = await phpRes.json().catch(() => null);
                if (resJson && resJson.success) {
                    serverSaved = true;
                    console.log('✅ News synchronized with PHP storage (data/news.json)');
                }
            }
        } catch (e) {}

        // If already synced to GitHub via central server, finish immediately with success
        if (githubSaved) {
            window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { count: list.length, via: 'server+github' } }));
            return { success: true, via: 'server+github' };
        }

        // 3. Direct GitHub Cloud Sync (if token present and not yet synced by server)
        if (!ghToken) {
            if (serverSaved) {
                window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { count: list.length, via: 'server' } }));
                return { success: true, via: 'server' };
            }
            window.dispatchEvent(new CustomEvent('sgr_server_sync_missing_token'));
            return { success: false, reason: 'missing_token' };
        }

        try {
            const repo = 'WIL-AI/sgr-adventure-golf';
            const path = 'data/news.json';
            const branch = 'master';
            const getUrl = `https://api.github.com/repos/${repo}/contents/${path}?ref=${branch}&_t=${Date.now()}`;
            const putUrl = `https://api.github.com/repos/${repo}/contents/${path}`;

            const fetchLatestSha = async () => {
                const getRes = await fetch(`${getUrl}&_r=${Math.random()}`, {
                    headers: {
                        'Authorization': `Bearer ${ghToken}`,
                        'Accept': 'application/vnd.github.v3+json'
                    }
                });
                if (getRes.ok) {
                    const fileData = await getRes.json();
                    return fileData.sha || null;
                }
                return null;
            };

            let sha = await fetchLatestSha();

            const contentStr = JSON.stringify(list, null, 2);
            const encodedContent = btoa(encodeURIComponent(contentStr).replace(/%([0-9A-F]{2})/g, function(match, p1) {
                return String.fromCharCode('0x' + p1);
            }));

            let putRes = await fetch(putUrl, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${ghToken}`,
                    'Accept': 'application/vnd.github.v3+json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: `content(news): update articles (${list.length} items) [via Admin Studio]`,
                    content: encodedContent,
                    sha: sha || undefined,
                    branch: branch
                })
            });

            if (putRes.status === 409) {
                sha = await fetchLatestSha();
                putRes = await fetch(putUrl, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${ghToken}`,
                        'Accept': 'application/vnd.github.v3+json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: `content(news): update articles (${list.length} items) [via Admin Studio]`,
                        content: encodedContent,
                        sha: sha || undefined,
                        branch: branch
                    })
                });
            }

            if (putRes.ok) {
                console.log('🚀 Successfully committed and pushed news directly to GitHub master');
                window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { count: list.length } }));
                return { success: true };
            } else {
                if (serverSaved) {
                    window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { count: list.length, via: 'server' } }));
                    return { success: true, via: 'server' };
                }
                const err = await putRes.json().catch(() => ({}));
                const errMsg = err.message || `HTTP ${putRes.status}`;
                console.warn('GitHub commit response error:', errMsg);
                window.dispatchEvent(new CustomEvent('sgr_server_sync_error', { detail: { error: errMsg } }));
                return { success: false, error: errMsg };
            }
        } catch (err) {
            if (serverSaved) {
                window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { count: list.length, via: 'server' } }));
                return { success: true, via: 'server' };
            }
            console.warn('GitHub push error:', err);
            window.dispatchEvent(new CustomEvent('sgr_server_sync_error', { detail: { error: err.message } }));
            return { success: false, error: err.message };
        }
    },

    getById: function(id) {
        const list = this.getAll();
        return list.find(item => item.id === id) || null;
    },

    saveItem: function(item) {
        try {
            const delStr = localStorage.getItem(NEWS_DELETED_KEY);
            if (delStr) {
                let delList = JSON.parse(delStr);
                if (Array.isArray(delList) && delList.includes(item.id)) {
                    delList = delList.filter(id => id !== item.id);
                    localStorage.setItem(NEWS_DELETED_KEY, JSON.stringify(delList));
                }
            }
        } catch (e) {}

        const list = [...this.getAll()];
        const index = list.findIndex(n => n.id === item.id);
        if (index >= 0) {
            list[index] = item;
        } else {
            list.unshift(item); // New items to the top
        }
        this.saveAll(list);
        return item;
    },

    deleteItem: function(id) {
        const list = this.getAll();
        const filtered = list.filter(item => item.id !== id);
        
        try {
            const delStr = localStorage.getItem(NEWS_DELETED_KEY);
            const delList = delStr ? JSON.parse(delStr) : [];
            if (!delList.includes(id)) {
                delList.push(id);
                localStorage.setItem(NEWS_DELETED_KEY, JSON.stringify(delList));
            }
        } catch (e) {}

        this.saveAll(filtered);
        return filtered;
    },

    resetToDefault: function() {
        this.saveAll(DEFAULT_NEWS);
        return DEFAULT_NEWS;
    },

    getPresets: function() {
        return NEWS_IMAGE_PRESETS;
    },

    /**
     * Import JSON string or array, merge/overwrite and persist.
     */
    importData: function(data, overwrite = true) {
        let items = data;
        if (typeof data === 'string') {
            try {
                items = JSON.parse(data);
            } catch (e) {
                throw new Error('Ungültiges JSON-Format: ' + e.message);
            }
        }
        if (!Array.isArray(items)) {
            throw new Error('Import-Daten müssen ein Array von News-Artikeln sein.');
        }

        const sanitized = this._sanitize(items);
        let result;
        if (overwrite) {
            result = sanitized;
        } else {
            const current = this.getAll();
            const existingIds = new Set(current.map(i => i.id));
            const newItems = sanitized.filter(i => !existingIds.has(i.id));
            result = [...newItems, ...current];
        }

        this.saveAll(result);
        return result;
    }
};

// Export to window for browser usage
window.NewsRepository = NewsRepository;
window.DEFAULT_NEWS = DEFAULT_NEWS;
window.NEWS_IMAGE_PRESETS = NEWS_IMAGE_PRESETS;
