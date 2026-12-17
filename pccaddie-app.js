/**
 * Sport- und Golf-Resort Gut Wissmannshof - PC CADDIE App Page Multilingual Controller (DE / EN / NL)
 */
(function () {
    'use strict';

    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    let currentLang = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
    if (currentLang !== 'en' && currentLang !== 'nl' && currentLang !== 'de') currentLang = 'de';

    const I18N = {
        de: {
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Mitglied werden',
            navGuest: 'Gast-Info',
            navAcademy: 'Akademie',
            navNews: 'WiHo-News',
            navCareer: 'Karriere',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Startzeit buchen',

            heroEyebrow: 'Sport- und Golf-Resort Gut Wissmannshof',
            heroTitle: 'Deine PC CADDIE App kann jetzt <em>mehr</em>.',
            heroLead: 'Startzeiten, Turniere und Trainer kennst du schon. Neu hinzugekommen sind Gutscheine, Bälle direkt aus dem Automaten, Kurse und Events und bald eine eigene Infoseite zur Anlage. Hier zeigen wir dir, wo du alles findest und wie es funktioniert.',
            jumpVouchers: 'Gutscheine',
            jumpDispenser: 'Ballautomaten',
            jumpCourses: 'Kurse &amp; Events',
            jumpStartpage: 'Startseite',
            jumpMyArea: 'Mein Bereich',
            jumpHowToStart: 'So startest du',
            jumpVoucherShop: 'Gutschein-Shop ↗',
            phoneCaption: 'Das komplette Menü der App mit markierten neuen Bereichen.',

            secNewEyebrow: 'Was ist neu?',
            secNewTitle: 'Das ist neu in deiner App',
            secNewLead: 'Du findest alles im Menü der App, das du oben links öffnest. Die Bezeichnungen unten entsprechen genau dem, was du dort liest.',
            secNewNote: 'Alle hier gezeigten Funktionen sind bereits verfügbar. Die Reihenfolge im Menü passen wir in den kommenden Wochen noch an, damit du die meistgenutzten Punkte schneller findest. Die Namen der Menüpunkte bleiben dabei gleich.',

            feat1Title: 'Gutscheine kaufen',
            feat1Sub: 'Geschenke mit wenigen Klicks',
            feat1P1: 'Ob zu Weihnachten, zum Geburtstag oder als Dankeschön: Gutscheine für Gut Wissmannshof kaufst du jetzt direkt in der App, rund um die Uhr und ohne Weg ins Service Center.',
            feat1P2: '<strong>Ab sofort erhältlich: Wertgutscheine.</strong> Sie gelten im gesamten Golfbereich der Anlage, also im Service Center, in der Golfschule, auf dem Golfplatz und beim Adventure Golf.',
            feat1HotelNote: '<strong>Hinweis zu Hotel &amp; Restaurant:</strong> Da Hotel und Restaurant wirtschaftlich eigenständige Bereiche sind, können unsere Golf-Gutscheine dort nicht eingelöst werden. Gutscheine für das Hotel oder Restaurant können Sie direkt auf der dortigen Webseite bestellen:',
            feat1HotelBtn: 'Hotel &amp; Restaurant Webseite ↗',
            feat1Badge1: 'Wertgutscheine verfügbar',
            feat1Badge2: 'Sofort als PDF / Print@Home',
            feat1P3: '<strong>In den nächsten Tagen kommen dazu:</strong> Themengutscheine, zum Beispiel für Greenfee, Golfcart, Abos und Adventure Golf.',
            feat1P4: 'Lieber am Computer? Gutscheine kannst du auch ohne App direkt im Browser kaufen oder unsere neue Gutschein-Seite besuchen.',
            feat1Btn1: 'Zur Gutschein-Übersicht im Resort →',
            feat1Btn2: 'Direkt im PC CADDIE Shop kaufen ↗',

            feat2Title: 'Automaten',
            feat2Sub: 'Bälle ziehen und Guthaben aufladen',
            feat2P1: 'Deine Ballkarte darf in der Tasche bleiben. Mit dem Smartphone holst du dir die Bälle direkt am Automaten auf der Driving Range.',
            feat2Step1: 'Stell dich vor den Ballautomaten und öffne die PC CADDIE App.',
            feat2Step2: 'Geh im Menü auf <strong>Kartenfunktionen › Automaten</strong>. Dort siehst du auch dein aktuelles Guthaben.',
            feat2Step3: 'Tippe auf den Automaten, vor dem du stehst. Die Bälle kommen heraus.',
            feat2Note: '<strong>Standortfreigabe erforderlich:</strong> Damit die App den richtigen Automaten erkennt, muss die Standortfreigabe für PC CADDIE auf deinem Smartphone eingeschaltet sein. Bist du zu weit entfernt, zeigt die App „Außerhalb Ihrer Reichweite“ an. Zur Auswahl stehen die Automaten <strong>Driving Range oben</strong> und <strong>Driving Range unten</strong>.',
            feat2P2: '<strong>Guthaben aufladen, auch wenn das Service Center geschlossen ist.</strong> Im selben Bereich lädst du dein Ballguthaben auf. Wähle 25, 50 oder 100 Euro und bezahle sicher per Kreditkarte oder PayPal.',
            fixedAmt: 'fester Betrag',
            mockCap1: 'Automat wählen &amp; Guthaben sehen',
            mockCap2: 'Betrag wählen, aufladen, fertig',

            feat3Title: 'Kurse &amp; Events',
            feat3Sub: 'Anmelden mit einem Tipp',
            feat3P1: 'Alle Kurse und Veranstaltungen auf der Anlage findest du jetzt an einer zentralen Stelle: vom offenen Wintertraining über Regelkunde bis zu geselligen Abenden wie unserem beliebten Range Glow.',
            feat3P2: 'Viele Angebote haben eine begrenzte Teilnehmerzahl. In der App siehst du transparent, wie viele Plätze noch frei sind, und meldest dich direkt an. Ist ein Termin ausgebucht, kannst du dich auf die Warteliste setzen lassen. Mit „Im Kalender speichern“ landen deine Termine automatisch in deinem Smartphone-Kalender.',
            mockCap3: 'Events wie der Range Glow',
            mockCap4: 'Kurse mit freien Plätzen &amp; Warteliste',

            feat4Title: 'Startseite',
            feat4Sub: 'Quick Links &amp; Infos zur Anlage',
            feat4P1: 'Gleich beim Öffnen der App findest du unter <strong>Quick Links</strong> die wichtigsten Direktfunktionen für Gut Wissmannshof: Startzeit buchen, Turnier Kalender, Meine Reservierungen und Trainer buchen. Ein Fingertipp genügt.',
            feat4Note: '<strong>In Kürze verfügbar:</strong> Aktuelle Clubnachrichten, was heute auf der Anlage los ist, der aktuelle Platzstatus und das lokale Golf-Wetter – alles gebündelt auf einer übersichtlichen Seite.',

            mineEyebrow: 'Mein Bereich',
            mineTitle: 'Dein persönlicher Bereich',
            mineLead: 'Tippe oben rechts auf den Kreis mit deinen Initialen. Dort findest du alles, was nur dich betrifft: deine Buchungen, deine Käufe und deine individuellen Einstellungen.',
            mineGolfH3: 'Dein Golf',
            mineAccountH3: 'Dein Konto',
            mineD1: 'Dein offizieller aktueller Handicap Index, immer sekundenschnell griffbereit.',
            mineD2: 'Spielpartner, die du regelmäßig mitbuchst, findest du hier blitzschnell wieder.',
            mineD3: 'Alles, wofür du angemeldet bist, übersichtlich auf einen Blick.',
            mineD4: 'Deine gebuchten Startzeiten und Trainerstunden im Überblick.',
            mineD5: 'Aktuelle Hinweise und Mitteilungen, die wir dir direkt über die App senden.',
            mineD6: 'Gekaufte Gutscheine und aufgeladenes Guthaben auf einen Blick.',
            mineA1: 'Persönliche Kontaktdaten und individuelle Benachrichtigungseinstellungen.',
            mineA2: 'Zugangsdaten jederzeit selbstständig und sicher im Profil anpassen.',
            mineA3: 'Dein Heimatclub und deine DGV-Ausweisnummer hinterlegt.',
            mineA4: 'Besonders praktisch, wenn mehrere Familienmitglieder die App auf einem Tablet oder Smartphone nutzen.',

            provenEyebrow: 'Bewährt',
            provenTitle: 'Was die App schon kann',
            provenLead: 'Falls du die App bisher nur für Startzeiten nutzt: Diese Kernbereiche lohnen sich ebenfalls jeden Tag.',
            p1Tag: 'Startzeiten',
            p1Title: 'Startzeit buchen',
            p1Text: 'Freie Abschlagszeiten in Echtzeit sehen, buchen und Mitspieler direkt mit eintragen.',
            p2Tag: 'Turniere',
            p2Title: 'Kalender, Startlisten, Ergebnisse',
            p2Text: 'Melde dich unkompliziert zu Turnieren an und sieh nach, mit wem du spielst und wie das Turnier ausgegangen ist.',
            p3Tag: 'Trainer',
            p3Title: 'Trainer buchen',
            p3Text: 'Im Live-Wochenplan siehst du, wann unsere Pros Zeit haben, und buchst deine Trainerstunde direkt.',
            p4Tag: 'Scoring',
            p4Title: 'Online Scorekarte',
            p4Text: 'Ergebnisse während der Golfrunde digital erfassen und auswerten – ganz ohne Papier und Bleistift.',

            startEyebrow: 'So startest du',
            startTitle: 'In drei Schritten startklar',
            startLead: 'Du hast die App noch nicht oder benötigst Hilfe bei der Registrierung? Unser Service Center hilft dir gern bei der Einrichtung, und für schnelle Fragen sind unser digitaler Assistent und Lina rund um die Uhr da.',
            startS1: 'Lade die kostenlose <strong>PC CADDIE Golf Club App</strong> aus dem App Store (iOS) oder von Google Play (Android) herunter.',
            startS2: 'Wähle unter <strong>Anlagenauswahl</strong> das <em>Sport- und Golf-Resort Gut Wissmannshof</em>.',
            startS3: 'Melde dich mit deinem persönlichen PC CADDIE Zugang an. Für Automaten und Ballguthaben hinterlegst du einmalig deine Kreditkarte oder PayPal.',
            actTag: 'Service Center Unterstützung',
            actTitle: 'Noch keinen Zugang zur PC CADDIE App?',
            actText: 'Sie haben noch keine Zugangsdaten oder nutzen die PC CADDIE App zum ersten Mal? Melden Sie sich einfach kurz bei unserem Service Center – telefonisch oder per E-Mail. Wir schalten Ihren Account umgehend frei und senden Ihnen Ihre persönliche Freischaltung bequem per E-Mail zu.',
            actCallBtn: 'Service Center anrufen: 05543 / 999 335 →',
            actMailBtn: 'Freischaltung per E-Mail anfordern ↗',
            assistBox: '<strong>Fragen zur App? Frag einfach nach:</strong> Unser digitaler Assistent auf der Webseite sowie <strong>Lina</strong>, unsere digitale Assistentin am Telefon, kennen sich bestens mit der PC CADDIE App aus und helfen dir gern weiter – auch außerhalb der regulären Öffnungszeiten des Service Centers.',

            faqEyebrow: 'Fragen &amp; Antworten',
            faqTitle: 'Häufig gestellte Fragen',
            faq1Q: 'Brauche ich meine bisherige Ballkarte noch?',
            faq1A: 'Die physische Ballkarte funktioniert selbstverständlich weiterhin. Wer lieber das Smartphone nutzt, kann sie einfach in der Tasche lassen. Dein Kartenguthaben ist synchron dasselbe, ganz egal ob du mit Karte oder per App am Automaten Bälle ziehst.',
            faq2Q: 'Die App findet den Ballautomaten nicht. Was kann ich tun?',
            faq2A: 'Prüfe bitte zuerst, ob die <strong>Standortfreigabe</strong> für die PC CADDIE App in den Einstellungen deines Smartphones auf „Beim Verwenden der App“ aktiviert ist und du dich in unmittelbarer Nähe des Automaten befindest. Sollte es dennoch haken, wende dich gerne an unser Service Center.',
            faq3Q: 'Wie bezahle ich Ballguthaben und Gutscheine?',
            faq3A: 'Bequem und sicher per Kreditkarte (Mastercard, Visa) oder PayPal. Die Zahlungsdaten werden einmalig verschlüsselt hinterlegt.',
            faq4Q: 'Kann ich mich auch ohne App zu Events und Kursen anmelden?',
            faq4A: 'Ja, natürlich! Schreibe uns einfach eine E-Mail an <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a> oder rufe kurz im Service Center an. Die App ist jedoch der schnellste Weg, weil du direkt die aktuellen freien Plätze und eventuelle Wartelistenplätze einsehen kannst.',

            footerSub: '18-Loch Resort Course, Canyon Academy Kurs, Adventure Golf &amp; Premium-Golfresort.',
            footerContactHeading: 'Direktkontakt &amp; Anreise',
            footerServicesHeading: 'Resort &amp; Online-Services',
            footerLinkVouchers: 'Gutscheine online kaufen',
            footerLinkApp: 'PC CADDIE App Übersicht',
            footerLinkTeeTimes: 'Startzeiten online reservieren',
            footerLinkGuestInfo: 'Gast-Informationen &amp; Greenfee',
            footerLegalHeading: 'Rechtliches &amp; Information',
            footerImprint: 'Impressum',
            footerPrivacy: 'Datenschutz',
            footerCareer: 'Karriere im Resort',
            footerCookies: 'Cookie-Einstellungen',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle Rechte vorbehalten.',
            footerTagline: 'Besser als gut. Ihr Premium-Golf-Erlebnis.'
        },
        en: {
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Membership',
            navGuest: 'Guest Info',
            navAcademy: 'Academy',
            navNews: 'WiHo-News',
            navCareer: 'Careers',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Book Tee Time',

            heroEyebrow: 'Sport- and Golf-Resort Gut Wissmannshof',
            heroTitle: 'Your PC CADDIE App can now do <em>more</em>.',
            heroLead: 'You already know tee times, tournaments, and coaches. Now added: Vouchers, range balls directly from the dispenser, courses and events, and soon a dedicated resort info page. Here we show you where to find everything and how it works.',
            jumpVouchers: 'Vouchers',
            jumpDispenser: 'Ball Dispensers',
            jumpCourses: 'Courses &amp; Events',
            jumpStartpage: 'Home Screen',
            jumpMyArea: 'My Area',
            jumpHowToStart: 'Getting Started',
            jumpVoucherShop: 'Voucher Shop ↗',
            phoneCaption: 'The complete app menu with newly added areas highlighted.',

            secNewEyebrow: 'What’s New?',
            secNewTitle: 'What’s New in Your App',
            secNewLead: 'You will find everything in the app menu at the top left. The menu labels below match what you see in the app.',
            secNewNote: 'All features shown here are already available. We will refine the menu order over the coming weeks so you find the most frequently used items even faster.',

            feat1Title: 'Buy Vouchers',
            feat1Sub: 'Gifts in just a few clicks',
            feat1P1: 'For Christmas, birthdays, or a thank-you: Buy Gut Wissmannshof vouchers directly in the app, 24/7 without visiting the Service Center.',
            feat1P2: '<strong>Available now: Value vouchers.</strong> Valid throughout the entire golf area – Service Center, Golf Academy, Golf Course, and Adventure Golf.',
            feat1HotelNote: '<strong>Note regarding Hotel &amp; Restaurant:</strong> Because Hotel and Restaurant are economically independent businesses, our golf vouchers cannot be redeemed there. Vouchers for the Hotel or Restaurant can be ordered directly on their website:',
            feat1HotelBtn: 'Hotel &amp; Restaurant Website ↗',
            feat1Badge1: 'Value Vouchers Available',
            feat1Badge2: 'Instant PDF / Print@Home',
            feat1P3: '<strong>Coming soon:</strong> Themed vouchers, e.g. for Green Fee, Golf Cart, Passes, and Adventure Golf.',
            feat1P4: 'Prefer your computer? You can also purchase vouchers directly in your browser or visit our voucher page.',
            feat1Btn1: 'Go to Resort Voucher Overview →',
            feat1Btn2: 'Buy Directly in PC CADDIE Shop ↗',

            feat2Title: 'Ball Dispensers',
            feat2Sub: 'Draw range balls &amp; top up credit',
            feat2P1: 'Leave your ball card in your bag. Use your smartphone to get range balls directly from the dispenser on the Driving Range.',
            feat2Step1: 'Stand in front of the ball dispenser and open the PC CADDIE App.',
            feat2Step2: 'Open <strong>Card Functions › Dispensers</strong> in the menu to also view your current balance.',
            feat2Step3: 'Tap the dispenser you are standing in front of. The balls are dispensed immediately.',
            feat2Note: '<strong>Location access required:</strong> Enable location access for PC CADDIE on your smartphone so the app detects the right dispenser (<strong>Driving Range Upper</strong> or <strong>Driving Range Lower</strong>).',
            feat2P2: '<strong>Top up credit even when the Service Center is closed.</strong> Choose €25, €50, or €100 and pay securely via credit card or PayPal.',
            fixedAmt: 'fixed amount',
            mockCap1: 'Select dispenser &amp; view balance',
            mockCap2: 'Choose amount, top up, done',

            feat3Title: 'Courses &amp; Events',
            feat3Sub: 'Register with a single tap',
            feat3P1: 'Find all courses and resort events in one central place: from open winter training and rules clinics to social evenings like our popular Range Glow.',
            feat3P2: 'See live availability, register directly, join the waitlist if full, and save dates straight to your smartphone calendar.',
            mockCap3: 'Events like Range Glow',
            mockCap4: 'Courses with live spots &amp; waitlist',

            feat4Title: 'Home Screen',
            feat4Sub: 'Quick Links &amp; Resort Info',
            feat4P1: 'Right when opening the app, <strong>Quick Links</strong> give you one-tap access to Book Tee Time, Tournament Calendar, My Reservations, and Book Coach.',
            feat4Note: '<strong>Coming soon:</strong> Live club news, today’s schedule, course status, and local golf weather – all bundled on one clear page.',

            mineEyebrow: 'My Area',
            mineTitle: 'Your Personal Area',
            mineLead: 'Tap the circle with your initials in the top right corner to access your bookings, purchases, and personal settings.',
            mineGolfH3: 'Your Golf',
            mineAccountH3: 'Your Account',
            mineD1: 'Your official current Handicap Index, always ready in seconds.',
            mineD2: 'Quickly find playing partners you book with regularly.',
            mineD3: 'Everything you are registered for at a glance.',
            mineD4: 'Overview of your booked tee times and pro lessons.',
            mineD5: 'Current club notices and messages sent via the app.',
            mineD6: 'Purchased vouchers and topped-up credit in one place.',
            mineA1: 'Personal contact details and notification preferences.',
            mineA2: 'Update your login details securely anytime.',
            mineA3: 'Your home club and DGV ID number on file.',
            mineA4: 'Handy when several family members share the app on one device.',

            provenEyebrow: 'Tried &amp; Tested',
            provenTitle: 'What the App Already Does',
            provenLead: 'If you have only used the app for tee times so far, these core features are worth using every day:',
            p1Tag: 'Tee Times',
            p1Title: 'Book Tee Times',
            p1Text: 'View open tee times in real time, book instantly, and add playing partners.',
            p2Tag: 'Tournaments',
            p2Title: 'Calendar, Start Lists &amp; Results',
            p2Text: 'Register easily for tournaments and check tee lists and final results.',
            p3Tag: 'Coaches',
            p3Title: 'Book a Coach',
            p3Text: 'View our pros’ live weekly schedule and book your lesson directly.',
            p4Tag: 'Scoring',
            p4Title: 'Online Scorecard',
            p4Text: 'Record and evaluate scores digitally during your round – no pen and paper needed.',

            startEyebrow: 'Getting Started',
            startTitle: 'Ready in Three Steps',
            startLead: 'Don’t have the app yet or need help registering? Our Service Center is happy to help, and our digital assistant and Lina are available 24/7.',
            startS1: 'Download the free <strong>PC CADDIE Golf Club App</strong> from the App Store (iOS) or Google Play (Android).',
            startS2: 'Select <em>Sport- und Golf-Resort Gut Wissmannshof</em> under <strong>Club Selection</strong>.',
            startS3: 'Log in with your personal PC CADDIE account. For ball dispensers and credit, link your credit card or PayPal once.',
            actTag: 'Service Center Support',
            actTitle: 'No PC CADDIE App access yet?',
            actText: 'Don’t have login credentials yet or using the PC CADDIE App for the first time? Simply contact our Service Center by phone or email – we will activate your account right away.',
            actCallBtn: 'Call Service Center: +49 5543 / 999 335 →',
            actMailBtn: 'Request Activation by Email ↗',
            assistBox: '<strong>Questions about the app? Just ask:</strong> Our website digital assistant and <strong>Lina</strong>, our phone assistant, know the PC CADDIE App inside out and help you 24/7.',

            faqEyebrow: 'Q &amp; A',
            faqTitle: 'Frequently Asked Questions',
            faq1Q: 'Do I still need my physical ball card?',
            faq1A: 'Your physical ball card continues to work as usual. If you prefer your smartphone, simply leave the card in your bag – your balance is synchronized across both.',
            faq2Q: 'The app cannot find the ball dispenser. What can I do?',
            faq2A: 'Please check that <strong>location access</strong> is enabled for the PC CADDIE App (“While Using the App”) and that you are standing close to the dispenser. If it still doesn’t work, our Service Center will be glad to help.',
            faq3Q: 'How do I pay for ball credit and vouchers?',
            faq3A: 'Conveniently and securely via credit card (Mastercard, Visa) or PayPal. Payment details are stored encrypted once.',
            faq4Q: 'Can I register for events and courses without the app?',
            faq4A: 'Yes, of course! Simply email <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a> or call our Service Center. However, the app is the fastest way to see live spots and waitlists.',

            footerSub: '18-Hole Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Golf Resort.',
            footerContactHeading: 'Contact &amp; Directions',
            footerServicesHeading: 'Resort &amp; Online Services',
            footerLinkVouchers: 'Buy Vouchers Online',
            footerLinkApp: 'PC CADDIE App Overview',
            footerLinkTeeTimes: 'Book Tee Times Online',
            footerLinkGuestInfo: 'Guest Info &amp; Green Fees',
            footerLegalHeading: 'Legal &amp; Information',
            footerImprint: 'Imprint',
            footerPrivacy: 'Privacy Policy',
            footerCareer: 'Careers at Resort',
            footerCookies: 'Cookie Settings',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. All rights reserved.',
            footerTagline: 'Better than good. Your premier golf experience.'
        },
        nl: {
            navCourse: 'Golf Course',
            navAdvGolf: 'Adventure Golf',
            navMember: 'Lid worden',
            navGuest: 'Gastinfo',
            navAcademy: 'Academie',
            navNews: 'WiHo-Nieuws',
            navCareer: 'Vacatures',
            navWebcam: 'WEBCAM',
            navBookTeeTime: 'Starttijd boeken',

            heroEyebrow: 'Sport- en Golf-Resort Gut Wissmannshof',
            heroTitle: 'Uw PC CADDIE App kan nu <em>meer</em>.',
            heroLead: 'Starttijden, wedstrijden en golflessen kende u al. Nieuw zijn cadeaubonnen, ballen direct uit de ballenautomaat, cursussen en evenementen, en binnenkort een eigen infopagina voor het resort. Hier laten we zien waar u alles vindt en hoe het werkt.',
            jumpVouchers: 'Cadeaubonnen',
            jumpDispenser: 'Ballenautomaten',
            jumpCourses: 'Cursussen &amp; Events',
            jumpStartpage: 'Startpagina',
            jumpMyArea: 'Mijn omgeving',
            jumpHowToStart: 'Zo start u',
            jumpVoucherShop: 'Cadeaubon-Shop ↗',
            phoneCaption: 'Het complete menu van de app met de nieuwe onderdelen gemarkeerd.',

            secNewEyebrow: 'Wat is er nieuw?',
            secNewTitle: 'Dit is nieuw in uw app',
            secNewLead: 'U vindt alles in het menu van de app linksboven. De benamingen hieronder komen exact overeen met wat u in de app ziet.',
            secNewNote: 'Alle getoonde functies zijn al beschikbaar. De volgorde in het menu optimaliseren we de komende weken nog verder, zodat u de meest gebruikte functies nog sneller vindt.',

            feat1Title: 'Cadeaubonnen kopen',
            feat1Sub: 'Cadeaus met een paar klikken',
            feat1P1: 'Voor Kerst, een verjaardag of als bedankje: cadeaubonnen voor Gut Wissmannshof koopt u nu 24/7 direct in de app, zonder langs het Service Center te hoeven gaan.',
            feat1P2: '<strong>Per direct verkrijgbaar: waardebonnen.</strong> Ze zijn geldig in het hele golfgedeelte van het resort: in het Service Center, de Golfacademie, op de golfbaan en bij Adventure Golf.',
            feat1HotelNote: '<strong>Let op m.b.t. Hotel &amp; Restaurant:</strong> Omdat Hotel en Restaurant economisch zelfstandige bedrijven zijn, kunnen onze golf-cadeaubonnen daar niet worden ingewisseld. Cadeaubonnen voor het hotel of restaurant bestelt u rechtstreeks op hun eigen website:',
            feat1HotelBtn: 'Website Hotel &amp; Restaurant ↗',
            feat1Badge1: 'Waardebonnen beschikbaar',
            feat1Badge2: 'Direct als PDF / Print@Home',
            feat1P3: '<strong>Binnenkort ook beschikbaar:</strong> themabonnen, bijvoorbeeld voor Greenfee, Golfcart, Abonnementen en Adventure Golf.',
            feat1P4: 'Liever op de computer? Cadeaubonnen kunt u ook zonder app direct in de browser kopen of via onze cadeaubonnenpagina.',
            feat1Btn1: 'Naar het cadeaubonnen-overzicht →',
            feat1Btn2: 'Direct kopen in de PC CADDIE Shop ↗',

            feat2Title: 'Automaten',
            feat2Sub: 'Ballen halen en tegoed opwaarderen',
            feat2P1: 'Uw ballenkaart mag in de tas blijven. Met uw smartphone haalt u direct oefenballen uit de ballenautomaat op de Driving Range.',
            feat2Step1: 'Ga voor de ballenautomaat staan en open de PC CADDIE App.',
            feat2Step2: 'Ga in het menu naar <strong>Kartenfunktionen › Automaten</strong>. Daar ziet u ook uw actuele saldo.',
            feat2Step3: 'Tik op de automaat waar u voor staat. De ballen komen er direct uit.',
            feat2Note: '<strong>Locatietoegang vereist:</strong> Zorg dat locatietoegang voor PC CADDIE op uw smartphone is ingeschakeld zodat de app de juiste automaat herkent (<strong>Driving Range boven</strong> of <strong>Driving Range beneden</strong>).',
            feat2P2: '<strong>Tegoed opwaarderen, ook als het Service Center gesloten is.</strong> Kies € 25, € 50 of € 100 en betaal veilig via creditcard of PayPal.',
            fixedAmt: 'vast bedrag',
            mockCap1: 'Automaat kiezen &amp; saldo bekijken',
            mockCap2: 'Bedrag kiezen, opwaarderen, klaar',

            feat3Title: 'Cursussen &amp; Events',
            feat3Sub: 'Aanmelden met één tik',
            feat3P1: 'Alle cursussen en evenementen op het resort vindt u nu op één centrale plek: van open wintertraining en regelavonden tot gezellige avonden zoals onze populaire Range Glow.',
            feat3P2: 'In de app ziet u direct hoeveel plaatsen er nog vrij zijn, meldt u zich meteen aan of schrijft u zich in op de wachtlijst. Met één klik zet u de afspraak in uw smartphone-agenda.',
            mockCap3: 'Events zoals de Range Glow',
            mockCap4: 'Cursussen met vrije plaatsen &amp; wachtlijst',

            feat4Title: 'Startpagina',
            feat4Sub: 'Quick Links &amp; Info over het resort',
            feat4P1: 'Direct bij het openen van de app vindt u onder <strong>Quick Links</strong> de belangrijkste functies voor Gut Wissmannshof: Starttijd boeken, Wedstrijdkalender, Mijn reserveringen en Trainer boeken.',
            feat4Note: '<strong>Binnenkort beschikbaar:</strong> Actueel clubnieuws, wat er vandaag te doen is, de actuele baanstatus en het lokale golfweer – alles overzichtelijk op één pagina.',

            mineEyebrow: 'Mijn omgeving',
            mineTitle: 'Uw persoonlijke omgeving',
            mineLead: 'Tik rechtsboven op de cirkel met uw initialen. Daar vindt u alles wat voor u persoonlijk relevant is: uw boekingen, aankopen en instellingen.',
            mineGolfH3: 'Uw Golf',
            mineAccountH3: 'Uw Account',
            mineD1: 'Uw officiële actuele Handicap Index, altijd binnen seconden bij de hand.',
            mineD2: 'Speelpartners waarmee u regelmatig boekt vindt u hier razendsnel terug.',
            mineD3: 'Alles waarvoor u bent aangemeld overzichtelijk op een rij.',
            mineD4: 'Uw geboekte starttijden en golflessen in één overzicht.',
            mineD5: 'Actuele berichten en meldingen die wij u via de app sturen.',
            mineD6: 'Gekochte cadeaubonnen en opgewaardeerd tegoed op één plek.',
            mineA1: 'Persoonlijke contactgegevens en meldingsvoorkeuren.',
            mineA2: 'Inloggegevens op elk moment zelfstandig en veilig aanpassen.',
            mineA3: 'Uw homeclub en lidmaatschapsgegevens.',
            mineA4: 'Handig wanneer meerdere gezinsleden de app op één apparaat gebruiken.',

            provenEyebrow: 'Vertrouwd',
            provenTitle: 'Wat de app al kan',
            provenLead: 'Gebruikt u de app tot nu toe alleen voor starttijden? Ook deze basisfuncties zijn elke dag handig:',
            p1Tag: 'Starttijden',
            p1Title: 'Starttijd boeken',
            p1Text: 'Vrije starttijden in realtime bekijken, direct boeken en medespelers toevoegen.',
            p2Tag: 'Wedstrijden',
            p2Title: 'Kalender, Startlijsten &amp; Uitslagen',
            p2Text: 'Eenvoudig aanmelden voor wedstrijden en direct startlijsten en uitslagen bekijken.',
            p3Tag: 'Trainers',
            p3Title: 'Trainer boeken',
            p3Text: 'In het live-weekoverzicht ziet u wanneer onze pros beschikbaar zijn en boekt u direct uw les.',
            p4Tag: 'Scoring',
            p4Title: 'Online Scorekaart',
            p4Text: 'Scores tijdens uw golfronde digitaal invoeren en bijhouden – zonder pen en papier.',

            startEyebrow: 'Zo start u',
            startTitle: 'In drie stappen klaar voor gebruik',
            startLead: 'Heeft u de app nog niet of hulp nodig bij het registreren? Ons Service Center helpt u graag, en onze digitale assistent en Lina staan 24/7 voor u klaar.',
            startS1: 'Download de gratis <strong>PC CADDIE Golf Club App</strong> in de App Store (iOS) of via Google Play (Android).',
            startS2: 'Kies bij <strong>Clubselectie</strong> voor <em>Sport- und Golf-Resort Gut Wissmannshof</em>.',
            startS3: 'Log in met uw persoonlijke PC CADDIE account. Voor ballenautomaten en tegoed koppelt u eenmalig uw creditcard of PayPal.',
            actTag: 'Service Center Ondersteuning',
            actTitle: 'Nog geen toegang tot de PC CADDIE App?',
            actText: 'Heeft u nog geen inloggegevens of gebruikt u de PC CADDIE App voor het eerst? Neem kort contact op met ons Service Center via telefoon of e-mail – wij activeren uw account direct.',
            actCallBtn: 'Bel Service Center: +49 5543 / 999 335 →',
            actMailBtn: 'Activering per e-mail aanvragen ↗',
            assistBox: '<strong>Vragen over de app? Vraag het gerust:</strong> Onze digitale assistent op de website en <strong>Lina</strong>, onze telefonische assistente, kennen de PC CADDIE App door en door en helpen u graag – ook buiten openingstijden.',

            faqEyebrow: 'Vragen &amp; Antwoorden',
            faqTitle: 'Veelgestelde vragen',
            faq1Q: 'Heb ik mijn fysieke ballenkaart nog nodig?',
            faq1A: 'Uw fysieke ballenkaart blijft uiteraard gewoon werken. Gebruikt u liever uw smartphone, dan laat u de kaart in uw tas – uw saldo is op beide precies hetzelfde.',
            faq2Q: 'De app vindt de ballenautomaat niet. Wat kan ik doen?',
            faq2A: 'Controleer eerst of <strong>locatietoegang</strong> voor de PC CADDIE App is ingeschakeld (“Tijdens gebruik van de app”) en of u vlak bij de automaat staat. Lukt het nog niet, dan helpt ons Service Center u graag.',
            faq3Q: 'Hoe betaal ik ballentegoed en cadeaubonnen?',
            faq3A: 'Gemakkelijk en veilig met creditcard (Mastercard, Visa) of PayPal. Uw betaalgegevens worden eenmalig versleuteld opgeslagen.',
            faq4Q: 'Kan ik mij ook zonder app aanmelden voor events en cursussen?',
            faq4A: 'Ja, natuurlijk! Stuur een e-mail naar <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a> of bel ons Service Center. De app is echter de snelste weg om direct vrije plaatsen te zien.',

            footerSub: '18-Holes Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Golfresort.',
            footerContactHeading: 'Direct contact &amp; Route',
            footerServicesHeading: 'Resort &amp; Online Services',
            footerLinkVouchers: 'Cadeaubonnen online kopen',
            footerLinkApp: 'PC CADDIE App Overzicht',
            footerLinkTeeTimes: 'Starttijden online reserveren',
            footerLinkGuestInfo: 'Gastinformatie &amp; Greenfee',
            footerLegalHeading: 'Juridisch &amp; Informatie',
            footerImprint: 'Colofon / Impressum',
            footerPrivacy: 'Privacyverklaring',
            footerCareer: 'Werken bij het Resort',
            footerCookies: 'Cookie-instellingen',
            footerCopyright: '&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle rechten voorbehouden.',
            footerTagline: 'Beter dan goed. Uw premium golfevenement.'
        }
    };

    function applyLanguage(lang) {
        if (lang !== 'de' && lang !== 'en' && lang !== 'nl') lang = 'de';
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

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        const t = I18N[lang] || I18N.de;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) el.innerHTML = t[key];
        });
    }

    window.setLanguage = applyLanguage;

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                if (lang) applyLanguage(lang);
            });
        });

        const mobileToggle = document.getElementById('mobile-toggle');
        const mainNav = document.getElementById('main-nav');
        if (mobileToggle && mainNav) {
            mobileToggle.addEventListener('click', () => {
                mainNav.classList.toggle('active');
                mobileToggle.classList.toggle('active');
            });
        }

        applyLanguage(currentLang);
    });
})();
