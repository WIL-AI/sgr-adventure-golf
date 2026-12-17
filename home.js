/**
 * Sport- und Golf-Resort Gut Wissmannshof - Homepage Scripts & Bilingual Controller (DE / EN)
 */

(function () {
    'use strict';

    // State
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    let currentLang = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
    if (currentLang !== 'en' && currentLang !== 'nl' && currentLang !== 'de') currentLang = 'de';

    // Translations Dictionary for Homepage
    const I18N_HOME = {
        de: {
            // Top Bar
            topBarCourseStatus: '<span class="badge-live-dot"></span><strong>Platz geöffnet</strong> · Sommergrüns',
            topBarGolfSec: 'Golfsekretariat: <a href="tel:+495543999335">+49 (0) 55 43 / 999 335</a>',
            topBarHotel: 'Hotel &amp; Restaurant: <a href="tel:+4955439992239">+49 (0) 55 43 / 999 22 39</a>',
            topBarPcCad: 'PC CADDIE Startzeiten ↗',
            topBarGuest: 'Gast-Info',
            topBarMember: 'Mitglied werden',

            // Navigation
            navHome: 'HOME',
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Mitglied werden',
            navGuest: 'Gast-Info',
            navAcademy: 'Akademie',
            navNews: 'WiHo-News',
            navCareer: 'Karriere',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Startzeit buchen',

            // Christmas Bauble & Service Highlights
            xmasEyebrow: '✦ Weihnachten im Resort ✦',
            xmasHeading: 'Gutschein<br>verschenken',
            xmasSubtext: 'Das passende Geschenk für Golfer &amp; Familien',
            xmasBtn: 'Gutscheine kaufen →',
            xmasMobEyebrow: '✦ Weihnachten im Resort',
            xmasMobHeading: 'Gutscheine: Das passende Geschenk',
            xmasMobBtn: 'Jetzt entdecken →',
            hlVoucherTag: 'Gutschein-Shop',
            hlVoucherTitle: 'Gutscheine online kaufen',
            hlVoucherText: 'Das persönliche Geschenk für Golfer &amp; Abenteurer (Golfplatz, Pro Shop, Golfakademie &amp; Adventure Golf). Sofort als Print@Home PDF ausdrucken.',
            hlVoucherBtn: 'Gutscheine entdecken →',
            hlVoucherHint: '<strong>Hinweis:</strong> Gutscheine für Hotel &amp; Restaurant (eigenständige Bereiche) erhalten Sie direkt auf der dortigen Webseite:',
            hlVoucherHotelBtn: 'Hotel &amp; Restaurant Gutscheine ↗',
            hlAppTag: 'PC CADDIE App',
            hlAppTitle: 'Deine PC CADDIE App kann mehr',
            hlAppText: 'Bälle direkt am Automaten ziehen, Gutscheine kaufen, Startzeiten, Kurse &amp; Events auf Gut Wissmannshof mobil verwalten.',
            hlAppBtn: 'Zur App-Übersicht →',
            practiceAppBtn: 'Bälle per App am Automaten ziehen →',
            footerServicesHeading: 'Online-Services &amp; Gutscheine',
            footerLinkVouchers: 'Gutscheine online kaufen',
            footerLinkApp: 'PC CADDIE App Übersicht',
            footerLinkTeeTimes: 'Startzeiten online reservieren',
            footerLinkGuestInfo: 'Gast-Informationen &amp; Greenfee',
            footerVoiceLabel: 'Digitale Rezeption (24/7):',
            footerVoiceLink: 'Jetzt im Browser sprechen →',

            // Hero Section
            heroOpeningLabel: 'Aktuelle Öffnungszeit:',
            heroBadge: 'Willkommen im Golfresort',
            heroTitle: 'Gut Wissmannshof',
            heroLead: 'Golf. Hotel. Natur. An einem Ort.',
            heroBtnGuest: 'Resort entdecken →',
            heroMemberTitle: 'Mitgliedschaft, wie sie sein sollte.',
            heroMemberText: 'Keine Aufnahmegebühr · Keine Umlagen · Schnuppern statt verpflichten',
            heroMemberLink: 'Jetzt Mitglied werden →',
            heroBtnTee: 'Startzeit reservieren',
            heroBtnVoice: '<span class="voice-pulse-orb"></span> 24/7 Rezeption fragen →',
            heroBtnGolf: 'Golfplatz &amp; Bahnen',
            heroBtnHotel: 'Hotel &amp; Zimmer buchen ↗',
            heroBtnNews: 'Aktuelles &amp; News',

            // News Ticker
            newsTickerBadge: 'Aktuell',
            newsTickerLabel: 'News aus dem Resort:',
            newsTickerHeadline: '<a href="news.html">Stefan Quirmbach startet als „Signature Pro“ im Gut Wissmannshof</a>',
            newsTickerLink: 'Alle Neuigkeiten &amp; Turniere ansehen →',

            // Welcome Section
            welcomeTag: 'Sport- und Golf-Resort Gut Wissmannshof',
            welcomeTitle: 'Herzlich Willkommen',
            welcomeLead: 'Golf. Hotel. Genuss. An einem Ort.',
            welcomeText: `Manche Orte bieten einen Platz. Wir bieten mehr.<br><br>Das <strong>Sport- und Golf-Resort Gut Wissmannshof</strong> verbindet erstklassigen Golfsport mit echtem Hotelkomfort und einer Gastronomie, die den Abend nach der Runde zu einem eigenen Erlebnis macht. Eingebettet in eine Landschaft, die schon beim Anblick entspannt.<br><br>Wer hier ankommt, merkt schnell: Das ist kein gewöhnlicher Golfclub. Das ist ein Ort, an dem alles zusammenpasst.<br><br>Ob Sie Mitglied sind, als Gast vorbeikommen oder Golf gerade erst für sich entdecken – Sie sind willkommen. Immer. Ohne Vorbedingungen.`,
            welcomeCta: 'Informationen für Gäste →',

            // Status Bar
            shopTitle: 'Öffnungszeiten Shop',
            shopVal: 'täglich 08–18 Uhr',
            trolleyTitle: 'Trolleys',
            trolleyVal: '<span class="status-dot-green"></span> erlaubt',
            cartTitle: 'Carts',
            cartVal: '<span class="status-dot-green"></span> erlaubt',
            courseStatusTitle: 'Platzstatus',
            courseStatusVal: '<span class="status-dot-green"></span> geöffnet',
            calendarTitle: 'Wettspielkalender',
            calendarNotice: 'Wir arbeiten aktuell am Kalender 2027, den wir Ende Januar 2027 veröffentlichen werden.',
            restaurantTitle: 'Restaurant',
            restaurantVal: 'Tisch reservieren',
            menuLink: 'Wochenkarte ↗',

            // Quick Services
            quickTag: 'Ihr Einstieg',
            quickTitle: 'Für jeden das passende Erlebnis',
            quickSubtitle: 'Wählen Sie Ihren persönlichen Einstieg in das Sport- & Golf-Resort Gut Wissmannshof',
            quickTeeTitle: 'Ich bin Gastspieler',
            quickTeeText: 'Spielen Sie unseren 18-Loch Resort Course & Canyon Kurs. Startzeiten bequem online reservieren.',
            quickTeeBtn: 'Gast-Info & Startzeiten →',
            quickIntroTitle: 'Ich will Golf lernen',
            quickIntroText: 'Entdecken Sie Golf mit unseren PGA-Profis: Schnupperkurse, DGV-Platzreife und moderne Übungsanlagen.',
            quickIntroBtn: 'Golfakademie entdecken →',
            quickLessonTitle: 'Hotel, Genuss & Freizeit',
            quickLessonText: 'Übernachten im Resorthotel, regionale Küche auf der Seeterrasse und 18-Loch Adventure Golf für die ganze Familie.',
            quickLessonBtn: 'Hotel Wissmannshof ↗',
            quickMemberTitle: 'Mein Golf-Zuhause',
            quickMemberText: 'Werden Sie Teil unserer Golffamilie: 0 € Aufnahmegebühr, keine Umlagen und 12 Monate Schnupperphase.',
            quickMemberBtn: 'Mitgliedschaft ansehen →',

            // Course Section & Slider
            courseTag: '18-Loch Resort Course & Canyon Academy Kurs',
            courseTitle: 'Unser Golfplatz',
            courseLead: 'Ein erstklassiger Resort Course, der Golferherzen höher schlagen lässt. Perfekt gepflegt, strategisch anspruchsvoll und landschaftlich beeindruckend.',
            slide1Title: 'Spektakuläre Resort-Bahnen',
            slide1Text: 'Strategisch platzierte Bunker und modellierte Fairways inmitten herrlicher Naturkulisse.',
            slide2Title: 'Wasserhindernisse &amp; Panorama',
            slide2Text: 'Anspruchsvolle Bahnen und kristallklare Seen fügen sich harmonisch in die Landschaft ein.',
            slide3Title: 'Golfen im Einklang mit der Natur',
            slide3Text: 'Ausgezeichnet mit Golf &amp; Natur – ein Paradies für Golfer und Tierwelt.',
            slide4Title: 'Goldene Abendstunden',
            slide4Text: 'Unvergessliche Momente bei Sonnenuntergang direkt auf der Golfanlage.',

            courseHl1Title: '18-Loch Resort Course',
            courseHl1Text: 'Ein anspruchsvolles Layout mit spektakulären Bahnen, die jedem Handicap Freude bereiten.',
            courseHl1Link: 'Zum Platzüberblick →',
            courseHl2Title: 'Putting &amp; Chipping Green',
            courseHl2Text: 'Perfekte Trainingsmöglichkeiten für Ihr kurzes Spiel auf originalgetreuen Grüns.',
            courseHl2Link: 'Übungsanlagen ansehen →',
            courseHl3Title: 'Turniere &amp; Events',
            courseHl3Text: 'Regelmäßige Club-Turniere, hochkarätige Meisterschaften und gesellige After-Work-Runden.',
            courseHl3Link: 'Turniere &amp; News →',

            // Practice Section
            practiceTag: 'Training &amp; Akademie',
            practiceTitle: 'Driving Range &amp; Practice',
            practiceText: 'Unsere moderne Driving Range bietet optimale Bedingungen für Ihr Training. 25 überdachte Abschlagplätze, Zielgrüns auf verschiedenen Distanzen und hochwertige Übungsbälle garantieren effektives Training bei jedem Wetter.',
            practiceItem1: 'Überdachte Abschlagplätze mit Ballautomaten',
            practiceItem2: 'Putting Green mit verschiedenen Breaks',
            practiceItem3: 'Chipping-Bereich mit Bunkern',
            practiceScorecardBtn: 'Golfakademie &amp; Kurse →',
            practiceAcademyBtn: 'Golfakademie &amp; Kurse →',
            practiceHoleByHoleBtn: 'Übungsanlagen &amp; Driving Range →',
            practiceFacilitiesBtn: 'Übungsanlagen &amp; Driving Range →',

            // Hotel & Resort Section
            hotelTag: 'Wohnen &amp; Genießen',
            hotelTitle: 'Resort &amp; Hotel',
            hotelLead: 'Genießen Sie erstklassigen Komfort und Gastfreundschaft in unserem Resort. Perfekt für Golf-Urlaube, Events und erholsame Auszeiten.',
            cardRoomTitle: 'Komfortable Zimmer &amp; Suiten',
            cardRoomText: '57 individuell gestaltete Zimmer &amp; Suiten mit Blick auf den Golfplatz. Jedes Zimmer mit eigenem Charakter – kostenfreies WLAN und Parkplätze inklusive.',
            cardRoomBtnBook: 'Zimmer buchen ↗',
            cardRoomBtnDetails: 'Details',
            cardGastroTitle: 'Gastronomie &amp; Kulinarik',
            cardGastroText: 'Regionale Spezialitäten, saisonale Menüs und erlesene Weine. Herrliche Sonnenterrasse mit 120 Sitzplätzen mit Panoramablick auf das 18. Grün.',
            cardGastroBtnBook: 'Tisch reservieren ↗',
            cardGastroBtnMenu: 'Speisekarte',
            cardAdvTitle: 'Adventure Golf &amp; Familie',
            cardAdvText: '18 spektakuläre Adventure-Golf-Bahnen mit Piratenschiff, Safaripfad und Wasserhindernissen – der Riesenspaß für die ganze Familie und Firmenevents.',
            cardAdvBtn: 'Adventure Golf entdecken',

            // Contact Section
            contactTag: 'Wir sind für Sie da',
            contactTitle: 'Kontakt &amp; Anreise',
            contactLead: 'Haben Sie Fragen oder Wünsche? Kontaktieren Sie uns gerne jederzeit.',
            contactSecTitle: 'Sport- &amp; Golf-Resort Sekretariat',
            contactHotelTitle: 'Hotel &amp; Restaurant',
            contactAcadTitle: 'Golfakademie',
            contactAddressTitle: 'Adresse',
            contactFormHeading: 'Lassen Sie eine Nachricht da!',
            contactFormSub: 'Wir antworten Ihnen schnellstmöglich.',
            formLabelName: 'Ihr Name *',
            formPlaceholderName: 'Vor- und Nachname',
            formLabelEmail: 'Ihre E-Mail-Adresse *',
            formPlaceholderEmail: 'name@beispiel.de',
            formLabelMsg: 'Ihre Nachricht *',
            formPlaceholderMsg: 'Wie können wir Ihnen weiterhelfen?',
            formSubmitBtn: 'Nachricht absenden',
            formSuccessMsg: 'Vielen Dank! Ihre Nachricht wurde an info@wissmannshof.de übermittelt. Wir melden uns schnellstmöglich bei Ihnen.',

            // Footer
            footerSubtext: '18-Loch Resort Course, Canyon Academy Kurs, Adventure Golf &amp; Premium-Resorthotel.',
            footerContactHeading: 'Direktkontakt &amp; Anreise',
            footerLegalHeading: 'Rechtliches &amp; Information',
            footerImprint: 'Impressum',
            footerPrivacy: 'Datenschutz',
            footerCareer: 'Karriere im Resort',
            footerCookies: 'Cookie-Einstellungen',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle Rechte vorbehalten.',
            footerTagline: 'Besser als gut. Ihr Premium-Golf-Erlebnis.'
        },
        en: {
            // Top Bar
            topBarCourseStatus: '<span class="badge-live-dot"></span><strong>Course Open</strong> · Summer Greens',
            topBarGolfSec: 'Golf Office: <a href="tel:+495543999335">+49 (0) 55 43 / 999 335</a>',
            topBarHotel: 'Hotel &amp; Restaurant: <a href="tel:+4955439992239">+49 (0) 55 43 / 999 22 39</a>',
            topBarPcCad: 'PC CADDIE Tee Times ↗',
            topBarGuest: 'Guest Info',
            topBarMember: 'Membership',

            // Navigation
            navHome: 'HOME',
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Membership',
            navGuest: 'Guest Info',
            navAcademy: 'Academy',
            navNews: 'WiHo-News',
            navCareer: 'Careers',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Book Tee Time',

            // Christmas Bauble & Service Highlights
            xmasEyebrow: '✦ Christmas at the Resort ✦',
            xmasHeading: 'Gift a<br>Voucher',
            xmasSubtext: 'The perfect gift for golfers &amp; families',
            xmasBtn: 'Buy Vouchers →',
            xmasMobEyebrow: '✦ Christmas at the Resort',
            xmasMobHeading: 'Vouchers: The Perfect Gift',
            xmasMobBtn: 'Discover Now →',
            hlVoucherTag: 'Voucher Shop',
            hlVoucherTitle: 'Buy Vouchers Online',
            hlVoucherText: 'The personal gift for golfers &amp; adventurers (Golf Course, Pro Shop, Golf Academy &amp; Adventure Golf). Print immediately as Print@Home PDF.',
            hlVoucherBtn: 'Discover Vouchers →',
            hlVoucherHint: '<strong>Note:</strong> Vouchers for Hotel &amp; Restaurant (independent businesses) can be ordered directly on their website:',
            hlVoucherHotelBtn: 'Hotel &amp; Restaurant Vouchers ↗',
            hlAppTag: 'PC CADDIE App',
            hlAppTitle: 'Your PC CADDIE App Can Do More',
            hlAppText: 'Get range balls directly from the dispenser, buy vouchers, and manage tee times, courses &amp; events at Gut Wissmannshof on your phone.',
            hlAppBtn: 'App Overview →',
            practiceAppBtn: 'Get range balls via App →',
            footerServicesHeading: 'Online Services &amp; Vouchers',
            footerLinkVouchers: 'Buy Vouchers Online',
            footerLinkApp: 'PC CADDIE App Overview',
            footerLinkTeeTimes: 'Book Tee Times Online',
            footerLinkGuestInfo: 'Guest Info &amp; Green Fees',
            footerVoiceLabel: 'Digital Reception (24/7):',
            footerVoiceLink: 'Speak in Browser Now →',

            // Hero Section
            heroOpeningLabel: 'Current Opening Hours:',
            heroBadge: 'Welcome to the Golf Resort',
            heroTitle: 'Gut Wissmannshof',
            heroLead: 'Golf. Hotel. Nature. All in One Place.',
            heroBtnGuest: 'Discover Resort →',
            heroMemberTitle: 'Membership as it should be.',
            heroMemberText: 'No entry fee · No assessments · Try before you commit',
            heroMemberLink: 'Become a Member →',
            heroBtnTee: 'Reserve Tee Time',
            heroBtnVoice: '<span class="voice-pulse-orb"></span> Ask 24/7 Reception →',
            heroBtnGolf: 'Golf Course &amp; Holes',
            heroBtnHotel: 'Book Hotel &amp; Rooms ↗',
            heroBtnNews: 'Resort News',

            // News Ticker
            newsTickerBadge: 'Latest',
            newsTickerLabel: 'Resort News:',
            newsTickerHeadline: '<a href="news.html">Stefan Quirmbach joins Gut Wissmannshof as „Signature Pro“</a>',
            newsTickerLink: 'View all news &amp; tournaments →',

            // Welcome Section
            welcomeTag: 'Sport- and Golf Resort Gut Wissmannshof',
            welcomeTitle: 'A Hearty Welcome',
            welcomeLead: 'Golf. Hotel. Fine Dining. All in One Place.',
            welcomeText: `Some places offer a course. We offer more.<br><br>The <strong>Sport- and Golf Resort Gut Wissmannshof</strong> combines world-class golf with authentic hotel hospitality and gastronomy that turns post-round evenings into unforgettable experiences. Set amidst breathtaking nature that relaxes you from the very first view.<br><br>Arriving here, you quickly realize: this is no ordinary golf club. It is a destination where everything harmonizes perfectly.<br><br>Whether you are a member, a visiting guest, or discovering golf for the first time – you are always warmly welcome. Without preconditions.`,
            welcomeCta: 'Information for Guests →',

            // Status Bar
            shopTitle: 'Pro Shop Hours',
            shopVal: 'Daily 08:00–18:00',
            trolleyTitle: 'Trolleys',
            trolleyVal: '<span class="status-dot-green"></span> permitted',
            cartTitle: 'Carts',
            cartVal: '<span class="status-dot-green"></span> permitted',
            courseStatusTitle: 'Course Status',
            courseStatusVal: '<span class="status-dot-green"></span> open',
            calendarTitle: 'Tournament Calendar',
            calendarNotice: 'We are currently working on the 2027 calendar, which we will publish at the end of January 2027.',
            restaurantTitle: 'Restaurant',
            restaurantVal: 'Book a Table',
            menuLink: 'Weekly Menu ↗',

            // Quick Services
            quickTag: 'Your Gateway',
            quickTitle: 'Experiences Tailored to You',
            quickSubtitle: 'Choose your personal pathway into Gut Wissmannshof Golf Resort',
            quickTeeTitle: 'Visiting Guests',
            quickTeeText: 'Play our 18-hole Resort Course and Canyon Course. Reserve tee times comfortably online.',
            quickTeeBtn: 'Guest Info & Tee Times →',
            quickIntroTitle: 'Learn Golf',
            quickIntroText: 'Discover golf with our PGA pros: introductory clinics, DGV license courses, and top practice facilities.',
            quickIntroBtn: 'Discover Academy →',
            quickLessonTitle: 'Hotel, Dining & Leisure',
            quickLessonText: 'Relax at the resort hotel, savor cuisine on the lake terrace, and enjoy 18-hole Adventure Golf.',
            quickLessonBtn: 'Hotel Wissmannshof ↗',
            quickMemberTitle: 'Your Golf Home',
            quickMemberText: 'Join our welcoming golf community with 0 € initiation fee, transparent dues, and 12-month trial.',
            quickMemberBtn: 'View Membership →',

            // Course Section & Slider
            courseTag: '18-Hole Resort Course & Canyon Academy Course',
            courseTitle: 'Our Golf Course',
            courseLead: 'A premier resort course designed to inspire players of every handicap. Pristine conditioning, strategic variety, and breathtaking countryside vistas.',
            slide1Title: 'Spectacular Resort Course',
            slide1Text: 'Strategically placed bunkers and undulating fairways framed by majestic nature.',
            slide2Title: 'Water Hazards &amp; Panoramic Views',
            slide2Text: 'Challenging holes and crystal-clear lakes blend seamlessly into the picturesque landscape.',
            slide3Title: 'Golf in Harmony with Nature',
            slide3Text: 'Certified by Golf &amp; Nature – a sanctuary for wildlife and golfers alike.',
            slide4Title: 'Golden Hour Splendor',
            slide4Text: 'Unforgettable moments watching the sunset right across the golf estate.',

            courseHl1Title: '18-Hole Resort Course',
            courseHl1Text: 'A captivating layout featuring signature holes that delight all skill levels.',
            courseHl1Link: 'Explore Course Layout →',
            courseHl2Title: 'Putting &amp; Chipping Greens',
            courseHl2Text: 'First-class training amenities with realistic greens to sharpen your short game.',
            courseHl2Link: 'View Practice Facilities →',
            courseHl3Title: 'Tournaments &amp; Events',
            courseHl3Text: 'Regular club championships, premier charity invitationals, and social sundowner rounds.',
            courseHl3Link: 'Tournaments &amp; News →',

            // Practice Section
            practiceTag: 'Training &amp; Golf Academy',
            practiceTitle: 'Driving Range &amp; Practice',
            practiceText: 'Our state-of-the-art practice facility offers ideal training conditions year-round. 25 covered bays, target greens at varied distances, and premium practice balls ensure maximum progress in any weather.',
            practiceItem1: 'Covered hitting bays with automated ball dispensers',
            practiceItem2: 'Expansive putting green with varied contours',
            practiceItem3: 'Dedicated chipping area with practice bunkers',
            practiceScorecardBtn: 'Golf Academy &amp; Lessons →',
            practiceAcademyBtn: 'Golf Academy &amp; Lessons →',
            practiceHoleByHoleBtn: 'Practice Facilities &amp; Range →',
            practiceFacilitiesBtn: 'Practice Facilities &amp; Range →',

            // Hotel & Resort Section
            hotelTag: 'Stay &amp; Indulge',
            hotelTitle: 'Resort &amp; Hotel',
            hotelLead: 'Experience genuine warmth and upscale comfort. The perfect destination for golf getaways, weddings, and relaxing retreats.',
            cardRoomTitle: 'Comfortable Rooms &amp; Suites',
            cardRoomText: '57 boutique rooms and suites overlooking the fairways. Free high-speed Wi-Fi and ample parking included.',
            cardRoomBtnBook: 'Book a Room ↗',
            cardRoomBtnDetails: 'Details',
            cardGastroTitle: 'Cuisine &amp; Dining',
            cardGastroText: 'Regional culinary highlights, seasonal menus, and select cellar wines. Enjoy our 120-seat sun terrace facing the 18th green.',
            cardGastroBtnBook: 'Reserve Table ↗',
            cardGastroBtnMenu: 'Menu',
            cardAdvTitle: 'Adventure Golf &amp; Family',
            cardAdvText: '18 themed miniature adventure holes featuring pirate ships, safari trails, and water hazards – tremendous fun for all ages.',
            cardAdvBtn: 'Discover Adventure Golf',

            // Contact Section
            contactTag: 'We Are Here for You',
            contactTitle: 'Contact &amp; Location',
            contactLead: 'Have questions or special requests? Feel free to get in touch with us anytime.',
            contactSecTitle: 'Resort &amp; Golf Secretariat',
            contactHotelTitle: 'Hotel &amp; Restaurant',
            contactAcadTitle: 'Golf Academy',
            contactAddressTitle: 'Address',
            contactFormHeading: 'Send us a Message',
            contactFormSub: 'We will respond to your inquiry as quickly as possible.',
            formLabelName: 'Your Name *',
            formPlaceholderName: 'First and Last Name',
            formLabelEmail: 'Your E-Mail Address *',
            formPlaceholderEmail: 'name@example.com',
            formLabelMsg: 'Your Message *',
            formPlaceholderMsg: 'How can we help you?',
            formSubmitBtn: 'Send Message',
            formSuccessMsg: 'Thank you! Your message has been sent to info@wissmannshof.de. We will get back to you as soon as possible.',

            // Footer
            footerSubtext: '18-Hole Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Resort.',
            footerContactHeading: 'Contact &amp; Arrival',
            footerLegalHeading: 'Legal &amp; Information',
            footerImprint: 'Imprint',
            footerPrivacy: 'Privacy Policy',
            footerCareer: 'Careers at Resort',
            footerCookies: 'Cookie Settings',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. All rights reserved.',
            footerTagline: 'Better than good. Your premier golf experience.'
        },
        nl: {
            // Top Bar
            topBarCourseStatus: '<span class="badge-live-dot"></span><strong>Baan geopend</strong> · Zomergreens',
            topBarGolfSec: 'Golfsecretariaat: <a href="tel:+495543999335">+49 (0) 55 43 / 999 335</a>',
            topBarHotel: 'Hotel &amp; Restaurant: <a href="tel:+4955439992239">+49 (0) 55 43 / 999 22 39</a>',
            topBarPcCad: 'PC CADDIE Starttijden ↗',
            topBarGuest: 'Gastinfo',
            topBarMember: 'Lid worden',

            // Navigation
            navHome: 'HOME',
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Lid worden',
            navGuest: 'Gastinfo',
            navAcademy: 'Academie',
            navNews: 'WiHo-Nieuws',
            navCareer: 'Vacatures',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Starttijd boeken',

            // Christmas Bauble & Service Highlights
            xmasEyebrow: '✦ Kerst in het Resort ✦',
            xmasHeading: 'Cadeaubon<br>schenken',
            xmasSubtext: 'Het ideale cadeau voor golfers &amp; gezinnen',
            xmasBtn: 'Cadeaubonnen kopen →',
            xmasMobEyebrow: '✦ Kerst in het Resort',
            xmasMobHeading: 'Cadeaubonnen: Het ideale cadeau',
            xmasMobBtn: 'Nu ontdekken →',
            hlVoucherTag: 'Cadeaubon-Shop',
            hlVoucherTitle: 'Cadeaubonnen online kopen',
            hlVoucherText: 'Het persoonlijke cadeau voor golfers &amp; avonturiers (Golfbaan, Pro Shop, Golfacademie &amp; Adventure Golf). Direct als Print@Home PDF afdrukken.',
            hlVoucherBtn: 'Cadeaubonnen ontdekken →',
            hlVoucherHint: '<strong>Let op:</strong> Cadeaubonnen voor Hotel &amp; Restaurant (zelfstandige bedrijven) kunt u rechtstreeks op hun website bestellen:',
            hlVoucherHotelBtn: 'Hotel &amp; Restaurant Cadeaubonnen ↗',
            hlAppTag: 'PC CADDIE App',
            hlAppTitle: 'Uw PC CADDIE App kan nu meer',
            hlAppText: 'Direct ballen uit de ballenautomaat halen, cadeaubonnen kopen en starttijden, cursussen &amp; evenementen op Gut Wissmannshof mobiel beheren.',
            hlAppBtn: 'Naar app-overzicht →',
            practiceAppBtn: 'Ballen via de app bij de automaat halen →',
            footerServicesHeading: 'Online Services &amp; Cadeaubonnen',
            footerLinkVouchers: 'Cadeaubonnen online kopen',
            footerLinkApp: 'PC CADDIE App Overzicht',
            footerLinkTeeTimes: 'Starttijden online reserveren',
            footerLinkGuestInfo: 'Gastinformatie &amp; Greenfee',
            footerVoiceLabel: 'Digitale receptie (24/7):',
            footerVoiceLink: 'Nu in de browser spreken →',

            // Hero Section
            heroOpeningLabel: 'Actuele openingstijden:',
            heroBadge: 'Welkom bij het Golfresort',
            heroTitle: 'Gut Wissmannshof',
            heroLead: 'Golf. Hotel. Natuur. Op één plek.',
            heroBtnGuest: 'Resort ontdekken →',
            heroMemberTitle: 'Lidmaatschap zoals het hoort.',
            heroMemberText: 'Geen inschrijfgeld · Geen extra heffingen · Vrijblijvend kennismaken',
            heroMemberLink: 'Nu lid worden →',
            heroBtnTee: 'Starttijd reserveren ↗',
            heroBtnVoice: '<span class="voice-pulse-orb"></span> 24/7 Receptie vragen →',
            heroBtnGolf: 'Golfbaan &amp; Holes',
            heroBtnHotel: 'Hotel &amp; Kamers boeken ↗',
            heroBtnNews: 'Actueel &amp; Nieuws',

            // News Ticker
            newsTickerBadge: 'Actueel',
            newsTickerLabel: 'Nieuws uit het resort:',
            newsTickerHeadline: '<a href="news.html">Stefan Quirmbach start als „Signature Pro“ op Gut Wissmannshof</a>',
            newsTickerLink: 'Alle nieuws &amp; toernooien bekijken →',

            // Welcome Section
            welcomeTag: 'Sport- en Golf-Resort Gut Wissmannshof',
            welcomeTitle: 'Hartelijk Welkom',
            welcomeLead: 'Golf. Hotel. Genieten. Op één plek.',
            welcomeText: `Sommige plekken bieden een golfbaan. Wij bieden meer.<br><br>Het <strong>Sport- en Golf-Resort Gut Wissmannshof</strong> combineert eersteklas golfsport met oprecht hotelcomfort en een gastronomie die de avond na de ronde tot een eigen belevenis maakt. Ingebed in een landschap dat al bij de eerste aanblik rust geeft.<br><br>Wie hier aankomt, merkt het meteen: dit is geen gewone golfclub. Dit is een plek waar alles samenkomt.<br><br>Of u nu lid bent, als gast langskomt of golf net voor uzelf ontdekt – u bent altijd welkom. Zonder voorwaarden.`,
            welcomeCta: 'Informatie voor gasten →',

            // Status Bar
            shopTitle: 'Openingstijden Shop',
            shopVal: 'dagelijks 08–18 uur',
            trolleyTitle: 'Trolleys',
            trolleyVal: '<span class="status-dot-green"></span> toegestaan',
            cartTitle: 'Carts',
            cartVal: '<span class="status-dot-green"></span> toegestaan',
            courseStatusTitle: 'Baanstatus',
            courseStatusVal: '<span class="status-dot-green"></span> geopend',
            calendarTitle: 'Wedstrijdkalender',
            calendarNotice: 'Wij werken momenteel aan de wedstrijdkalender 2027, die wij eind januari 2027 publiceren.',
            calendarLink: 'Kalender 2026 ↗',
            restaurantTitle: 'Restaurant',
            restaurantVal: 'Tafel reserveren',
            menuLink: 'Weekmenu ↗',

            // Quick Services
            quickTag: 'Uw instap',
            quickTitle: 'Voor iedereen de passende belevenis',
            quickSubtitle: 'Kies uw persoonlijke kennismaking met Sport- &amp; Golf-Resort Gut Wissmannshof',
            quickTeeTitle: 'Ik ben gastspeler',
            quickTeeText: 'Speel onze 18-holes Resort Course &amp; Canyon Course. Starttijden gemakkelijk online reserveren.',
            quickTeeBtn: 'Gastinfo &amp; Starttijden →',
            quickIntroTitle: 'Ik wil golf leren',
            quickIntroText: 'Ontdek golf met onze PGA-professionals: kennismakingscursussen, baanpermissie (GVB/DGV) en moderne oefenfaciliteiten.',
            quickIntroBtn: 'Golfacademie ontdekken →',
            quickLessonTitle: 'Hotel, Genieten &amp; Vrije tijd',
            quickLessonText: 'Overnachten in het resorthotel, regionale keuken op het meerterras en 18-holes Adventure Golf voor het hele gezin.',
            quickLessonBtn: 'Hotel Wissmannshof ↗',
            quickMemberTitle: 'Mijn golf-thuis',
            quickMemberText: 'Word lid van onze golffamilie: € 0 inschrijfgeld, geen extra heffingen en 12 maanden proeflidmaatschap.',
            quickMemberBtn: 'Lidmaatschap bekijken →',

            // Course Section & Slider
            courseTag: '18-Holes Resort Course &amp; Canyon Academy Course',
            courseTitle: 'Onze Golfbaan',
            courseLead: 'Een eersteklas Resort Course die golfersharten sneller doet kloppen. Perfect onderhouden, strategisch uitdagend en landschappelijk indrukwekkend.',
            slide1Title: 'Spectaculaire Resort-holes',
            slide1Text: 'Strategisch geplaatste bunkers en glooiende fairways te midden van een prachtige natuur.',
            slide2Title: 'Waterhindernissen &amp; Panorama',
            slide2Text: 'Uitdagende holes en kristalheldere meren passen harmonieus in het landschap.',
            slide3Title: 'Golfen in harmonie met de natuur',
            slide3Text: 'Onderscheiden met Golf &amp; Natur – een paradijs voor golfers en dieren.',
            slide4Title: 'Gouden avonduren',
            slide4Text: 'Onvergetelijke momenten bij zonsondergang direct op de golfbaan.',

            courseHl1Title: '18-Holes Resort Course',
            courseHl1Text: 'Een uitdagende lay-out met spectaculaire holes die elke handicap plezier bezorgen.',
            courseHl1Link: 'Naar baanoverzicht →',
            courseHl2Title: 'Putting &amp; Chipping Green',
            courseHl2Text: 'Perfecte trainingsmogelijkheden voor uw korte spel op realistische greens.',
            courseHl2Link: 'Oefenfaciliteiten bekijken →',
            courseHl3Title: 'Toernooien &amp; Events',
            courseHl3Text: 'Regelmatige clubwedstrijden, kampioenschappen en gezellige after-work rondes.',
            courseHl3Link: 'Toernooien &amp; Nieuws →',

            // Practice Section
            practiceTag: 'Training &amp; Academie',
            practiceTitle: 'Driving Range &amp; Practice',
            practiceText: 'Onze moderne Driving Range biedt optimale omstandigheden voor uw training. 25 overdekte afslagplaatsen, doelgreens op verschillende afstanden en hoogwaardige oefenballen garanderen effectieve training bij elk weertype.',
            practiceItem1: 'Overdekte afslagplaatsen met ballenautomaten',
            practiceItem2: 'Putting Green met gevarieerde breaks',
            practiceItem3: 'Chipping-gebied met oefenbunkers',
            practiceScorecardBtn: 'Golfacademie &amp; Cursussen →',
            practiceAcademyBtn: 'Golfacademie &amp; Cursussen →',
            practiceHoleByHoleBtn: 'Oefenfaciliteiten &amp; Driving Range →',
            practiceFacilitiesBtn: 'Oefenfaciliteiten &amp; Driving Range →',

            // Hotel & Resort Section
            hotelTag: 'Verblijven &amp; Genieten',
            hotelTitle: 'Resort &amp; Hotel',
            hotelLead: 'Geniet van eersteklas comfort en gastvrijheid in ons resort. Perfect voor golfvakanties, evenementen en ontspannen uitstapjes.',
            cardRoomTitle: 'Comfortabele Kamers &amp; Suites',
            cardRoomText: '57 individueel ingerichte kamers &amp; suites met uitzicht op de golfbaan. Elke kamer met een eigen karakter – gratis wifi en parkeren inbegrepen.',
            cardRoomBtnBook: 'Kamer boeken ↗',
            cardRoomBtnDetails: 'Details',
            cardGastroTitle: 'Gastronomie &amp; Culinair',
            cardGastroText: 'Regionale specialiteiten, seizoensgebonden menu’s en verfijnde wijnen. Heerlijk zonneterras met 120 zitplaatsen en panoramisch uitzicht op de 18e green.',
            cardGastroBtnBook: 'Tafel reserveren ↗',
            cardGastroBtnMenu: 'Menukaart',
            cardAdvTitle: 'Adventure Golf &amp; Gezin',
            cardAdvText: '18 spectaculaire Adventure-Golfbanen met piratenschip, safaripad en waterhindernissen – geweldig plezier voor het hele gezin en bedrijfsuitjes.',
            cardAdvBtn: 'Adventure Golf ontdekken',

            // Contact Section
            contactTag: 'Wij staan voor u klaar',
            contactTitle: 'Contact &amp; Route',
            contactLead: 'Heeft u vragen of wensen? Neem gerust altijd contact met ons op.',
            contactSecTitle: 'Sport- &amp; Golf-Resort Secretariaat',
            contactHotelTitle: 'Hotel &amp; Restaurant',
            contactAcadTitle: 'Golfacademie',
            contactAddressTitle: 'Adres',
            contactFormHeading: 'Laat een bericht achter!',
            contactFormSub: 'Wij antwoorden u zo snel mogelijk.',
            formLabelName: 'Uw naam *',
            formPlaceholderName: 'Voor- en achternaam',
            formLabelEmail: 'Uw e-mailadres *',
            formPlaceholderEmail: 'naam@voorbeeld.nl',
            formLabelMsg: 'Uw bericht *',
            formPlaceholderMsg: 'Waarmee kunnen wij u helpen?',
            formSubmitBtn: 'Bericht versturen',
            formSuccessMsg: 'Hartelijk dank! Uw bericht is verzonden naar info@wissmannshof.de. Wij nemen zo snel mogelijk contact met u op.',

            // Footer
            footerSubtext: '18-Holes Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Golfresort.',
            footerContactHeading: 'Direct contact &amp; Route',
            footerLegalHeading: 'Juridisch &amp; Informatie',
            footerImprint: 'Colofon / Impressum',
            footerPrivacy: 'Privacyverklaring',
            footerCareer: 'Werken bij het Resort',
            footerCookies: 'Cookie-instellingen',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle rechten voorbehouden.',
            footerTagline: 'Beter dan goed. Uw premium golfevenement.'
        }
    };

    /**
     * Apply active language to all UI elements
     */
    
    /**
     * Render the Top 3 Latest Published News into the Marquee Ticker
     * Automatically keeps the 3 most recent published articles and drops older ones.
     */
    function renderNewsTicker() {
        const track = document.getElementById('news-ticker-track');
        if (!track) return;

        let newsList = [];
        if (typeof window.NewsRepository !== 'undefined') {
            newsList = window.NewsRepository.getAll();
        } else if (typeof window.DEFAULT_NEWS !== 'undefined') {
            newsList = window.DEFAULT_NEWS;
        }

        const now = new Date();
        // Filter only active published articles
        const published = (newsList || []).filter(item => {
            if (!item || item.status !== 'published') return false;
            if (item.publishFrom && new Date(item.publishFrom) > now) return false;
            if (item.publishUntil && new Date(item.publishUntil) < now) return false;
            return true;
        });

        // Sort by date descending (latest first)
        published.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

        // Always take the top 3 latest published articles
        const latest3 = published.slice(0, 3);

        if (latest3.length === 0) {
            const emptyMsg = currentLang === 'en' ? 'No recent announcements' : (currentLang === 'nl' ? 'Momenteel geen actuele meldingen' : 'Zurzeit keine aktuellen Meldungen');
            track.innerHTML = `<div class="ticker-item"><span class="ticker-item-title">${emptyMsg}</span></div>`;
            return;
        }

        function formatTickerDate(dStr, lang) {
            if (!dStr) return '';
            try {
                const d = new Date(dStr);
                if (isNaN(d.getTime())) return dStr;
                const locale = lang === 'en' ? 'en-US' : (lang === 'nl' ? 'nl-NL' : 'de-DE');
                return d.toLocaleDateString(locale, {
                    day: 'numeric',
                    month: 'short'
                });
            } catch(e) {
                return dStr;
            }
        }

        const itemsHtml = latest3.map(item => {
            const title = (item.title && (item.title[currentLang] || item.title.de || item.title.en)) || 'News';
            const dateFormatted = formatTickerDate(item.date, currentLang);
            const dateBadge = dateFormatted ? `<span class="ticker-item-date">${dateFormatted}</span>` : '';
            return `<div class="ticker-item">${dateBadge}<a href="news.html#${encodeURIComponent(item.id)}" class="ticker-item-title">${title}</a></div>`;
        });

        const separator = `<span class="ticker-separator" aria-hidden="true">✦</span>`;
        const singleSequence = itemsHtml.join(separator) + separator;

        // Duplicate sequence for a smooth, seamless infinite marquee loop (translateX -50%)
        track.innerHTML = singleSequence + singleSequence;
    }

    function applyLanguage(lang) {
        currentLang = lang;
        try {
            localStorage.setItem('sgr_lang', lang);
            const url = new URL(window.location.href);
            if (url.searchParams.has('lang')) {
                url.searchParams.set('lang', lang);
                window.history.replaceState({}, '', url.toString());
            }
        } catch (e) {}
        document.documentElement.lang = lang;

        const t = I18N_HOME[lang] || I18N_HOME.de;

        // Update language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // Translate text elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) {
                el.innerHTML = t[key];
            }
        });

        // Translate input placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (t[key] !== undefined) {
                el.placeholder = t[key];
            }
        });

        // Apply live dynamic status on top of i18n
        if (typeof window.StatusRepository !== 'undefined' && window.StatusRepository.applyToDOM) {
            window.StatusRepository.applyToDOM(null, lang);
        }

        // Ensure Hero seasonal opening hours are always up-to-date
        const heroOpeningTimeEl = document.getElementById('hero-opening-time');
        if (heroOpeningTimeEl) {
            if (typeof getSeasonalOpeningHours === 'function') {
                heroOpeningTimeEl.textContent = getSeasonalOpeningHours(new Date(), lang).short;
            } else {
                const d = new Date();
                const m = d.getMonth();
                const day = d.getDate();
                const isEn = (lang === 'en');
                const isNl = (lang === 'nl');
                let timeStr = isEn ? '08:00 – 18:00' : (isNl ? '08:00 – 18:00 uur' : '8 – 18 Uhr');
                if (m === 10 || m === 11 || m === 0 || m === 1) {
                    timeStr = isEn ? '09:00 – 15:00' : (isNl ? '09:00 – 15:00 uur' : '9 – 15 Uhr');
                } else if (m === 2 || (m === 9 && day >= 16)) {
                    timeStr = isEn ? '09:00 – 17:00' : (isNl ? '09:00 – 17:00 uur' : '9 – 17 Uhr');
                }
                heroOpeningTimeEl.textContent = timeStr;
            }
        }

        // Render dynamic news ticker in active language
        renderNewsTicker();
    }

    // Set Language handler
    window.setLanguage = function(lang) {
        applyLanguage(lang);
    };

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Close when clicking nav link
        mainNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // Image Slider
    const slides = document.querySelectorAll('.golf-slide-item');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    let currentSlide = 0;
    let slideInterval = null;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        if (slides.length === 0) return;
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    function prevSlide() {
        if (slides.length === 0) return;
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }

    if (slides.length > 0) {
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoplay();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoplay();
            });
        }

        function startAutoplay() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoplay() {
            clearInterval(slideInterval);
            startAutoplay();
        }

        startAutoplay();
    }

    // Contact Form Handling
    const contactForm = document.getElementById('home-contact-form');
    const contactSuccess = document.getElementById('contact-success');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const msg = document.getElementById('contact-msg').value.trim();

            if (!name || !email || !msg) {
                const reqMsg = currentLang === 'en'
                    ? 'Please fill in all required fields (*).'
                    : (currentLang === 'nl'
                        ? 'Vul alstublieft alle verplichte velden (*) in.'
                        : 'Bitte füllen Sie alle erforderlichen Pflichtfelder (*) aus.');
                alert(reqMsg);
                return;
            }

            const subject = encodeURIComponent(`[via Webseite] Kontaktanfrage von ${name}`);
            const bodyText = `Hallo Team Wissmannshof,\n\n` +
`eine neue Nachricht wurde über das Kontaktformular auf wissmannshof.golf (via Webseite) verfasst:\n\n` +
`Name:   ${name}\n` +
`E-Mail: ${email}\n\n` +
`Ihre Nachricht:\n${msg}\n\n` +
`====================================================\n` +
`Hinweis: Diese Anfrage wurde über das Online-Formular auf wissmannshof.golf (via Webseite) gesendet.\n` +
`Mit freundlichen Grüßen,\n${name}`;

            window.location.href = `mailto:info@wissmannshof.de?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

            if (contactSuccess) {
                contactSuccess.style.display = 'block';
                contactSuccess.innerHTML = currentLang === 'en'
                    ? 'Thank you! Your email program has been opened with your inquiry for info@wissmannshof.de (via Website).'
                    : (currentLang === 'nl'
                        ? 'Hartelijk dank! Uw e-mailprogramma is geopend met uw bericht aan info@wissmannshof.de (via Website).'
                        : 'Vielen Dank! Ihr E-Mail-Programm wurde mit Ihrer Anfrage an info@wissmannshof.de (via Webseite) geöffnet.');
                contactForm.reset();
                setTimeout(() => {
                    contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
            }
        });
    }

    // Hero Section Dynamic & Sporadic Background Rotator
    const HERO_IMAGES = [
        'assets/hero_resort_clubhouse_sunset.jpg',
        'assets/hero_lake_island_green.jpg',
        'assets/hero_fairway_sunset_glow.jpg',
        'assets/gallery_golden_hour_tree_lake.jpg',
        'assets/gallery_sunset_canyon_lake.jpg'
    ];

    let currentHeroIndex = 0;
    let heroRotateInterval = null;

    function initHeroBackgroundRotator() {
        const heroBg = document.getElementById('home-hero-bg');
        if (!heroBg) return;

        // Preload hero images in background
        HERO_IMAGES.forEach(src => {
            const img = new Image();
            img.src = src;
        });

        // Choose random starting image on load
        currentHeroIndex = Math.floor(Math.random() * HERO_IMAGES.length);
        heroBg.style.backgroundImage = "url('" + HERO_IMAGES[currentHeroIndex] + "')";

        function switchHeroImage() {
            if (document.hidden) return;
            
            let nextIndex = Math.floor(Math.random() * HERO_IMAGES.length);
            if (nextIndex === currentHeroIndex) {
                nextIndex = (currentHeroIndex + 1) % HERO_IMAGES.length;
            }
            currentHeroIndex = nextIndex;

            heroBg.style.opacity = '0.15';
            setTimeout(() => {
                heroBg.style.backgroundImage = "url('" + HERO_IMAGES[currentHeroIndex] + "')";
                heroBg.style.opacity = '1';
            }, 650);
        }

        clearInterval(heroRotateInterval);
        heroRotateInterval = setInterval(switchHeroImage, 14000);
    }

    // Event listeners for language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const lang = this.getAttribute('data-lang');
            if (lang && lang !== currentLang) {
                applyLanguage(lang);
            }
        });
    });

    /**
     * Automatische Verwaltung der Weihnachtskugel im Hero-Bereich
     * Wird am 25.12. (00:00 Uhr) automatisch von der Webseite entfernt.
     */
    function checkHeroXmasBauble() {
        const bauble = document.getElementById('hero-xmas-bauble');
        if (!bauble) return;
        const now = new Date();
        const year = now.getFullYear();
        // Cutoff: 25. Dezember um 00:00:00 Uhr
        const expirationDate = new Date(year, 11, 25, 0, 0, 0); // Monat 11 = Dezember
        const seasonStart = new Date(year, 10, 1, 0, 0, 0);    // Monat 10 = November
        if (now < seasonStart || now >= expirationDate) {
            bauble.remove();
        }
    }

    // Initialize Language & Dynamic News on Page Load
    document.addEventListener('DOMContentLoaded', () => {
        applyLanguage(currentLang);
        renderNewsTicker();
        initHeroBackgroundRotator();
        checkHeroXmasBauble();

        // Background server sync for news
        if (typeof window.NewsRepository !== 'undefined' && window.NewsRepository.syncFromServer) {
            window.NewsRepository.syncFromServer().then(() => {
                renderNewsTicker();
            }).catch(() => {});
        }

        // Live status sync from server
        if (typeof window.StatusRepository !== 'undefined' && window.StatusRepository.syncFromServer) {
            window.StatusRepository.syncFromServer().then(s => {
                if (s && window.StatusRepository.applyToDOM) {
                    window.StatusRepository.applyToDOM(s, currentLang);
                }
            }).catch(() => {});
        }
    });

    // Real-time update if status is saved in another tab (Admin)
    window.addEventListener('sgr_status_updated', e => {
        if (e.detail && typeof window.StatusRepository !== 'undefined' && window.StatusRepository.applyToDOM) {
            window.StatusRepository.applyToDOM(e.detail, currentLang);
        }
    });
    window.addEventListener('storage', e => {
        if (e.key === 'sgr_resort_status_v1' && typeof window.StatusRepository !== 'undefined' && window.StatusRepository.applyToDOM) {
            window.StatusRepository.applyToDOM(null, currentLang);
        }
    });

    // Run immediately as well
    applyLanguage(currentLang);
    renderNewsTicker();
    initHeroBackgroundRotator();
    checkHeroXmasBauble();
})();
