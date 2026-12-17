/**
 * Sport- und Golf-Resort Gut Wissmannshof - Gutscheine Page Multilingual Controller (DE / EN / NL)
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
            navBuyVoucher: 'Gutschein kaufen',

            heroEyebrow: 'Geschenke &amp; Erlebnisse',
            heroTitle: 'Gutscheine schenken.<br><em>Freude bereiten.</em>',
            heroLead: 'Ob für passionierte Golfer, Golf-Einsteiger oder Abenteurer beim Adventure Golf: Mit einem Gutschein für unser Sport- und Golf-Resort schenken Sie unvergessliche Momente. Bequem online bestellen, sicher bezahlen und sofort als PDF ausdrucken (Print@Home).',
            heroBtnBuy: 'Gutschein online kaufen ↗',
            heroBtnExplore: 'Gutschein-Kategorien entdecken ↓',

            trust1Title: 'Print@Home PDF',
            trust1Sub: 'Sofort ausdrucken &amp; verschenken',
            trust2Title: '100% Flexibel',
            trust2Sub: 'Im gesamten Golfbereich einlösbar',
            trust3Title: 'Sichere Bezahlung',
            trust3Sub: 'Kreditkarte, PayPal &amp; Lastschrift',
            trust4Title: 'Auch in der App',
            trust4Sub: 'Direkt in PC CADDIE verwalten',

            secCatEyebrow: 'Für jeden Anlass das Passende',
            secCatTitle: 'Unsere Gutschein-Welten',
            secCatLead: 'Wählen Sie zwischen flexiblen Wertgutscheinen oder gezielten Erlebnis-Gutscheinen für Golfplatz, Golfakademie, E-Carts, Pro Shop und Adventure Golf.',

            c1Badge: 'Beliebtester Allrounder',
            c1Tag: 'Freie Betragswahl',
            c1Title: 'Wertgutschein',
            c1Desc: 'Die maximale Freiheit beim Schenken. Der Betrag ist frei wählbar und kann im gesamten Golfbereich flexibel für Greenfees, Pro Shop, E-Golfcarts, Trainerstunden oder Adventure Golf eingelöst werden.',
            c1P1: 'Frei wählbarer Wunschbetrag',
            c1P2: 'Gilt für Golfplatz, Pro Shop, Akademie &amp; Adventure Golf',
            c1P3: 'Restguthaben bleibt erhalten',
            c1Btn: 'Wertgutschein kaufen ↗',

            c2Tag: 'Golf Course',
            c2Title: 'Greenfee &amp; Runden',
            c2Desc: 'Eine unvergessliche Golfrunde auf unserem 18-Loch Resort Course mit atemberaubenden Blicken ins Kasseler Land. Auch als 9-Loch Runde, Sundowner oder 5+1 Mehrfachkarte erhältlich.',
            c2P1: '18-Loch oder 9-Loch Spielrechte',
            c2P2: 'Wochentags &amp; Wochenende einlösbar',
            c2P3: 'Das ideale Geschenk für Golfer',
            c2Btn: 'Greenfee-Gutschein wählen ↗',

            c3Tag: 'Mobilität &amp; Komfort',
            c3Title: 'E-Golfcart &amp; Verleih',
            c3Desc: 'Schenken Sie puren Komfort: Eine entspannte Fahrt mit unseren modernen E-Golf-Carts über die sanft hügeligen Fairways unseres Resorts.',
            c3P1: 'Modernste E-Carts mit GPS',
            c3P2: 'Für 18 oder 9 Loch Runden',
            c3P3: 'Maximaler Komfort bei jedem Wetter',
            c3Btn: 'Cart-Gutschein wählen ↗',

            c4Tag: 'Lernen &amp; Verbessern',
            c4Title: 'Golfunterricht &amp; Kurse',
            c4Desc: 'Ob Schnupperkurs für absolute Einsteiger, Platzreifekurs oder exklusives Einzeltraining bei Stefan Quirmbach und unseren PGA-Professionals – Schwungverbesserung garantiert!',
            c4P1: 'Schnupperkurse für Neugierige',
            c4P2: 'DGV-Platzreifekurse',
            c4P3: 'Individuelle PGA-Trainerstunden',
            c4Btn: 'Akademie-Gutschein wählen ↗',

            c5Badge: 'Familienspaß',
            c5Tag: 'Spiel &amp; Abenteuer',
            c5Title: 'Adventure Golf',
            c5Desc: '18 spektakuläre Adventure-Golf-Bahnen mit Piratenschiff, Safaripfad und Wasserhindernissen. Ein Riesenspaß für die ganze Familie, Freunde oder Kindergeburtstage.',
            c5P1: 'Keine Vorkenntnisse oder Ausrüstung nötig',
            c5P2: 'Inklusive Schläger &amp; Bälle',
            c5P3: 'Perfekt für Familien, Paare &amp; Gruppen',
            c5Btn: 'Adventure-Gutschein wählen ↗',

            c6Badge: 'Eigenständiger Bereich',
            c6Tag: 'Kulinarik &amp; Auszeit',
            c6Title: 'Hotel &amp; Restaurant',
            c6Desc: 'Hotel und Restaurant sind wirtschaftlich eigenständige Bereiche – unsere Golf-Gutscheine können dort daher nicht eingelöst werden. Gutscheine für das Hotel oder Restaurant erhalten Sie direkt über die dortige Webseite:',
            c6P1: 'Separater Gutscheinverkauf über das Hotel',
            c6P2: 'Für Restaurant, Sonnenterrasse &amp; Übernachtung',
            c6P3: 'Direkt online auf der Hotel-Webseite bestellbar',
            c6Btn: 'Zur Webseite von Hotel &amp; Restaurant ↗',

            portalEyebrow: 'Offizielles Gutschein-Portal',
            portalTitle: 'Jetzt Gutschein online konfigurieren',
            portalText: 'Klicken Sie auf den Button, um direkt in unser gesichertes PC CADDIE Gutschein-Portal zu gelangen. Dort wählen Sie Ihren Wunschbetrag, können eine persönliche Widmung hinterlegen und erhalten den Gutschein in Sekunden als druckfertiges PDF.',
            portalSsl: '256-Bit SSL-Verschlüsselung',
            portalEmail: 'Sofortige PDF-Zustellung per E-Mail',
            portalBtn: 'Zum Gutschein-Kauf ↗',
            portalSub: 'Öffnet das offizielle PC CADDIE Bestellportal',

            stepsEyebrow: 'Einfach &amp; Schnell',
            stepsTitle: 'In drei Schritten zum perfekten Geschenk',
            stepsLead: 'So unkompliziert bestellen Sie Ihren Gutschein auf Gut Wissmannshof:',
            step1Title: 'Gutscheinart wählen',
            step1Text: 'Entscheiden Sie sich für einen flexiblen Wertgutschein oder einen Themengutschein (z. B. Greenfee, Cart, Golfkurs oder Adventure Golf).',
            step2Title: 'Betrag &amp; Widmung festlegen',
            step2Text: 'Bestimmen Sie den Gutscheinwert und tragen Sie auf Wunsch den Namen des Beschenkten sowie eine persönliche Grußbotschaft ein.',
            step3Title: 'Bezahlen &amp; Sofort drucken',
            step3Text: 'Bezahlen Sie bequem per Kreditkarte oder PayPal. Der Gutschein steht sofort als Print@Home PDF zum Download und Ausdrucken bereit.',

            appTag: 'Mobile Anwendung',
            appTitle: 'Gutscheine auch mobil in der PC CADDIE App kaufen &amp; verwalten',
            appText: 'In der offiziellen PC CADDIE App für Gut Wissmannshof können Sie Gutscheine direkt auf dem Smartphone erwerben, speichern und vor Ort bargeldlos einlösen.',
            appBtn: 'Zur PC CADDIE App Info →',

            faqEyebrow: 'Gut zu wissen',
            faqTitle: 'Häufige Fragen zu Gutscheinen',
            faq1Q: 'Wie und wann erhalte ich den Gutschein?',
            faq1A: 'Direkt nach erfolgreicher Bezahlung im PC CADDIE Portal wird der Gutschein als PDF-Datei erzeugt. Sie können ihn sofort herunterladen und ausdrucken oder digital per E-Mail an den Beschenkten weiterleiten. Zusätzlich erhalten Sie eine Bestätigung an Ihre E-Mail-Adresse.',
            faq2Q: 'Wo können die Gutscheine eingelöst werden (auch im Hotel &amp; Restaurant)?',
            faq2A: 'Unsere Gutscheine gelten im gesamten <strong>Golf- und Freizeitbereich</strong> von Gut Wissmannshof (Greenfee, Golfcarts, Pro Shop, Golfakademie, Driving Range und Adventure Golf). Da das <strong>Hotel und das Restaurant</strong> wirtschaftlich eigenständige Bereiche sind, können unsere Golf-Gutscheine dort nicht eingelöst werden. Gutscheine für das Hotel oder Restaurant können Sie direkt auf der dortigen Webseite bestellen.',
            faq2Btn: 'Zur Webseite von Hotel &amp; Restaurant ↗',
            faq3Q: 'Wie lange ist ein Gutschein von Gut Wissmannshof gültig?',
            faq3A: 'Unsere Gutscheine haben die gesetzliche Gültigkeitsdauer von <strong>3 vollen Kalenderjahren</strong> ab dem Ausstellungsdatum. Der Beschenkte hat also reichlich Zeit, seinen Gutschein ganz entspannt einzulösen.',
            faq4Q: 'Kann das Guthaben in Teilbeträgen eingelöst werden?',
            faq4A: 'Ja, absolut! Wertgutscheine müssen nicht auf einmal eingelöst werden. Ein verbleibendes Restguthaben bleibt auf dem Gutscheincode gespeichert und kann bei folgenden Besuchen flexibel weiter genutzt werden.',
            faq5Q: 'Gibt es Gutscheine für Firmen, Jubiläen und Incentives?',
            faq5A: 'Sehr gerne! Wenn Sie Gutscheine für Mitarbeiter, Geschäftspartner oder Firmenevents in größerer Stückzahl oder mit individuellem Branding wünschen, berät Sie unser Service-Team persönlich. Rufen Sie uns einfach an oder schreiben Sie an <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a>.',
            faq6Q: 'Kann ich Gutscheine auch vor Ort im Service Center erwerben?',
            faq6A: 'Selbstverständlich. Sie können Gutscheine auch jederzeit während der Öffnungszeiten persönlich im Golfsekretariat und Pro Shop erwerben.',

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
            navBuyVoucher: 'Buy Voucher',

            heroEyebrow: 'Gifts &amp; Experiences',
            heroTitle: 'Gift Vouchers.<br><em>Share Pure Joy.</em>',
            heroLead: 'Whether for passionate golfers, golf beginners, or Adventure Golf fans: With a voucher for our Sport & Golf Resort, you gift unforgettable moments. Order easily online, pay securely, and print immediately as a PDF (Print@Home).',
            heroBtnBuy: 'Buy Voucher Online ↗',
            heroBtnExplore: 'Explore Voucher Categories ↓',

            trust1Title: 'Print@Home PDF',
            trust1Sub: 'Print &amp; gift immediately',
            trust2Title: '100% Flexible',
            trust2Sub: 'Redeemable across all golf areas',
            trust3Title: 'Secure Payment',
            trust3Sub: 'Credit card, PayPal &amp; direct debit',
            trust4Title: 'Also in the App',
            trust4Sub: 'Manage directly in PC CADDIE',

            secCatEyebrow: 'Perfect for Every Occasion',
            secCatTitle: 'Our Voucher Categories',
            secCatLead: 'Choose between flexible value vouchers or themed experience vouchers for the Golf Course, Golf Academy, E-Carts, Pro Shop, and Adventure Golf.',

            c1Badge: 'Most Popular',
            c1Tag: 'Custom Amount',
            c1Title: 'Value Voucher',
            c1Desc: 'Maximum freedom when gifting. Choose any desired amount, redeemable flexibly across all golf areas for green fees, Pro Shop, e-golf carts, lessons, or Adventure Golf.',
            c1P1: 'Freely selectable amount',
            c1P2: 'Valid for Golf Course, Pro Shop, Academy &amp; Adventure Golf',
            c1P3: 'Remaining balance stays saved',
            c1Btn: 'Buy Value Voucher ↗',

            c2Tag: 'Golf Course',
            c2Title: 'Green Fee &amp; Rounds',
            c2Desc: 'An unforgettable round of golf on our 18-hole Resort Course with sweeping views over the Kassel countryside. Also available as 9-hole rounds, sundowners, or 5+1 passes.',
            c2P1: '18-hole or 9-hole rounds',
            c2P2: 'Redeemable weekdays &amp; weekends',
            c2P3: 'The ideal gift for golfers',
            c2Btn: 'Choose Green Fee Voucher ↗',

            c3Tag: 'Mobility &amp; Comfort',
            c3Title: 'E-Golf Cart &amp; Rental',
            c3Desc: 'Gift pure comfort: A relaxed ride in our modern electric golf carts across the gently rolling fairways of our resort.',
            c3P1: 'Modern electric carts with GPS',
            c3P2: 'For 18- or 9-hole rounds',
            c3P3: 'Maximum comfort in any weather',
            c3Btn: 'Choose Cart Voucher ↗',

            c4Tag: 'Learn &amp; Improve',
            c4Title: 'Golf Lessons &amp; Courses',
            c4Desc: 'Whether a taster course for complete beginners, a DGV license course, or private coaching with Stefan Quirmbach and our PGA professionals – swing improvement guaranteed!',
            c4P1: 'Taster courses for newcomers',
            c4P2: 'Official DGV license courses',
            c4P3: 'Individual PGA pro lessons',
            c4Btn: 'Choose Academy Voucher ↗',

            c5Badge: 'Family Fun',
            c5Tag: 'Play &amp; Adventure',
            c5Title: 'Adventure Golf',
            c5Desc: '18 spectacular Adventure Golf holes with pirate ship, safari trail, and water hazards. Tremendous fun for the whole family, friends, or kids’ birthdays.',
            c5P1: 'No prior experience or gear needed',
            c5P2: 'Clubs &amp; balls included',
            c5P3: 'Perfect for families, couples &amp; groups',
            c5Btn: 'Choose Adventure Voucher ↗',

            c6Badge: 'Independent Business',
            c6Tag: 'Dining &amp; Stay',
            c6Title: 'Hotel &amp; Restaurant',
            c6Desc: 'Hotel and Restaurant operate as economically independent businesses – therefore our golf vouchers cannot be redeemed there. Vouchers for the Hotel or Restaurant can be ordered directly on their website:',
            c6P1: 'Separate voucher shop via the hotel',
            c6P2: 'For restaurant, sun terrace &amp; overnight stays',
            c6P3: 'Order directly online on the hotel website',
            c6Btn: 'Visit Hotel &amp; Restaurant Website ↗',

            portalEyebrow: 'Official Voucher Portal',
            portalTitle: 'Configure Your Voucher Online Now',
            portalText: 'Click the button to enter our secure PC CADDIE voucher portal. Select your desired amount, add a personal dedication, and receive your voucher within seconds as a ready-to-print PDF.',
            portalSsl: '256-Bit SSL Encryption',
            portalEmail: 'Instant PDF delivery via email',
            portalBtn: 'Go to Voucher Shop ↗',
            portalSub: 'Opens the official PC CADDIE order portal',

            stepsEyebrow: 'Simple &amp; Fast',
            stepsTitle: 'Three Steps to the Perfect Gift',
            stepsLead: 'Ordering your voucher at Gut Wissmannshof is quick and easy:',
            step1Title: 'Choose Voucher Type',
            step1Text: 'Select a flexible value voucher or a themed voucher (e.g. Green Fee, Golf Cart, Golf Course, or Adventure Golf).',
            step2Title: 'Set Amount &amp; Dedication',
            step2Text: 'Choose the voucher value and optionally add the recipient’s name and a personal greeting message.',
            step3Title: 'Pay &amp; Print Instantly',
            step3Text: 'Pay conveniently by credit card or PayPal. Your voucher is immediately available as a Print@Home PDF.',

            appTag: 'Mobile App',
            appTitle: 'Buy &amp; Manage Vouchers on the Go in the PC CADDIE App',
            appText: 'In the official PC CADDIE App for Gut Wissmannshof, you can purchase, store, and redeem vouchers cashlessly right from your smartphone.',
            appBtn: 'PC CADDIE App Overview →',

            faqEyebrow: 'Good to Know',
            faqTitle: 'Frequently Asked Questions about Vouchers',
            faq1Q: 'How and when will I receive the voucher?',
            faq1A: 'Immediately after successful payment in the PC CADDIE portal, the voucher is generated as a PDF file. You can download and print it right away or forward it digitally by email. You will also receive an email confirmation.',
            faq2Q: 'Where can vouchers be redeemed (also in the Hotel &amp; Restaurant)?',
            faq2A: 'Our vouchers are valid throughout the entire <strong>Golf &amp; Leisure area</strong> of Gut Wissmannshof (Green Fee, Golf Carts, Pro Shop, Golf Academy, Driving Range, and Adventure Golf). Because the <strong>Hotel and Restaurant</strong> are economically independent businesses, our golf vouchers cannot be redeemed there. Vouchers for the hotel or restaurant can be ordered directly on their website.',
            faq2Btn: 'Visit Hotel &amp; Restaurant Website ↗',
            faq3Q: 'How long is a Gut Wissmannshof voucher valid?',
            faq3A: 'Our vouchers are valid for the statutory period of <strong>3 full calendar years</strong> from the date of issue, giving the recipient plenty of time to redeem it.',
            faq4Q: 'Can the voucher balance be redeemed in partial amounts?',
            faq4A: 'Yes, absolutely! Value vouchers do not need to be spent all at once. Any remaining balance stays saved on the voucher code for future visits.',
            faq5Q: 'Do you offer corporate vouchers, anniversaries, and incentives?',
            faq5A: 'Gladly! If you would like vouchers for employees, business partners, or corporate events in larger quantities or with custom branding, our service team will be happy to advise you. Just call us or email <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a>.',
            faq6Q: 'Can I also purchase vouchers on site at the Service Center?',
            faq6A: 'Of course. You can also buy vouchers in person at the Golf Office and Pro Shop during opening hours.',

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
            navBuyVoucher: 'Cadeaubon kopen',

            heroEyebrow: 'Cadeaus &amp; Belevenissen',
            heroTitle: 'Cadeaubonnen schenken.<br><em>Plezier geven.</em>',
            heroLead: 'Of het nu voor gepassioneerde golfers, beginners of Adventure Golf-liefhebbers is: met een cadeaubon voor ons Sport- en Golf-Resort schenkt u onvergetelijke momenten. Eenvoudig online bestellen, veilig betalen en direct als PDF afdrukken (Print@Home).',
            heroBtnBuy: 'Cadeaubon online kopen ↗',
            heroBtnExplore: 'Cadeaubon-categorieën ontdekken ↓',

            trust1Title: 'Print@Home PDF',
            trust1Sub: 'Direct afdrukken &amp; schenken',
            trust2Title: '100% Flexibel',
            trust2Sub: 'Inwisselbaar in het hele golfgebied',
            trust3Title: 'Veilig betalen',
            trust3Sub: 'Creditcard, PayPal &amp; incasso',
            trust4Title: 'Ook in de app',
            trust4Sub: 'Direct in PC CADDIE beheren',

            secCatEyebrow: 'Voor elke gelegenheid het juiste cadeau',
            secCatTitle: 'Onze Cadeaubon-Werelden',
            secCatLead: 'Kies uit flexibele waardebonnen of gerichte belevenisbonnen voor Golfbaan, Golfacademie, E-Carts, Pro Shop en Adventure Golf.',

            c1Badge: 'Meest gekozen',
            c1Tag: 'Vrije bedragkeuze',
            c1Title: 'Waardebon',
            c1Desc: 'Maximale vrijheid bij het schenken. Het bedrag is vrij te kiezen en kan in het hele golfgebied flexibel worden besteed aan greenfees, Pro Shop, e-golfcarts, golflessen of Adventure Golf.',
            c1P1: 'Vrij te kiezen bedrag',
            c1P2: 'Geldig voor Golfbaan, Pro Shop, Academie &amp; Adventure Golf',
            c1P3: 'Resttegoed blijft behouden',
            c1Btn: 'Waardebon kopen ↗',

            c2Tag: 'Golf Course',
            c2Title: 'Greenfee &amp; Rondes',
            c2Desc: 'Een onvergetelijke golfronde op onze 18-holes Resort Course met adembenemend uitzicht over het Kasseler Land. Ook verkrijgbaar als 9-holes ronde, sundowner of 5+1 rittenkaart.',
            c2P1: '18-holes of 9-holes rondes',
            c2P2: 'Doordeweeks &amp; in het weekend inwisselbaar',
            c2P3: 'Het ideale cadeau voor golfers',
            c2Btn: 'Greenfee-bon kiezen ↗',

            c3Tag: 'Mobiliteit &amp; Comfort',
            c3Title: 'E-Golfcart &amp; Verhuur',
            c3Desc: 'Schenk puur comfort: een ontspannen rit met onze moderne elektrische golfcarts over de glooiende fairways van ons resort.',
            c3P1: 'Moderne e-carts met GPS',
            c3P2: 'Voor 18- of 9-holes rondes',
            c3P3: 'Maximaal comfort bij elk weer',
            c3Btn: 'Cart-bon kiezen ↗',

            c4Tag: 'Leren &amp; Verbeteren',
            c4Title: 'Golfles &amp; Cursussen',
            c4Desc: 'Of het nu gaat om een kennismakingscursus voor beginners, een baanpermissie-cursus of exclusieve privéles bij Stefan Quirmbach en onze PGA-professionals – swingverbetering gegarandeerd!',
            c4P1: 'Kennismakingscursussen voor nieuwsgierigen',
            c4P2: 'DGV-baanpermissie cursussen',
            c4P3: 'Individuele PGA-pro lessen',
            c4Btn: 'Academie-bon kiezen ↗',

            c5Badge: 'Gezinsplezier',
            c5Tag: 'Spel &amp; Avontuur',
            c5Title: 'Adventure Golf',
            c5Desc: '18 spectaculaire Adventure-Golfbanen met piratenschip, safaripad en waterhindernissen. Geweldig plezier voor het hele gezin, vrienden of kinderfeestjes.',
            c5P1: 'Geen ervaring of eigen materiaal nodig',
            c5P2: 'Inclusief clubs &amp; ballen',
            c5P3: 'Perfect voor gezinnen, stellen &amp; groepen',
            c5Btn: 'Adventure-bon kiezen ↗',

            c6Badge: 'Zelfstandig bedrijf',
            c6Tag: 'Culinair &amp; Overnachten',
            c6Title: 'Hotel &amp; Restaurant',
            c6Desc: 'Hotel en Restaurant zijn economisch zelfstandige bedrijven – onze golf-cadeaubonnen kunnen daar daarom niet worden ingewisseld. Cadeaubonnen voor het hotel of restaurant bestelt u rechtstreeks op hun eigen website:',
            c6P1: 'Aparte cadeaubonverkoop via het hotel',
            c6P2: 'Voor restaurant, zonneterras &amp; overnachting',
            c6P3: 'Direct online op de hotelwebsite te bestellen',
            c6Btn: 'Naar de website van Hotel &amp; Restaurant ↗',

            portalEyebrow: 'Officieel Cadeaubon-Portaal',
            portalTitle: 'Stel uw cadeaubon direct online samen',
            portalText: 'Klik op de knop om rechtstreeks naar ons beveiligde PC CADDIE cadeaubonportaal te gaan. Kies uw gewenste bedrag, voeg een persoonlijke boodschap toe en ontvang de bon binnen enkele seconden als printklare PDF.',
            portalSsl: '256-Bit SSL-versleuteling',
            portalEmail: 'Directe PDF-bezorging per e-mail',
            portalBtn: 'Naar cadeaubon-aankoop ↗',
            portalSub: 'Opent het officiële PC CADDIE bestelportaal',

            stepsEyebrow: 'Eenvoudig &amp; Snel',
            stepsTitle: 'In drie stappen naar het perfecte cadeau',
            stepsLead: 'Zo eenvoudig bestelt u uw cadeaubon op Gut Wissmannshof:',
            step1Title: 'Soort cadeaubon kiezen',
            step1Text: 'Kies voor een flexibele waardebon of een themabon (bijv. Greenfee, Cart, Golfcursus of Adventure Golf).',
            step2Title: 'Bedrag &amp; boodschap invoeren',
            step2Text: 'Bepaal de waarde en voeg desgewenst de naam van de ontvanger en een persoonlijke groet toe.',
            step3Title: 'Betalen &amp; direct printen',
            step3Text: 'Betaal veilig met creditcard of PayPal. De cadeaubon staat direct klaar als Print@Home PDF om te downloaden en printen.',

            appTag: 'Mobiele App',
            appTitle: 'Cadeaubonnen ook mobiel kopen &amp; beheren in de PC CADDIE App',
            appText: 'In de officiële PC CADDIE App voor Gut Wissmannshof kunt u cadeaubonnen direct op uw smartphone kopen, bewaren en ter plaatse contactloos inwisselen.',
            appBtn: 'Naar PC CADDIE App Info →',

            faqEyebrow: 'Goed om te weten',
            faqTitle: 'Veelgestelde vragen over cadeaubonnen',
            faq1Q: 'Hoe en wanneer ontvang ik de cadeaubon?',
            faq1A: 'Direct na geslaagde betaling in het PC CADDIE portaal wordt de cadeaubon als PDF aangemaakt. U kunt deze direct downloaden en printen of digitaal per e-mail doorsturen. Daarnaast ontvangt u een bevestiging per e-mail.',
            faq2Q: 'Waar kunnen de cadeaubonnen worden ingewisseld (ook in Hotel &amp; Restaurant)?',
            faq2A: 'Onze cadeaubonnen zijn geldig in het hele <strong>golf- en vrijetijdsgedeelte</strong> van Gut Wissmannshof (Greenfee, Golfcarts, Pro Shop, Golfacademie, Driving Range en Adventure Golf). Omdat het <strong>Hotel en het Restaurant</strong> economisch zelfstandige bedrijven zijn, kunnen onze golf-cadeaubonnen daar niet worden ingewisseld. Cadeaubonnen voor het hotel of restaurant bestelt u rechtstreeks op hun eigen website.',
            faq2Btn: 'Naar de website van Hotel &amp; Restaurant ↗',
            faq3Q: 'Hoe lang is een cadeaubon van Gut Wissmannshof geldig?',
            faq3A: 'Onze cadeaubonnen hebben de wettelijke geldigheidsduur van <strong>3 volledige kalenderjaren</strong> vanaf de uitgiftedatum. De ontvanger heeft dus alle tijd om de bon op zijn gemak in te wisselen.',
            faq4Q: 'Kan het tegoed in delen worden besteed?',
            faq4A: 'Ja, zeker! Waardebonnen hoeven niet in één keer te worden besteed. Een eventueel resttegoed blijft op de code bewaard en kan bij een volgend bezoek worden gebruikt.',
            faq5Q: 'Zijn er cadeaubonnen voor bedrijven, jubilea en incentives?',
            faq5A: 'Graag zelfs! Wenst u cadeaubonnen voor medewerkers, zakenrelaties of bedrijfsevenementen in grotere aantallen of met eigen branding? Ons serviceteam adviseert u graag persoonlijk via telefoon of <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a>.',
            faq6Q: 'Kan ik cadeaubonnen ook ter plaatse bij het Service Center kopen?',
            faq6A: 'Uiteraard. U kunt tijdens openingstijden altijd persoonlijk cadeaubonnen kopen bij het golfsecretariaat en in de Pro Shop.',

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
