/* ==========================================================================
 Sport- und Golf-Resort Gut Wissmannshof - Gäste-Info Landing Page JS
 Interactive Logic, Bilingual Translation Engine (DE / EN) & Form Handler
 ========================================================================== */

// Bilingual Translation Dictionary
const translations = {
 de: {
 navGreenfee: "Greenfee & Tarife",
 navAbos: "5+1 Abos",
 navEquipment: "Carts & Verleih",
 navAdventure: "Kurse & Adventure",
 navKnigge: "Gast-Knigge",
 navHotel: "Hotel & Genuss",
 navBtnBooking: "Startzeit buchen",

 tagMap: "Lage &amp; Anreise",
        mapHeading: "Schnelle Anfahrt zum Gut Wissmannshof",
        mapSub: "Im malerischen Dreiländereck Hessen, Niedersachsen und Thüringen – nur ca. 15 Minuten von Kassel und wenige Fahrminuten von der A7 entfernt.",
        mapCardTitle: "Ihr Weg zu uns",
        navAlertTitle: "Wichtiger Navigationshinweis:",
        navAlertText: "Für eine stets korrekte und direkte Zielführung geben Sie in Ihr Navigationsgerät bitte immer die vollständige Adresse mit der Straße <strong>„Wissmannshof 1“ (in 34355 Staufenberg)</strong> ein.",
        tip1Title: "Über die Autobahn A7:",
        tip1Desc: "Ausfahrt Kassel-Nord oder Hedemünden / Hann. Münden – von dort bequem ausgeschildert.",
        tip2Title: "Kostenfreie Parkplätze &amp; E-Ladestationen:",
        tip2Desc: "Großzügige Parkmöglichkeiten direkt am Clubhaus und Resorthotel vorhanden.",
        btnGoogleRoute: "Schnelle Route mit Google Maps berechnen ↗",
        heroBadge: "Gäste & Besucher herzlich willkommen",
 heroTitle: "Informationen für <span class=\"hero-gold-text\">unsere Gäste.</span>",
 heroLead: "18-Loch Resort Course, moderne E-Carts, großzügige Übungsbereiche & herzliche Gastfreundschaft direkt am Resorthotel.",
 btnHeroBook: "Startzeit anfragen & reservieren",
 btnHeroPrices: "Greenfee & Preise im Überblick ↓",

 trust1Title: "18-Loch Resort Course",
 trust1Sub: "Kurs Blau-Gelb · Ganzjährig bespielbar",
 trust2Title: "Moderne E-Cart Flotte",
 trust2Sub: "9-Loch, 18-Loch & exklusive VIP-Carts",
 trust3Title: "Early Bird & Sundowner ab 80 €",
 trust3Sub: "Früh morgens & am späten Nachmittag",
 trust4Title: "Vom Zimmer aufs Fairway",
 trust4Sub: "Hotel & Gastronomie direkt am Platz",

 tagMap: "Lage &amp; Anreise",
        mapHeading: "Schnelle Anfahrt zum Gut Wissmannshof",
        mapSub: "Im malerischen Dreiländereck Hessen, Niedersachsen und Thüringen – nur ca. 15 Minuten von Kassel und wenige Fahrminuten von der A7 entfernt.",
        mapCardTitle: "Ihr Weg zu uns",
        navAlertTitle: "Wichtiger Navigationshinweis:",
        navAlertText: "Für eine stets korrekte und direkte Zielführung geben Sie in Ihr Navigationsgerät bitte immer die vollständige Adresse mit der Straße <strong>„Wissmannshof 1“ (in 34355 Staufenberg)</strong> ein.",
        tip1Title: "Über die Autobahn A7:",
        tip1Desc: "Ausfahrt Kassel-Nord oder Hedemünden / Hann. Münden – von dort bequem ausgeschildert.",
        tip2Title: "Kostenfreie Parkplätze &amp; E-Ladestationen:",
        tip2Desc: "Großzügige Parkmöglichkeiten direkt am Clubhaus und Resorthotel vorhanden.",
        btnGoogleRoute: "Schnelle Route mit Google Maps berechnen ↗",
        tagGreenfee: "Transparente Spielgebühren",
 greenfeeHeading: "Greenfee im Überblick",
 greenfeeSub: "Wählen Sie Ihre ideale Runde auf Gut Wissmannshof. Alle Greenfee-Preise verstehen sich inklusive Nutzung sämtlicher Übungsanlagen und gesetzlicher Mehrwertsteuer.",

 badge18L: "Top-Erlebnis",
 card18Title: "18-Loch Resort-Runde",
 card18Course: "Kurs Blau-Gelb",
 card18Desc: "Die volle Distanz: Atemberaubende Aussichten, anspruchsvolle Grüns und gepflegte Fairways.",
 rowWeekday: "Montag – Freitag <small>(werktags)</small>",
 rowWeekend: "Samstag, Sonntag & Feiertage",
 rowSundowner: "Early Bird & Sundowner",
 rowSundownerSub: "Morgens bis 09:00 Uhr & abends ab 17:00 Uhr (Randzeiten)",
 btnBook18: "18-Loch Startzeit buchen",

 gfPbEyebrow: "GREENFEE · 18 LOCH CHAMPIONSHIP",
 gfPbTitle: "Ihr Greenfee",
 gfPbDayLabel: "SPIELTAG",
 gfPbDayWeekday: "Montag – Freitag",
 gfPbDayWeekend: "Wochenende & Feiertag",
 gfPbDayWeekdaySub: "Montag bis Freitag",
 gfPbDayWeekendSub: "Wochenende/Feiertag",
 gfPbHolesLabel: "18 Loch",
 gfPbInfoToggle: "Online, Partnerkarte oder Hotel?",
 gfPbListLabel: "LISTENPREIS",
 gfPbListBadge: "Nur Berechnungsbasis",
 gfPbListNote: "Nur darstellende Basis für Partnerkarten (z. B. Golfamore) – kein regulärer Buchungspreis",
 gfPbTariffDirect: "Direktpreis",
 gfPbTariffDirectDesc: "Bei Buchung direkt im Resort",
 gfPbTariffOnline: "Online-Buchung",
 gfPbTariffOnlineDesc: "20 % auf den Direktpreis, mind. 14 Tage im Voraus gebucht",
 gfPbTariffPartner: "Partnerkarte (z. B. Golfamore)",
 gfPbTariffPartnerDescTpl: "50 % auf den Listenpreis von {listPrice} €",
 gfPbTariffHotel: "Hotelgast",
 gfPbTariffHotelDesc: "Während Ihres Aufenthalts im Hotel Gut Wissmannshof",
 gfPbFootnote: "Tarife sind nicht miteinander kombinierbar. Der Listenpreis dient ausschließlich darstellend als Berechnungsbasis für Partnerkarten (z. B. Golfamore). Partnerkarte oder Hotelbuchung bitte bei der Buchung angeben und am Check-in vorlegen.",
 gfPbCta: "Startzeit buchen",
 gfPbFooterNote: "Preise pro Person inkl. MwSt. · Fragen?",
 gfPbSelectedPrefix: "Gewählter 18-Loch Tarif:",
 gfPb9Eyebrow: "GREENFEE · 9 LOCH RESORT",
 gfPb9HolesLabel: "9 Loch",
 gfPb9CourseNote: "Kurs nach Verfügbarkeit",
 gfPb9Info: "Perfekt nach Feierabend oder für den kurzen Golfausflug. Inklusive Nutzung von Driving Range & Kurzspielbereich vor der Runde.",
 gfPb9SelectedPrefix: "Gewählte 9-Loch Runde:",
 gfPbCanyonEyebrow: "GREENFEE · 6-LOCH ACADEMY",
 gfPbCanyonDayBar: "Täglich (Mo – So & Feiertage)",
 gfPbCanyonSub: "Tages-Spielrecht · Kein Handicap erforderlich",
 gfPbCanyonSoon: "In Kürze 9 Loch verfügbar!",
 gfPbCanyonInfo: "Ideal zum Einspielen, für Einsteiger ohne festes Handicap oder Kurzspieltraining – perfekt kombinierbar mit einer Trainerstunde.",

 card9Title: "9-Loch Golfrunde",
 card9Course: "Kurs nach Verfügbarkeit",
 card9Desc: "Perfekt für die entspannte Runde nach Feierabend oder den schnellen Golfausflug.",
 row9Info: "Inklusive Nutzung von Driving Range & Kurzspielbereich vor der Runde.",
 btnBook9: "9-Loch Startzeit buchen",

 cardCanyonTitle: "Canyon Academy Kurs",
 cardCanyonCourse: "6-Loch Academy Bahnen <small style=\"display:block; font-size:0.8rem; color:var(--color-gold); font-weight:700; margin-top:3px;\">(In Kürze 9 Loch verfügbar!)</small>",
 cardCanyonDesc: "Ideal zum schnellen Einspielen, für Einsteiger ohne festes Handicap oder konzentriertes Kurzspieltraining. In Kürze stehen Ihnen hier 9 anspruchsvolle Loch zur Verfügung!",
 rowCanyonDaily: "Tages-Spielrecht Canyon Academy Kurs",
 rowCanyonInfo: "Kein Handicap erforderlich. Perfekt kombinierbar mit einer Trainerstunde bei unseren Golf-Professionals.",
 btnBookCanyon: "Canyon Academy Kurs anfragen",

 tagAbos: "Vielspieler-Vorteil",
 abosHeading: "18-Loch & 9-Loch Abos (5 plus 1)",
 abosSub: "6 Runden spielen, nur 5 zahlen! Unsere beliebten 5+1 Abokarten sind ideal für regelmäßige Gäste, Urlauber und Partner.",
 badge5plus1: "5 + 1 Gratis",
 abo18Title: "18-Loch Abo (6 Runden)",
 abo18Desc: "Volle 18-Loch Runden auf dem 18-Loch Resort Course mit echtem Preisvorteil.",
 aboWeekday: "Wochentags (Mo.–Fr.)",
 aboAllDays: "Alle Tage inkl. Wochenende",
 abo18SaveWk: "(Sie sparen 100 €!)",
 abo18SaveAll: "(Sie sparen 110 €!)",
 btnAbo18: "18-Loch Abo anfragen",

 abo9Title: "9-Loch Abo (6 Runden)",
 abo9Desc: "6 flexible 9-Loch Runden für schnelle Runden unter der Woche oder am Wochenende.",
 abo9SaveWk: "(Sie sparen 60 €!)",
 abo9SaveAll: "(Sie sparen 70 €!)",
 btnAbo9: "9-Loch Abo anfragen",
 aboPb18Eyebrow: "5 + 1 ABO · 18 LOCH CHAMPIONSHIP",
 aboPb9Eyebrow: "5 + 1 ABO · 9 LOCH RESORT",
 aboPbDaysLabel: "GÜLTIGKEIT",
 aboPbFooterNote: "Preise inkl. MwSt. · Fragen?",
 aboPbSaveTpl: "Sie sparen {save}!",
 aboPb18SubTpl: "6 Runden à 18 Loch · rechnerisch {perRound} / Runde · {dayLabel}",
 aboPb9SubTpl: "6 Runden à 9 Loch · rechnerisch {perRound} / Runde · {dayLabel}",
 aboPb18SelectedPrefix: "Gewähltes 18-Loch Abo (5+1):",
 aboPb9SelectedPrefix: "Gewähltes 9-Loch Abo (5+1):",

 tagEquipment: "Komfort auf der Runde",
 equipHeading: "E-Carts, Trolleys & Leihschläger",
 equipSub: "Genießen Sie Ihre Runde mit maximalem Fahrkomfort oder leihen Sie sich spontan hochwertiges Equipment vor Ort.",
 equipCartTitle: "E-Carts (Golfcars)",
 equipCartDesc: "Moderne Flotte für entspanntes Fahren durch die hügelige Landschaft.",
 cart9: "9-Loch E-Cart",
 cart18Reg: "18-Loch E-Cart <small>(Hotelgäste & reg. Greenfee)</small>",
 cart18Spec: "18-Loch E-Cart <small>(bei Sonderkonditionen)</small>",
 cartVIP: "18-Loch VIP-Cart",
 cartHint: "Tipp: E-Carts bitte rechtzeitig vorab reservieren!",

 equipETrolleyTitle: "Elektro-Trolleys",
 equipETrolleyDesc: "Müheloses Gehen: Kraftvolle E-Trolleys für die gesamte 18-Loch-Runde.",
 per18Round: "pro 18-Loch Runde",
 eTrolleyExtra: "Inkl. voll geladenem Akku und einfacher Geschwindigkeitsregelung.",

 equipPullTitle: "Zieh-Trolleys",
 equipPullDesc: "Stabile, leichtgängige Zieh-Trolleys für Ihr eigenes Golfbag.",
 perDayRound: "pro Tag / Runde",
 pullExtra: "Jederzeit spontan im Clubsekretariat oder am Start erhältlich.",

 equipClubsTitle: "Leihschläger-Set",
 equipClubsDesc: "Vollständiges Markenset für Damen oder Herren inklusive Ziehtrolley.",
 completeSetSub: "Komplettset inkl. Trolley",
 clubsExtra: "Rechts- und Linkshand-Sets für Gäste und Einsteiger verfügbar.",

 tagAdv: "Freizeitspaß für jedermann",
 advTitle: "Adventure Golf Wissmannshof",
 advDesc: "18 spektakuläre Kunstrasenbahnen im Piraten- und Abenteuer-Design! Mit Bunkern, Findlingen, Wasserhindernissen und Brücken – der perfekte Familienspaß direkt am Resort.",
 advAdult: "Erwachsene",
 advKid: "Kinder (bis 12 Jahre)",
 advNote: "Automatische Schläger- und Ballausgabe vor Ort am Ticketautomaten (täglich 07:00 – 21:00 Uhr bespielbar, tageslichtabhängig bis Einbruch der Dunkelheit; eine Platzbeleuchtung ist für die Zukunft in Planung). 10er-, 20er- und Familienkarten verfügbar.",
 btnAdvPage: "Zur Adventure Golf Infoseite ↗",

 tagKnigge: "Gut zu wissen",
 kniggeHeading: "Wichtige Infos für Ihren Spieltag",
 kniggeSub: "Wir möchten, dass Ihr Aufenthalt bei uns rundum gelungen und entspannt ist. Hier finden Sie die wichtigsten Hinweise im Überblick.",
 knigge1Title: "Voraussetzungen",
 knigge1Desc: "Für den 18-Loch Resort Course ist ein DGV- bzw. internationaler Vorgabennachweis (Hcp 54 bzw. Platzreife) erforderlich. Der Canyon Academy Kurs kann auch ohne Handicap gespielt werden.",
 knigge2Title: "Dresscode & Spikes",
 knigge2Desc: "Wir bitten um angemessene Golfbekleidung (Softspikes oder Noppenschuhe). Jeans, trägerlose Tops oder Trainingskleidung sind auf dem Platz nicht gestattet.",
 knigge3Title: "Hunde auf der Runde",
 knigge3Desc: "Gut erzogene Hunde sind an der kurzen Leine auf unseren Runden herzlich willkommen. Bitte führen Sie Kotbeutel mit und nehmen Sie Rücksicht auf Mitspieler.",
 knigge4Title: "Startzeiten & Check-in",
 knigge4Desc: "Bitte checken Sie mindestens 15 Minuten vor Ihrer gebuchten Abschlagszeit im Clubsekretariat ein. So bleibt genügend Zeit zum Aufwärmen auf der Range.",

 tagStay: "Stay & Play",
 hotelHeading: "Hotel & Golf-Restaurant Wissmannshof",
 hotelDesc: "Verbinden Sie Ihre Golfrunde mit einem erstklassigen Kurzurlaub. Unser Resorthotel bietet 53 stilvolle Zimmer und Suiten in einzigartigen Rundhäusern – nur wenige Schritte vom ersten Abschlag entfernt.",
 hotelP1Title: "Sonnenterrasse:",
 hotelP1Desc: "Frische regionale & mediterrane Küche mit Blick über den See",
 hotelP2Title: "Golf-Arrangements:",
 hotelP2Desc: "Attraktive Übernachtungspakete inklusive Greenfee & Cart",
 hotelP3Title: "Events & Gruppen:",
 hotelP3Desc: "Perfekter Rahmen für Firmenausflüge, Clubreisen und Turniere",
 btnHotelView: "Hotel & Zimmer ansehen ↗",
 btnHotelCall: "Restaurant reservieren: +49 (0) 55 43 / 999 22 39",

 tagDirect: "Ihr direkter Draht",
 contactHeading: "Startzeit anfragen & Kontakt",
 contactLead: "Reservieren Sie Ihre Wunsch-Startzeit ganz bequem über unser Formular oder rufen Sie uns direkt im Sekretariat an. Wir freuen uns auf Ihren Besuch!",
 teamName: "Team Wissmannshof",
 teamRole: "Clubsekretariat & Gästeservice",
 teamQuote: "„Wir reservieren Ihre Startzeit und bereiten Ihr E-Cart gerne für Sie vor.“",
 lblGolfSec: "Golfsekretariat",
 lblHotelRest: "Hotel & Restaurant",
 lblEmail: "E-Mail",
 lblAddress: "Adresse",

 pccBadge: "⚡ PC CADDIE://online",
 pccCardTitle: "Echtzeit-Startzeitenbuchung",
 pccCardDesc: "Buchen Sie Ihre Abschlagszeit direkt und verbindlich im Live-System von PC CADDIE:",
 btnPccDirect: "Jetzt über PC CADDIE buchen ↗",

 pccPill: "Live-Startzeiten",
 pccBannerTitle: "Lieber direkt online buchen?",
 pccBannerSub: "Über PC CADDIE können Sie freie Tee-Times in Echtzeit buchen:",
 btnPccBanner: "Startzeit auf PC CADDIE buchen ↗",
 formDivider: "oder hier unverbindlich anfragen",

 formHeaderTitle: "Startzeit / Gast-Anfrage senden",
 formHeaderSub: "Teilen Sie uns Ihren Terminwunsch und die Spieleranzahl mit:",
 lblRoundType: "Gewünschte Runde / Angebot *",
 opt18: "18-Loch Resort-Runde",
 opt9: "9-Loch Runde",
 optSundowner: "Early Bird & Sundowner (88 €)",
 opt18Abo: "18-Loch Abo (5+1)",
 opt9Abo: "9-Loch Abo (5+1)",
 optCanyon: "Canyon Academy Kurs (6 Loch)",
 optGroup: "Gruppen- / Firmenturnier",
 optHotelPkg: "Golf & Hotel Übernachtungspaket",
 lblDate: "Wunschdatum *",
 lblTime: "Wunsch-Uhrzeit",
 phTime: "z. B. ca. 10:30 Uhr",
 lblPlayers: "Anzahl Spieler *",
 lblCarts: "E-Carts gewünscht?",
 optNoCart: "Kein E-Cart benötigt",
 opt1Cart: "1 E-Cart",
 opt2Carts: "2 E-Carts",
 optVipCart: "1 VIP-Cart",
 optMoreCarts: "Mehrere Carts (Gruppe)",
 lblName: "Ihr Name *",
 phName: "Vor- und Nachname",
 lblPhone: "Telefonnummer *",
 phPhone: "Für Bestätigung",
 lblEmail: "Ihre E-Mail-Adresse *",
 phEmail: "name@beispiel.de",
 lblMsg: "Besondere Wünsche / Nachricht",
 phMsg: "Leihschläger-Bedarf, Gast-Handicaps oder Restaurant-Reservierung...",
 btnSubmit: "Startzeit unverbindlich anfragen",
 formDisclaimer: "Ihre Anfrage wird direkt an unser Sekretariat zur Bearbeitung übermittelt.",

 fColResort: "Angebote & Resort",
 fLinkHome: "Hauptwebseite Wissmannshof",
 fLinkMember: "Mitglied werden",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golf-Akademie",
 fColContact: "Direktkontakt",
 fPhoneSec: "Golfsekretariat: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fPhoneHotel: "Hotel & Restaurant: <a href=\"tel:+4955439992239\">+49 (0) 55 43 / 999 22 39</a>",
 fEmailSec: "E-Mail: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fColLegal: "Rechtliches",
 fImprint: "Impressum",
 fPrivacy: "Datenschutz",
 fTerms: "AGB & Platzordnung",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle Rechte vorbehalten.",
 fTagline: "Besser als gut. Ihr Premium-Golf-Erlebnis."
 },
 en: {
 navGreenfee: "Green Fee & Rates",
 navAbos: "5+1 Passes",
 navEquipment: "Carts & Rentals",
 navAdventure: "Courses & Adventure",
 navKnigge: "Etiquette",
 navHotel: "Hotel & Dining",
 navBtnBooking: "Book Tee Time",

 tagMap: "Location &amp; Directions",
        mapHeading: "Fast Route to Gut Wissmannshof",
        mapSub: "Located in the scenic border triangle of Hesse, Lower Saxony, and Thuringia – just 15 minutes from Kassel and minutes off the A7 motorway.",
        mapCardTitle: "Your Way to Us",
        navAlertTitle: "Important Navigation Note:",
        navAlertText: "For accurate satellite navigation, please always enter the full street address <strong>\"Wissmannshof 1\" (34355 Staufenberg)</strong> into your GPS device.",
        tip1Title: "Via the A7 Motorway:",
        tip1Desc: "Exit Kassel-Nord or Hedemünden / Hann. Münden – clearly signposted from there.",
        tip2Title: "Free Parking &amp; EV Charging:",
        tip2Desc: "Spacious parking directly adjacent to the clubhouse and resort hotel.",
        btnGoogleRoute: "Calculate Route with Google Maps ↗",
        heroBadge: "Guests & Visitors Warmly Welcome",
 heroTitle: "Information for <span class=\"hero-gold-text\">Our Guests.</span>",
 heroLead: "Experience one of Germany's most captivating 18-hole golf resorts – with an incomparable highlight: Our resort hotel is located directly on the course. Step right out of your room onto the fairway. Modern golf carts, extensive practice areas, and genuine hospitality ensure an unforgettable golf day.",
 btnHeroBook: "Inquire & Reserve Tee Time",
 btnHeroPrices: "Green Fee & Prices at a Glance ↓",

 trust1Title: "18-Hole Resort Course",
 trust1Sub: "Course Blue-Yellow · Year-round playability",
 trust2Title: "Modern E-Cart Fleet",
 trust2Sub: "9-hole, 18-hole & VIP luxury carts",
 trust3Title: "Early Bird & Sundowner from €88",
 trust3Sub: "Early mornings & late afternoons",
 trust4Title: "From Room to Fairway",
 trust4Sub: "Hotel & dining right on the golf course",

        tagGreenfee: "Transparent Playing Rates",
 greenfeeHeading: "Green Fee Overview",
 greenfeeSub: "Choose your ideal round at Gut Wissmannshof. All green fee rates include full use of all practice facilities and statutory VAT.",

 badge18L: "Top Experience",
 card18Title: "18-Hole Resort Course Round",
 card18Course: "Course Blue-Yellow",
 card18Desc: "The full distance: Breathtaking panoramas, pristine greens, and immaculately manicured fairways.",
 rowWeekday: "Monday – Friday <small>(weekdays)</small>",
 rowWeekend: "Saturday, Sunday & Public Holidays",
 rowSundowner: "Early Bird & Sundowner",
 rowSundownerSub: "Mornings until 09:00 AM & evenings from 05:00 PM",
 btnBook18: "Book 18-Hole Tee Time",

 gfPbEyebrow: "GREEN FEE · 18-HOLE CHAMPIONSHIP",
 gfPbTitle: "Your Green Fee",
 gfPbDayLabel: "PLAYING DAY",
 gfPbDayWeekday: "Monday – Friday",
 gfPbDayWeekend: "Weekend & Public Holiday",
 gfPbDayWeekdaySub: "Monday to Friday",
 gfPbDayWeekendSub: "Weekend/Public Holiday",
 gfPbHolesLabel: "18 Holes",
 gfPbInfoToggle: "Online, Partner Card or Hotel?",
 gfPbListLabel: "LIST PRICE",
 gfPbListBadge: "Calculation Basis Only",
 gfPbListNote: "Illustrative calculation basis for partner cards (e.g. Golfamore) only – not a regular booking rate",
 gfPbTariffDirect: "Direct Rate",
 gfPbTariffDirectDesc: "When booked directly at the resort",
 gfPbTariffOnline: "Online Booking",
 gfPbTariffOnlineDesc: "20% off the direct rate, booked at least 14 days in advance",
 gfPbTariffPartner: "Partner Card (e.g. Golfamore)",
 gfPbTariffPartnerDescTpl: "50% off the list price of €{listPrice}",
 gfPbTariffHotel: "Hotel Guest",
 gfPbTariffHotelDesc: "During your stay at Hotel Gut Wissmannshof",
 gfPbFootnote: "Rates cannot be combined. The list price serves solely as an illustrative calculation basis for partner cards (e.g. Golfamore). Please mention your partner card or hotel reservation when booking and present it at check-in.",
 gfPbCta: "Book Tee Time",
 gfPbFooterNote: "Prices per person incl. VAT · Questions?",
 gfPbSelectedPrefix: "Selected 18-hole rate:",
 gfPb9Eyebrow: "GREEN FEE · 9-HOLE RESORT",
 gfPb9HolesLabel: "9 Holes",
 gfPb9CourseNote: "Course upon availability",
 gfPb9Info: "Ideal for a relaxing round after work or a short golf getaway. Includes driving range & short-game area before your round.",
 gfPb9SelectedPrefix: "Selected 9-hole round:",
 gfPbCanyonEyebrow: "GREEN FEE · 6-HOLE ACADEMY",
 gfPbCanyonDayBar: "Daily (Mon – Sun & Public Holidays)",
 gfPbCanyonSub: "Day Playing Pass · No handicap required",
 gfPbCanyonSoon: "9 holes available soon!",
 gfPbCanyonInfo: "Perfect for a quick warm-up, beginners without an official handicap, or short-game practice – ideal to combine with a pro lesson.",

 card9Title: "9-Hole Golf Round",
 card9Course: "Course upon availability",
 card9Desc: "Ideal for a relaxing round after work or a brisk golf getaway.",
 row9Info: "Includes complimentary use of driving range & short game area before your round.",
 btnBook9: "Book 9-Hole Tee Time",

 cardCanyonTitle: "Canyon Academy Course",
 cardCanyonCourse: "6-Hole Academy Holes <small style=\"display:block; font-size:0.8rem; color:var(--color-gold); font-weight:700; margin-top:3px;\">(9 holes available soon!)</small>",
 cardCanyonDesc: "Perfect for a quick warm-up, beginners without an official handicap, or targeted short game practice. 9 exciting holes available shortly!",
 rowCanyonDaily: "Day Playing Pass Canyon Academy Course",
 rowCanyonInfo: "No handicap required. Ideal to combine with a private lesson with our golf professionals.",
 btnBookCanyon: "Inquire Canyon Academy Course",

 tagAbos: "Frequent Player Advantage",
 abosHeading: "18-Hole & 9-Hole Season Passes (5 plus 1)",
 abosSub: "Play 6 rounds, pay for only 5! Our popular 5+1 pass cards are ideal for regular guests, holidaymakers, and golf partners.",
 badge5plus1: "5 + 1 Free",
 abo18Title: "18-Hole Pass (6 Rounds)",
 abo18Desc: "Full 18-hole resort course rounds with genuine cost savings.",
 aboWeekday: "Weekdays (Mon.–Fri.)",
 aboAllDays: "All Days including Weekends",
 abo18SaveWk: "(You save €100!)",
 abo18SaveAll: "(You save €110!)",
 btnAbo18: "Inquire 18-Hole Pass",

 abo9Title: "9-Hole Pass (6 Rounds)",
 abo9Desc: "6 flexible 9-hole rounds for spontaneous golf during the week or weekends.",
 abo9SaveWk: "(You save €60!)",
 abo9SaveAll: "(You save €70!)",
 btnAbo9: "Inquire 9-Hole Pass",
 aboPb18Eyebrow: "5 + 1 PASS · 18-HOLE CHAMPIONSHIP",
 aboPb9Eyebrow: "5 + 1 PASS · 9-HOLE RESORT",
 aboPbDaysLabel: "VALIDITY",
 aboPbFooterNote: "Prices incl. VAT · Questions?",
 aboPbSaveTpl: "You save {save}!",
 aboPb18SubTpl: "6 rounds of 18 holes · equiv. {perRound} / round · {dayLabel}",
 aboPb9SubTpl: "6 rounds of 9 holes · equiv. {perRound} / round · {dayLabel}",
 aboPb18SelectedPrefix: "Selected 18-hole pass (5+1):",
 aboPb9SelectedPrefix: "Selected 9-hole pass (5+1):",

 tagEquipment: "On-Course Comfort",
 equipHeading: "E-Carts, Trolleys & Rental Clubs",
 equipSub: "Enjoy your round with supreme driving comfort or rent high-end golf gear spontaneously on site.",
 equipCartTitle: "E-Carts (Golf Cars)",
 equipCartDesc: "Modern fleet for effortless driving across scenic rolling hills.",
 cart9: "9-Hole E-Cart",
 cart18Reg: "18-Hole E-Cart <small>(Hotel guests & reg. green fee)</small>",
 cart18Spec: "18-Hole E-Cart <small>(special conditions)</small>",
 cartVIP: "18-Hole VIP Cart",
 cartHint: "Tip: Please reserve golf carts in advance!",

 equipETrolleyTitle: "Electric Trolleys",
 equipETrolleyDesc: "Effortless walking: Powerful electric trolleys for your complete 18-hole round.",
 per18Round: "per 18-hole round",
 eTrolleyExtra: "Includes fully charged battery and smooth speed regulation.",

 equipPullTitle: "Pull Trolleys",
 equipPullDesc: "Sturdy, smooth-rolling pull trolleys for your golf bag.",
 perDayRound: "per day / round",
 pullExtra: "Available spontaneously at the club office or starting tee.",

 equipClubsTitle: "Rental Club Set",
 equipClubsDesc: "Full brand-name set for men or women including pull trolley.",
 completeSetSub: "Complete set incl. trolley",
 clubsExtra: "Right- and left-handed sets available for guests and beginners.",

 tagAdv: "Leisure Fun for Everyone",
 advTitle: "Adventure Golf Wissmannshof",
 advDesc: "18 spectacular artificial turf lanes in an authentic pirate adventure setting! With bunkers, boulders, water hazards, and bridges – supreme family fun right at the resort.",
 advAdult: "Adults",
 advKid: "Children (up to 12 years)",
 advNote: "Automated club and ball rental kiosk on site (playable daily 07:00 AM – 09:00 PM). 10-round passes and family tickets available.",
 btnAdvPage: "To Adventure Golf Page ↗",

 tagKnigge: "Good to Know",
 kniggeHeading: "Important Information for Your Game Day",
 kniggeSub: "We want your visit to be relaxing and completely seamless. Here is an overview of essential club guidelines.",
 knigge1Title: "Requirements",
 knigge1Desc: "An official handicap certificate (Hcp -54 or course license) is required for the 18-hole resort course. The Canyon Academy Course can be played without a handicap.",
 knigge2Title: "Dress Code & Spikes",
 knigge2Desc: "We request appropriate golf attire (soft spikes or spikeless golf shoes). Blue jeans, sleeveless tops (men), or gym wear are not permitted on the course.",
 knigge3Title: "Dogs on the Course",
 knigge3Desc: "Well-behaved dogs on a short leash are warmly welcome on our course. Please carry waste bags and show consideration for fellow players.",
 knigge4Title: "Tee Times & Check-in",
 knigge4Desc: "Please check in at the club office at least 15 minutes prior to your scheduled tee time to allow ample time for warm-up on the range.",

 tagStay: "Stay & Play",
 hotelHeading: "Hotel & Golf Restaurant Wissmannshof",
 hotelDesc: "Combine your golf round with a first-class getaway. Our resort hotel features 53 stylish rooms and suites in circular guest houses – just steps away from the first tee.",
 hotelP1Title: "Sun Terrace:",
 hotelP1Desc: "Fresh regional & Mediterranean cuisine overlooking the scenic lake",
 hotelP2Title: "Golf Packages:",
 hotelP2Desc: "Attractive overnight packages including green fee & golf cart",
 hotelP3Title: "Events & Groups:",
 hotelP3Desc: "The perfect venue for company outings, club trips, and tournaments",
 btnHotelView: "Explore Hotel & Rooms ↗",
 btnHotelCall: "Reserve Table: +49 (0) 55 43 / 999 22 39",

 tagDirect: "Direct Contact",
 contactHeading: "Inquire Tee Time & Contact",
 contactLead: "Reserve your preferred tee time easily via our inquiry form or give our club office a call. We look forward to welcoming you!",
 teamName: "Team Wissmannshof",
 teamRole: "Club Office & Guest Service",
 teamQuote: "“We are pleased to reserve your tee time and prepare your golf cart.”",
 lblGolfSec: "Golf Office",
 lblHotelRest: "Hotel & Restaurant",
 lblEmail: "Email",
 lblAddress: "Address",

 pccBadge: "⚡ PC CADDIE://online",
 pccCardTitle: "Real-Time Tee Time Booking",
 pccCardDesc: "Book your preferred tee time directly and reliably in the live PC CADDIE system:",
 btnPccDirect: "Book via PC CADDIE Now ↗",

 pccPill: "Live Tee Times",
 pccBannerTitle: "Prefer to book directly online?",
 pccBannerSub: "Use PC CADDIE to book available tee times in real time:",
 btnPccBanner: "Book Tee Time on PC CADDIE ↗",
 formDivider: "or send a non-binding request here",

 formHeaderTitle: "Send Guest / Tee Time Inquiry",
 formHeaderSub: "Let us know your preferred date, time, and number of players:",
 lblRoundType: "Desired Round / Offer *",
 opt18: "18-Hole Resort Course Round",
 opt9: "9-Hole Round",
 optSundowner: "Early Bird & Sundowner (€88)",
 opt18Abo: "18-Hole Pass (5+1)",
 opt9Abo: "9-Hole Pass (5+1)",
 optCanyon: "Canyon Academy Course (6 Holes)",
 optGroup: "Group / Corporate Tournament",
 optHotelPkg: "Golf & Hotel Overnight Package",
 lblDate: "Preferred Date *",
 lblTime: "Preferred Time",
 phTime: "e.g. approx. 10:30 AM",
 lblPlayers: "Number of Players *",
 lblCarts: "Golf Carts Required?",
 optNoCart: "No cart needed",
 opt1Cart: "1 Golf Cart",
 opt2Carts: "2 Golf Carts",
 optVipCart: "1 VIP Cart",
 optMoreCarts: "Multiple Carts (Group)",
 lblName: "Your Name *",
 phName: "First and last name",
 lblPhone: "Phone Number *",
 phPhone: "For reservation confirmation",
 lblEmail: "Your Email Address *",
 phEmail: "name@example.com",
 lblMsg: "Special Requests / Message",
 phMsg: "Rental club requirements, player handicaps, or restaurant reservation...",
 btnSubmit: "Submit Tee Time Request",
 formDisclaimer: "Your inquiry will be forwarded directly to our club office for processing.",

 fColResort: "Resort & Golf",
 fLinkHome: "Main Website Wissmannshof",
 fLinkMember: "Become a Member",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golf Academy",
 fColContact: "Direct Contact",
 fPhoneSec: "Golf Office: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fPhoneHotel: "Hotel & Restaurant: <a href=\"tel:+4955439992239\">+49 (0) 55 43 / 999 22 39</a>",
 fEmailSec: "Email: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fColLegal: "Legal",
 fImprint: "Imprint",
 fPrivacy: "Privacy Policy",
 fTerms: "Terms & Course Rules",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. All rights reserved.",
 fTagline: "Better than good. Your premium golf resort experience."
 },
 nl: {
 navGreenfee: "Greenfee & Tarieven",
 navAbos: "5+1 Abonnementen",
 navEquipment: "Carts & Verhuur",
 navAdventure: "Cursussen & Adventure",
 navKnigge: "Gast-Etiquette",
 navHotel: "Hotel & Genieten",
 navBtnBooking: "Starttijd boeken",

 tagMap: "Ligging &amp; Route",
 mapHeading: "Snel naar Gut Wissmannshof",
 mapSub: "In het schilderachtige drielandenpunt van Hessen, Nedersaksen en Thüringen – slechts ca. 15 minuten van Kassel en enkele minuten vanaf de snelweg A7.",
 mapCardTitle: "Uw route naar ons",
 navAlertTitle: "Belangrijke navigatietip:",
 navAlertText: "Voor een nauwkeurige routebegeleiding voert u in uw navigatiesysteem altijd het volledige adres met straatnaam in: <strong>„Wissmannshof 1“ (34355 Staufenberg)</strong>.",
 tip1Title: "Via de snelweg A7:",
 tip1Desc: "Afslag Kassel-Nord of Hedemünden / Hann. Münden – vanaf daar duidelijk bewegwijzerd.",
 tip2Title: "Gratis parkeren &amp; E-laadpalen:",
 tip2Desc: "Ruime parkeergelegenheid direct bij het clubhuis en het resorthotel.",
 btnGoogleRoute: "Route berekenen met Google Maps ↗",

 heroBadge: "Gasten & Bezoekers van harte welkom",
 heroTitle: "Informatie voor <span class=\"hero-gold-text\">onze gasten.</span>",
 heroLead: "18-holes Resort Course, moderne e-carts, ruime oefenfaciliteiten & hartelijke gastvrijheid direct bij het resorthotel.",
 btnHeroBook: "Starttijd aanvragen & reserveren",
 btnHeroPrices: "Greenfee & Prijzen in één oogopslag ↓",

 trust1Title: "18-Holes Resort Course",
 trust1Sub: "Baan Blauw-Geel · Het hele jaar bespeelbaar",
 trust2Title: "Moderne E-Cart Vloot",
 trust2Sub: "9-holes, 18-holes & exclusieve VIP-carts",
 trust3Title: "Early Bird & Sundowner vanaf € 80",
 trust3Sub: "Vroeg in de ochtend & laat in de middag",
 trust4Title: "Van uw kamer de fairway op",
 trust4Sub: "Hotel & gastronomie direct aan de golfbaan",

 tagGreenfee: "Transparante speeltarieven",
 greenfeeHeading: "Greenfee-overzicht",
 greenfeeSub: "Kies uw ideale ronde op Gut Wissmannshof. Alle greenfeetarieven zijn inclusief gebruik van alle oefenfaciliteiten en btw.",

 badge18L: "Top-Belevenis",
 card18Title: "18-Holes Resort-Ronde",
 card18Course: "Baan Blauw-Geel",
 card18Desc: "De volledige afstand: adembenemende uitzichten, uitdagende greens en perfect verzorgde fairways.",
 rowWeekday: "Maandag – Vrijdag <small>(werkdagen)</small>",
 rowWeekend: "Zaterdag, Zondag & Feestdagen",
 rowSundowner: "Early Bird & Sundowner",
 rowSundownerSub: "’s Ochtends tot 09:00 uur & ’s avonds vanaf 17:00 uur",
 btnBook18: "18-Holes starttijd boeken",

 gfPbEyebrow: "GREENFEE · 18-HOLES CHAMPIONSHIP",
 gfPbTitle: "Uw Greenfee",
 gfPbDayLabel: "SPEELDAG",
 gfPbDayWeekday: "Maandag – Vrijdag",
 gfPbDayWeekend: "Weekend & Feestdag",
 gfPbDayWeekdaySub: "Maandag t/m vrijdag",
 gfPbDayWeekendSub: "Weekend/Feestdag",
 gfPbHolesLabel: "18 Holes",
 gfPbInfoToggle: "Online, Partnerkaart of Hotel?",
 gfPbListLabel: "LIJSTPRIJS",
 gfPbListBadge: "Alleen rekenbasis",
 gfPbListNote: "Uitsluitend ter illustratie als rekenbasis voor partnerkaarten (bijv. Golfamore) – geen regulier boekingstarief",
 gfPbTariffDirect: "Direct tarief",
 gfPbTariffDirectDesc: "Bij rechtstreekse boeking bij het resort",
 gfPbTariffOnline: "Online boeking",
 gfPbTariffOnlineDesc: "20% korting op het directe tarief, min. 14 dagen vooraf geboekt",
 gfPbTariffPartner: "Partnerkaart (bijv. Golfamore)",
 gfPbTariffPartnerDescTpl: "50% korting op de lijstprijs van € {listPrice}",
 gfPbTariffHotel: "Hotelgast",
 gfPbTariffHotelDesc: "Tijdens uw verblijf in Hotel Gut Wissmannshof",
 gfPbFootnote: "Tarieven zijn niet onderling combineerbaar. De lijstprijs dient uitsluitend ter illustratie als rekenbasis voor partnerkaarten (bijv. Golfamore). Vermeld uw partnerkaart of hotelreservering bij het boeken en toon deze bij de check-in.",
 gfPbCta: "Starttijd boeken",
 gfPbFooterNote: "Prijzen per persoon incl. btw · Vragen?",
 gfPbSelectedPrefix: "Gekozen 18-holes tarief:",
 gfPb9Eyebrow: "GREENFEE · 9-HOLES RESORT",
 gfPb9HolesLabel: "9 Holes",
 gfPb9CourseNote: "Baan op basis van beschikbaarheid",
 gfPb9Info: "Perfect na het werk of voor een kort golfuitstapje. Inclusief gebruik van Driving Range & kortspelgebied voorafgaand aan uw ronde.",
 gfPb9SelectedPrefix: "Gekozen 9-holes ronde:",
 gfPbCanyonEyebrow: "GREENFEE · 6-HOLES ACADEMY",
 gfPbCanyonDayBar: "Dagelijks (ma – zo & feestdagen)",
 gfPbCanyonSub: "Dagkaart · Geen handicap vereist",
 gfPbCanyonSoon: "Binnenkort 9 holes beschikbaar!",
 gfPbCanyonInfo: "Ideaal om in te spelen, voor beginners zonder officiële handicap of korte-speltraining – perfect te combineren met een les bij onze pro's.",

 card9Title: "9-Holes Golfronde",
 card9Course: "Baan op basis van beschikbaarheid",
 card9Desc: "Perfect voor een ontspannen ronde na het werk of een kort golfuitstapje.",
 row9Info: "Inclusief gebruik van Driving Range & kortspelgebied voorafgaand aan uw ronde.",
 btnBook9: "9-Holes starttijd boeken",

 cardCanyonTitle: "Canyon Academy Course",
 cardCanyonCourse: "6-Holes Academy Banen <small style=\"display:block; font-size:0.8rem; color:var(--color-gold); font-weight:700; margin-top:3px;\">(Binnenkort 9 holes beschikbaar!)</small>",
 cardCanyonDesc: "Ideaal om snel in te spelen, voor beginners zonder officiële handicap of voor gerichte korte-speltraining. Binnenkort staan hier 9 uitdagende holes voor u klaar!",
 rowCanyonDaily: "Dagkaart Canyon Academy Course",
 rowCanyonInfo: "Geen handicap vereist. Perfect te combineren met een les bij onze golfprofessionals.",
 btnBookCanyon: "Canyon Academy Course aanvragen",

 tagAbos: "Voordeel voor veelspelers",
 abosHeading: "18-Holes & 9-Holes Abonnementen (5 plus 1)",
 abosSub: "6 rondes spelen, slechts 5 betalen! Onze populaire 5+1 rittenkaarten zijn ideaal voor vaste gasten, vakantiegangers en partners.",
 badge5plus1: "5 + 1 Gratis",
 abo18Title: "18-Holes Abonnement (6 Rondes)",
 abo18Desc: "Volledige 18-holes rondes op de Resort Course met aantrekkelijk prijsvoordeel.",
 aboWeekday: "Doordeweeks (ma.–vr.)",
 aboAllDays: "Alle dagen incl. weekend",
 abo18SaveWk: "(U bespaart € 100!)",
 abo18SaveAll: "(U bespaart € 110!)",
 btnAbo18: "18-Holes abonnement aanvragen",

 abo9Title: "9-Holes Abonnement (6 Rondes)",
 abo9Desc: "6 flexibele 9-holes rondes voor snelle rondes doordeweeks of in het weekend.",
 abo9SaveWk: "(U bespaart € 60!)",
 abo9SaveAll: "(U bespaart € 70!)",
 btnAbo9: "9-Holes abonnement aanvragen",
 aboPb18Eyebrow: "5 + 1 ABONNEMENT · 18-HOLES CHAMPIONSHIP",
 aboPb9Eyebrow: "5 + 1 ABONNEMENT · 9-HOLES RESORT",
 aboPbDaysLabel: "GELDIGHEID",
 aboPbFooterNote: "Prijzen incl. btw · Vragen?",
 aboPbSaveTpl: "U bespaart {save}!",
 aboPb18SubTpl: "6 rondes van 18 holes · omgerekend {perRound} / ronde · {dayLabel}",
 aboPb9SubTpl: "6 rondes van 9 holes · omgerekend {perRound} / ronde · {dayLabel}",
 aboPb18SelectedPrefix: "Gekozen 18-holes abonnement (5+1):",
 aboPb9SelectedPrefix: "Gekozen 9-holes abonnement (5+1):",

 tagEquipment: "Comfort tijdens uw ronde",
 equipHeading: "E-Carts, Trolleys & Huurclubs",
 equipSub: "Geniet van uw ronde met maximaal rijcomfort of huur ter plaatse eenvoudig hoogwaardige golfuitrusting.",
 equipCartTitle: "E-Carts (Golfbuggy’s)",
 equipCartDesc: "Moderne vloot voor ontspannen rijden door het heuvelachtige landschap.",
 cart9: "9-Holes E-Cart",
 cart18Reg: "18-Holes E-Cart <small>(Hotelgasten & reg. greenfee)</small>",
 cart18Spec: "18-Holes E-Cart <small>(bij speciale tarieven)</small>",
 cartVIP: "18-Holes VIP-Cart",
 cartHint: "Tip: reserveer e-carts bij voorkeur tijdig vooraf!",

 equipETrolleyTitle: "Elektrische Trolleys",
 equipETrolleyDesc: "Moeiteloos wandelen: krachtige e-trolleys voor de gehele 18-holes ronde.",
 per18Round: "per 18-holes ronde",
 eTrolleyExtra: "Incl. volledig opgeladen accu en eenvoudige snelheidsregeling.",

 equipPullTitle: "Trektrolleys",
 equipPullDesc: "Stevige, soepel lopende trektrolleys voor uw eigen golftas.",
 perDayRound: "per dag / ronde",
 pullExtra: "Altijd spontaan verkrijgbaar bij het clubsecretariaat of bij de start.",

 equipClubsTitle: "Huurset Golfclubs",
 equipClubsDesc: "Volledige merkset voor dames of heren inclusief trektrolley.",
 completeSetSub: "Complete set incl. trolley",
 clubsExtra: "Rechts- en linkshandige sets beschikbaar voor gasten en beginners.",

 tagAdv: "Vrijetijdsplezier voor iedereen",
 advTitle: "Adventure Golf Wissmannshof",
 advDesc: "18 spectaculaire kunstgrasbanen in piraten- en avonturendesign! Met bunkers, zwerfkeien, waterhindernissen en bruggen – het perfecte gezinsuitje direct bij het resort.",
 advAdult: "Volwassenen",
 advKid: "Kinderen (t/m 12 jaar)",
 advNote: "Automatische club- en baluitgifte ter plaatse bij de ticketautomaat (dagelijks 07:00 – 21:00 uur bespeelbaar, afhankelijk van daglicht). 10-rittenkaarten en gezinskaarten beschikbaar.",
 btnAdvPage: "Naar de Adventure Golf infopagina ↗",

 tagKnigge: "Goed om te weten",
 kniggeHeading: "Belangrijke info voor uw speeldag",
 kniggeSub: "Wij willen dat uw verblijf bij ons volledig ontspannen en geslaagd is. Hier vindt u de belangrijkste richtlijnen op een rij.",
 knigge1Title: "Voorwaarden",
 knigge1Desc: "Voor de 18-holes Resort Course is een officieel handicapbewijs (Hcp 54 / GVB) vereist. De Canyon Academy Course kan ook zonder handicap worden gespeeld.",
 knigge2Title: "Dresscode & Spikes",
 knigge2Desc: "Wij verzoeken u om gepaste golfkleding (softspikes of noppenschoenen). Spijkerbroeken, mouwloze shirts (heren) of trainingspakken zijn op de baan niet toegestaan.",
 knigge3Title: "Honden tijdens de ronde",
 knigge3Desc: "Goed opgevoede honden zijn aangelijnd van harte welkom op onze baan. Neem alstublieft poepzakjes mee en houd rekening met medespelers.",
 knigge4Title: "Starttijden & Check-in",
 knigge4Desc: "Meld u alstublieft minimaal 15 minuten voor uw gereserveerde starttijd aan bij het clubsecretariaat, zodat u voldoende tijd heeft om in te slaan op de range.",

 tagStay: "Stay & Play",
 hotelHeading: "Hotel & Golf-Restaurant Wissmannshof",
 hotelDesc: "Combineer uw golfronde met een eersteklas korte vakantie. Ons resorthotel biedt 53 stijlvolle kamers en suites in unieke ronde gebouwen – op slechts enkele stappen van de eerste tee.",
 hotelP1Title: "Zonneterras:",
 hotelP1Desc: "Verse regionale & mediterrane keuken met uitzicht over het meer",
 hotelP2Title: "Golfarrangementen:",
 hotelP2Desc: "Aantrekkelijke overnachtingspakketten inclusief greenfee & cart",
 hotelP3Title: "Events & Groepen:",
 hotelP3Desc: "De perfecte locatie voor bedrijfsuitjes, clubreizen en toernooien",
 btnHotelView: "Hotel & Kamers bekijken ↗",
 btnHotelCall: "Restaurant reserveren: +49 (0) 55 43 / 999 22 39",

 tagDirect: "Direct contact",
 contactHeading: "Starttijd aanvragen & Contact",
 contactLead: "Reserveer uw gewenste starttijd eenvoudig via ons formulier of bel ons rechtstreeks op het secretariaat. Wij kijken uit naar uw bezoek!",
 teamName: "Team Wissmannshof",
 teamRole: "Clubsecretariaat & Gastenservice",
 teamQuote: "„Wij reserveren graag uw starttijd en zetten uw e-cart met plezier voor u klaar.“",
 lblGolfSec: "Golfsecretariaat",
 lblHotelRest: "Hotel & Restaurant",
 lblEmail: "E-mail",
 lblAddress: "Adres",

 pccBadge: "⚡ PC CADDIE://online",
 pccCardTitle: "Realtime Starttijden Boeken",
 pccCardDesc: "Boek uw gewenste starttijd direct en definitief in het live-systeem van PC CADDIE:",
 btnPccDirect: "Nu via PC CADDIE boeken ↗",

 pccPill: "Live Starttijden",
 pccBannerTitle: "Liever direct online boeken?",
 pccBannerSub: "Via PC CADDIE kunt u vrije starttijden in realtime reserveren:",
 btnPccBanner: "Starttijd op PC CADDIE boeken ↗",
 formDivider: "of stuur hier een vrijblijvende aanvraag",

 formHeaderTitle: "Starttijd / Gastaanvraag versturen",
 formHeaderSub: "Geef ons uw gewenste datum, tijd en aantal spelers door:",
 lblRoundType: "Gewenste ronde / aanbieding *",
 opt18: "18-Holes Resort-Ronde",
 opt9: "9-Holes Ronde",
 optSundowner: "Early Bird & Sundowner (€ 88)",
 opt18Abo: "18-Holes Abonnement (5+1)",
 opt9Abo: "9-Holes Abonnement (5+1)",
 optCanyon: "Canyon Academy Course (6 Holes)",
 optGroup: "Groeps- / Bedrijfstoernooi",
 optHotelPkg: "Golf & Hotel Overnachtingspakket",
 lblDate: "Gewenste datum *",
 lblTime: "Gewenste tijd",
 phTime: "bijv. ca. 10:30 uur",
 lblPlayers: "Aantal spelers *",
 lblCarts: "E-Carts gewenst?",
 optNoCart: "Geen e-cart nodig",
 opt1Cart: "1 E-Cart",
 opt2Carts: "2 E-Carts",
 optVipCart: "1 VIP-Cart",
 optMoreCarts: "Meerdere carts (Groep)",
 lblName: "Uw naam *",
 phName: "Voor- en achternaam",
 lblPhone: "Telefoonnummer *",
 phPhone: "Voor bevestiging",
 lblEmail: "Uw e-mailadres *",
 phEmail: "naam@voorbeeld.nl",
 lblMsg: "Speciale wensen / Bericht",
 phMsg: "Huurclubs nodig, handicaps van spelers of restaurantreservering...",
 btnSubmit: "Starttijd vrijblijvend aanvragen",
 formDisclaimer: "Uw aanvraag wordt rechtstreeks naar ons secretariaat doorgestuurd.",

 fColResort: "Aanbod & Resort",
 fLinkHome: "Hoofdwebsite Wissmannshof",
 fLinkMember: "Lid worden",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golfacademie",
 fColContact: "Direct contact",
 fPhoneSec: "Golfsecretariaat: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fPhoneHotel: "Hotel & Restaurant: <a href=\"tel:+4955439992239\">+49 (0) 55 43 / 999 22 39</a>",
 fEmailSec: "E-mail: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fColLegal: "Juridisch",
 fImprint: "Colofon / Impressum",
 fPrivacy: "Privacyverklaring",
 fTerms: "Algemene voorwaarden & Baanregels",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle rechten voorbehouden.",
 fTagline: "Beter dan goed. Uw premium golfevenement."
 }
};

// Global Language State (Shared across all pages)
const urlParams = new URLSearchParams(window.location.search);
const urlLang = urlParams.get('lang');
let currentLang = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
if (currentLang !== 'en' && currentLang !== 'nl' && currentLang !== 'de') currentLang = 'de';

document.addEventListener('DOMContentLoaded', () => {
 initLanguage();
 initGreenfeePricebox();
 initHeaderScroll();
 initMobileNav();
 initPreselectHandlers();
 initDatePickerMin();
 initBookingForm();
});

/* ==========================================================================
 Language Switcher Logic
 ========================================================================== */
function initLanguage() {
 document.querySelectorAll('.lang-btn-de').forEach(btn => {
 btn.addEventListener('click', (e) => {
 e.preventDefault();
 setLanguage('de');
 });
 });
 document.querySelectorAll('.lang-btn-en').forEach(btn => {
 btn.addEventListener('click', (e) => {
 e.preventDefault();
 setLanguage('en');
 });
 });
 document.querySelectorAll('.lang-btn-nl').forEach(btn => {
 btn.addEventListener('click', (e) => {
 e.preventDefault();
 setLanguage('nl');
 });
 });

 updateLanguageUI();
}

window.setLanguage = function(lang) {
	currentLang = lang;
	try {
		localStorage.setItem('sgr_lang', lang);
		const url = new URL(window.location.href);
		if (url.searchParams.has('lang')) {
			url.searchParams.set('lang', lang);
			window.history.replaceState({}, '', url.toString());
		}
	} catch (e) {}
	updateLanguageUI();
};

function updateLanguageUI() {
 document.documentElement.lang = currentLang;

 // Toggle active class on all lang buttons
 document.querySelectorAll('.lang-btn-de').forEach(btn => {
 btn.classList.toggle('active', currentLang === 'de');
 });
 document.querySelectorAll('.lang-btn-en').forEach(btn => {
 btn.classList.toggle('active', currentLang === 'en');
 });
 document.querySelectorAll('.lang-btn-nl').forEach(btn => {
 btn.classList.toggle('active', currentLang === 'nl');
 });

 // Translate text nodes
 document.querySelectorAll('[data-t]').forEach(el => {
 const key = el.getAttribute('data-t');
 if (translations[currentLang] && translations[currentLang][key] !== undefined) {
 el.innerHTML = translations[currentLang][key];
 }
 });

 // Translate placeholders
 document.querySelectorAll('[data-t-placeholder]').forEach(el => {
 const key = el.getAttribute('data-t-placeholder');
 if (translations[currentLang] && translations[currentLang][key] !== undefined) {
 el.setAttribute('placeholder', translations[currentLang][key]);
 }
 });

 // Keep dynamic 18-hole, 9-hole & Abo Preisboxen synced with active language
 renderGreenfeePricebox();
 renderGreenfee9Pricebox();
 renderAboPriceboxes();
}

/* ==========================================================================
 0. Interactive 18-Hole Greenfee Preisbox
 ========================================================================== */
const gfPriceboxPricing = {
 weekday: {
 list: 150,
 direct: 100,
 online: 80,
 partner: 75,
 hotel: 80
 },
 weekend: {
 list: 160,
 direct: 110,
 online: 88,
 partner: 80,
 hotel: 88
 }
};

const gfPriceboxState = {
 day: 'weekday',
 tariff: 'direct',
 expanded: false
};

const gf9PriceboxPricing = {
 weekday: 60,
 weekend: 70
};

let gf9PriceboxDay = 'weekday';

function formatEuroPrice(amount) {
 if (currentLang === 'en') return `€${amount}`;
 if (currentLang === 'nl') return `€ ${amount}`;
 return `${amount} €`;
}

function initGreenfeePricebox() {
 const box = document.getElementById('gf-pricebox-18');
 if (!box) return;

 const dayBtns = box.querySelectorAll('[data-gf-day]');
 const tariffBtns = box.querySelectorAll('[data-gf-tariff]');
 const toggleBtn = document.getElementById('gf-pb-info-toggle');
 const bookBtn = document.getElementById('gf-pb-book-btn');

 dayBtns.forEach(btn => {
 btn.addEventListener('click', () => {
 const nextDay = btn.getAttribute('data-gf-day');
 if (nextDay && gfPriceboxPricing[nextDay]) {
 gfPriceboxState.day = nextDay;
 renderGreenfeePricebox();
 }
 });
 });

 tariffBtns.forEach(btn => {
 btn.addEventListener('click', () => {
 const nextTariff = btn.getAttribute('data-gf-tariff');
 if (nextTariff && gfPriceboxPricing.weekday[nextTariff] !== undefined) {
 gfPriceboxState.tariff = nextTariff;
 renderGreenfeePricebox();
 }
 });
 });

 let gfCollapseTimer = null;

 if (toggleBtn) {
 toggleBtn.addEventListener('click', () => {
 const grid = box.closest('.greenfee-cards-grid');
 const nextExpanded = !gfPriceboxState.expanded;

 if (gfCollapseTimer) {
 clearTimeout(gfCollapseTimer);
 gfCollapseTimer = null;
 }

 if (grid && nextExpanded && window.innerWidth > 1024) {
 // Measure identical stretched card height before expanding 18-hole card
 const siblingCard = document.getElementById('gf-pricebox-9') || box;
 const baseHeight = Math.ceil(siblingCard.getBoundingClientRect().height);
 if (baseHeight > 0) {
 grid.style.setProperty('--gf-card-base-height', `${baseHeight}px`);
 }
 grid.classList.add('is-expanded-grid');
 }

 gfPriceboxState.expanded = nextExpanded;
 renderGreenfeePricebox();

 if (grid && !nextExpanded) {
 gfCollapseTimer = setTimeout(() => {
 if (!gfPriceboxState.expanded) {
 grid.classList.remove('is-expanded-grid');
 grid.style.removeProperty('--gf-card-base-height');
 }
 }, 340);
 }
 });
 }

 window.addEventListener('resize', () => {
 const grid = box.closest('.greenfee-cards-grid');
 if (!grid) return;
 if (window.innerWidth <= 1024) {
 grid.style.removeProperty('--gf-card-base-height');
 } else if (!gfPriceboxState.expanded) {
 grid.classList.remove('is-expanded-grid');
 grid.style.removeProperty('--gf-card-base-height');
 }
 });

 if (bookBtn) {
 bookBtn.addEventListener('click', () => {
 const msgEl = document.getElementById('gf-msg');
 if (!msgEl) return;

 const t = translations[currentLang] || translations.de;
 const pricing = gfPriceboxPricing[gfPriceboxState.day];
 const tariffNameKey = {
 direct: 'gfPbTariffDirect',
 online: 'gfPbTariffOnline',
 partner: 'gfPbTariffPartner',
 hotel: 'gfPbTariffHotel'
 }[gfPriceboxState.tariff];
 const dayLabel = gfPriceboxState.day === 'weekend' ? t.gfPbDayWeekend : t.gfPbDayWeekday;
 const priceText = formatEuroPrice(pricing[gfPriceboxState.tariff]);
 const autoNote = `${t.gfPbSelectedPrefix} ${t[tariffNameKey]} · ${dayLabel} (${priceText})`;

 // Only populate if textarea is empty or still holds a previous auto-filled note
 if (!msgEl.value.trim() || msgEl.dataset.autoTariffNote === msgEl.value.trim()) {
 msgEl.value = autoNote;
 msgEl.dataset.autoTariffNote = autoNote;
 }
 });
 }

 renderGreenfeePricebox();
 initGreenfee9Pricebox();
 initAboPriceboxes();
}

function initGreenfee9Pricebox() {
 const box9 = document.getElementById('gf-pricebox-9');
 if (!box9) return;

 box9.querySelectorAll('[data-gf9-day]').forEach(btn => {
 btn.addEventListener('click', () => {
 const nextDay = btn.getAttribute('data-gf9-day');
 if (nextDay && gf9PriceboxPricing[nextDay] !== undefined) {
 gf9PriceboxDay = nextDay;
 renderGreenfee9Pricebox();
 }
 });
 });

 const bookBtn9 = document.getElementById('gf-pb9-book-btn');
 if (bookBtn9) {
 bookBtn9.addEventListener('click', () => {
 const msgEl = document.getElementById('gf-msg');
 if (!msgEl) return;

 const t = translations[currentLang] || translations.de;
 const dayLabel = gf9PriceboxDay === 'weekend' ? t.gfPbDayWeekend : t.gfPbDayWeekday;
 const priceText = formatEuroPrice(gf9PriceboxPricing[gf9PriceboxDay]);
 const autoNote = `${t.gfPb9SelectedPrefix} ${dayLabel} (${priceText})`;

 if (!msgEl.value.trim() || msgEl.dataset.autoTariffNote === msgEl.value.trim()) {
 msgEl.value = autoNote;
 msgEl.dataset.autoTariffNote = autoNote;
 }
 });
 }

 renderGreenfee9Pricebox();
}

function renderGreenfee9Pricebox() {
 const box9 = document.getElementById('gf-pricebox-9');
 if (!box9) return;

 const t = translations[currentLang] || translations.de;
 const price = gf9PriceboxPricing[gf9PriceboxDay];

 box9.querySelectorAll('[data-gf9-day]').forEach(btn => {
 const isActive = btn.getAttribute('data-gf9-day') === gf9PriceboxDay;
 btn.classList.toggle('active', isActive);
 btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
 });

 const heroValEl = document.getElementById('gf-pb9-hero-value');
 const heroSubEl = document.getElementById('gf-pb9-hero-sub');
 const daySubLabel = gf9PriceboxDay === 'weekend' ? t.gfPbDayWeekendSub : t.gfPbDayWeekdaySub;

 if (heroValEl) heroValEl.textContent = String(price);
 if (heroSubEl) {
 heroSubEl.textContent = `${t.gfPb9HolesLabel} · ${daySubLabel} · ${t.gfPb9CourseNote}`;
 }
}

/* ==========================================================================
 0b. Interactive 5+1 Abo Preisboxen (18-Hole & 9-Hole)
 ========================================================================== */
const aboPriceboxPricing = {
 abo18: {
 weekday: { total: 500, save: 100, perRound: 83.33 },
 all: { total: 550, save: 110, perRound: 91.67 }
 },
 abo9: {
 weekday: { total: 300, save: 60, perRound: 50.00 },
 all: { total: 350, save: 70, perRound: 58.33 }
 }
};

const aboPriceboxState = {
 abo18: 'weekday',
 abo9: 'weekday'
};

function formatEuroDecimal(amount) {
 const formatted = currentLang === 'en'
 ? amount.toFixed(2)
 : amount.toFixed(2).replace('.', ',');
 if (currentLang === 'en') return `€${formatted}`;
 if (currentLang === 'nl') return `€ ${formatted}`;
 return `${formatted} €`;
}

function initAboPriceboxes() {
 const configs = [
 { key: 'abo18', boxId: 'abo-pricebox-18', attr: 'data-abo18-day', btnId: 'abo18-book-btn', prefixKey: 'aboPb18SelectedPrefix' },
 { key: 'abo9', boxId: 'abo-pricebox-9', attr: 'data-abo9-day', btnId: 'abo9-book-btn', prefixKey: 'aboPb9SelectedPrefix' }
 ];

 configs.forEach(cfg => {
 const box = document.getElementById(cfg.boxId);
 if (!box) return;

 box.querySelectorAll(`[${cfg.attr}]`).forEach(btn => {
 btn.addEventListener('click', () => {
 const nextDay = btn.getAttribute(cfg.attr);
 if (nextDay && aboPriceboxPricing[cfg.key][nextDay]) {
 aboPriceboxState[cfg.key] = nextDay;
 renderAboPriceboxes();
 }
 });
 });

 const bookBtn = document.getElementById(cfg.btnId);
 if (bookBtn) {
 bookBtn.addEventListener('click', () => {
 const msgEl = document.getElementById('gf-msg');
 if (!msgEl) return;

 const t = translations[currentLang] || translations.de;
 const mode = aboPriceboxState[cfg.key];
 const data = aboPriceboxPricing[cfg.key][mode];
 const dayLabel = mode === 'all' ? t.aboAllDays : t.aboWeekday;
 const autoNote = `${t[cfg.prefixKey]} ${dayLabel} (${formatEuroPrice(data.total)})`;

 if (!msgEl.value.trim() || msgEl.dataset.autoTariffNote === msgEl.value.trim()) {
 msgEl.value = autoNote;
 msgEl.dataset.autoTariffNote = autoNote;
 }
 });
 }
 });

 renderAboPriceboxes();
}

function renderAboPriceboxes() {
 const t = translations[currentLang] || translations.de;
 const configs = [
 { key: 'abo18', boxId: 'abo-pricebox-18', attr: 'data-abo18-day', valId: 'abo18-hero-value', saveId: 'abo18-save-pill', subId: 'abo18-hero-sub', subTplKey: 'aboPb18SubTpl' },
 { key: 'abo9', boxId: 'abo-pricebox-9', attr: 'data-abo9-day', valId: 'abo9-hero-value', saveId: 'abo9-save-pill', subId: 'abo9-hero-sub', subTplKey: 'aboPb9SubTpl' }
 ];

 configs.forEach(cfg => {
 const box = document.getElementById(cfg.boxId);
 if (!box) return;

 const mode = aboPriceboxState[cfg.key];
 const data = aboPriceboxPricing[cfg.key][mode];
 const dayLabel = mode === 'all' ? t.aboAllDays : t.aboWeekday;

 box.querySelectorAll(`[${cfg.attr}]`).forEach(btn => {
 const isActive = btn.getAttribute(cfg.attr) === mode;
 btn.classList.toggle('active', isActive);
 btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
 });

 const valEl = document.getElementById(cfg.valId);
 const saveEl = document.getElementById(cfg.saveId);
 const subEl = document.getElementById(cfg.subId);

 if (valEl) valEl.textContent = String(data.total);
 if (saveEl && t.aboPbSaveTpl) {
 saveEl.textContent = t.aboPbSaveTpl.replace('{save}', formatEuroPrice(data.save));
 }
 if (subEl && t[cfg.subTplKey]) {
 subEl.textContent = t[cfg.subTplKey]
 .replace('{perRound}', formatEuroDecimal(data.perRound))
 .replace('{dayLabel}', dayLabel);
 }
 });
}

function renderGreenfeePricebox() {
 const box = document.getElementById('gf-pricebox-18');
 if (!box) return;

 const t = translations[currentLang] || translations.de;
 const pricing = gfPriceboxPricing[gfPriceboxState.day];
 const activePrice = pricing[gfPriceboxState.tariff];

 // Update day toggle active state
 box.querySelectorAll('[data-gf-day]').forEach(btn => {
 const isActive = btn.getAttribute('data-gf-day') === gfPriceboxState.day;
 btn.classList.toggle('active', isActive);
 btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
 });

 // Update hero price & subtitle
 const heroValEl = document.getElementById('gf-pb-hero-value');
 const heroSubEl = document.getElementById('gf-pb-hero-sub');
 const tariffNameKey = {
 direct: 'gfPbTariffDirect',
 online: 'gfPbTariffOnline',
 partner: 'gfPbTariffPartner',
 hotel: 'gfPbTariffHotel'
 }[gfPriceboxState.tariff];
 const daySubLabel = gfPriceboxState.day === 'weekend' ? t.gfPbDayWeekendSub : t.gfPbDayWeekdaySub;

 if (heroValEl) heroValEl.textContent = String(activePrice);
 if (heroSubEl) {
 heroSubEl.textContent = `${t[tariffNameKey]} · ${t.gfPbHolesLabel} · ${daySubLabel}`;
 }

 // Update expand/collapse state (smooth Aufklapp-Box)
 const toggleBtn = document.getElementById('gf-pb-info-toggle');
 const panelEl = document.getElementById('gf-pb-panel');
 if (toggleBtn) toggleBtn.setAttribute('aria-expanded', gfPriceboxState.expanded ? 'true' : 'false');
 if (panelEl) {
 panelEl.classList.toggle('is-open', gfPriceboxState.expanded);
 panelEl.setAttribute('aria-hidden', gfPriceboxState.expanded ? 'false' : 'true');
 if (gfPriceboxState.expanded) {
 panelEl.removeAttribute('inert');
 } else {
 panelEl.setAttribute('inert', '');
 }
 }

 // Update non-selectable Listenpreis & Partnerkarte description
 const listPriceEl = document.getElementById('gf-pb-list-price');
 if (listPriceEl) listPriceEl.textContent = formatEuroPrice(pricing.list);

 const partnerDescEl = document.getElementById('gf-pb-desc-partner');
 if (partnerDescEl && t.gfPbTariffPartnerDescTpl) {
 partnerDescEl.textContent = t.gfPbTariffPartnerDescTpl.replace('{listPrice}', String(pricing.list));
 }

 // Update each selectable tariff price & active state
 const priceIds = {
 direct: 'gf-pb-price-direct',
 online: 'gf-pb-price-online',
 partner: 'gf-pb-price-partner',
 hotel: 'gf-pb-price-hotel'
 };
 Object.keys(priceIds).forEach(key => {
 const el = document.getElementById(priceIds[key]);
 if (el) el.textContent = formatEuroPrice(pricing[key]);
 });

 box.querySelectorAll('[data-gf-tariff]').forEach(btn => {
 const isActive = btn.getAttribute('data-gf-tariff') === gfPriceboxState.tariff;
 btn.classList.toggle('active', isActive);
 btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
 });
}

/* ==========================================================================
 1. Header Scroll Effect
 ========================================================================== */
function initHeaderScroll() {
 const header = document.getElementById('header');
 if (!header) return;

 window.addEventListener('scroll', () => {
 if (window.scrollY > 40) {
 header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
 header.style.padding = '10px 0';
 } else {
 header.style.boxShadow = 'none';
 header.style.padding = '';
 }
 });
}

/* ==========================================================================
 2. Mobile Navigation Toggle
 ========================================================================== */
function initMobileNav() {
 const toggleBtn = document.getElementById('mobile-menu-toggle');
 const mainNav = document.getElementById('main-nav');
 
 if (!toggleBtn || !mainNav) return;

 let backdrop = document.querySelector('.nav-backdrop');
 if (!backdrop) {
 backdrop = document.createElement('div');
 backdrop.className = 'nav-backdrop';
 document.body.appendChild(backdrop);
 }

 function toggleMenu(open) {
 const isOpen = open !== undefined ? open : !mainNav.classList.contains('open');
 mainNav.classList.toggle('open', isOpen);
 toggleBtn.classList.toggle('open', isOpen);
 backdrop.classList.toggle('open', isOpen);
 document.body.style.overflow = isOpen ? 'hidden' : '';
 }

 toggleBtn.addEventListener('click', () => toggleMenu());
 backdrop.addEventListener('click', () => toggleMenu(false));

 mainNav.querySelectorAll('a').forEach(link => {
 link.addEventListener('click', () => toggleMenu(false));
 });

 document.addEventListener('keydown', (e) => {
 if (e.key === 'Escape' && mainNav.classList.contains('open')) {
 toggleMenu(false);
 }
 });
}

/* ==========================================================================
 3. Preselect Service in Booking Form from Greenfee Cards
 ========================================================================== */
function initPreselectHandlers() {
 const selectBox = document.getElementById('gf-type');
 if (!selectBox) return;

 document.querySelectorAll('[data-preselect]').forEach(btn => {
 btn.addEventListener('click', () => {
 const category = btn.getAttribute('data-preselect');
 if (category && selectBox) {
 selectBox.value = category;
 }
 });
 });
}

/* ==========================================================================
 4. Set Minimum Date to Today for Date Picker
 ========================================================================== */
function initDatePickerMin() {
 const dateInput = document.getElementById('gf-date');
 if (!dateInput) return;

 const today = new Date().toISOString().split('T')[0];
 dateInput.min = today;
 if (!dateInput.value) {
 dateInput.value = today;
 }
}

/* ==========================================================================
 5. Booking / Startzeit Form Handler (mailto generator)
 ========================================================================== */
function initBookingForm() {
	const form = document.getElementById('guest-inquiry-form');
	if (!form) return;

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		const type = document.getElementById('gf-type').value;
		const date = document.getElementById('gf-date').value;
		const time = document.getElementById('gf-time').value.trim();
		const players = document.getElementById('gf-players').value;
		const carts = document.getElementById('gf-carts').value;
		const name = document.getElementById('gf-name').value.trim();
		const phone = document.getElementById('gf-phone').value.trim();
		const email = document.getElementById('gf-email').value.trim();
		const msg = document.getElementById('gf-msg').value.trim();

		if (!name || !phone || !email || !date) {
			const reqMsg = currentLang === 'en' ? 'Please fill in all required fields.' : (currentLang === 'nl' ? 'Vul alstublieft alle verplichte velden in.' : 'Bitte füllen Sie alle Pflichtfelder aus.');
			alert(reqMsg);
			return;
		}

		const subject = encodeURIComponent(`[via Webseite] Startzeit / Gast-Anfrage: ${type} am ${date} - ${name}`);
		
		const bodyText = 
`Hallo Team Wissmannshof,

ich möchte eine Startzeit / Gast-Buchung anfragen (via Webseite):

- Angebot / Runde: ${type}
- Wunschdatum: ${date}
- Wunsch-Uhrzeit: ${time || 'Flexibel / nach Verfügbarkeit'}
- Anzahl Spieler: ${players}
- E-Carts: ${carts}

Kontaktdaten:
- Name: ${name}
- Telefon: ${phone}
- E-Mail: ${email}

${msg ? `Besondere Wünsche / Anmerkungen:\n${msg}\n\n` : ''}====================================================
Hinweis: Diese Anfrage wurde über das Online-Formular auf wissmannshof.golf (via Webseite) gesendet.
Mit freundlichen Grüßen,
${name}`;

		const body = encodeURIComponent(bodyText);
		window.location.href = `mailto:info@wissmannshof.de?subject=${subject}&body=${body}`;
		form.reset();
	});
}
