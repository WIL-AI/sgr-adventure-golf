/* ==========================================================================
 Sport- und Golf-Resort Gut Wissmannshof - Mitgliedschaft Landing Page JS
 Interactive Logic, Bilingual Translation Engine (DE / EN) & Form Handler
 ========================================================================== */

// Bilingual Translation Dictionary
const translations = {
 de: {
 navPhilosophy: "Philosophie",
 navMemberships: "Mitgliedschaften",
 navTrial: "Schnuppern",
 navContracts: "Transparenz",
 navResort: "Resort",
 navFaq: "FAQ",
 navBtnContact: "Gespräch vereinbaren",

 heroBadge: "Sport- und Golf-Resort Gut Wissmannshof",
 heroTitle: "Ein Preis.<br><span class=\"hero-gold-text\">Ein Versprechen.</span>",
 heroLead: "Mitgliedschaft auf Gut Wissmannshof: Feste Beiträge, 0 € Aufnahmegebühr, keine Umlagen und keine Nachforderungen.",
 btnHeroTrial: "Schnuppermitgliedschaft anfragen",
 btnHeroRates: "Beiträge im Überblick ↓",

 trust1Title: "Ganzjährig bespielbar",
 trust1Sub: "Volles Spielrecht auf Resort Course",
 trust2Title: "0 € Aufnahmegebühr",
 trust2Sub: "Keine Einlage, keine Anteile",
 trust3Title: "Keine Umlagen",
 trust3Sub: "Investitionen trägt der Betreiber",
 trust4Title: "100 % Planbarkeit",
 trust4Sub: "Monatlich ohne Aufpreis zahlbar",

 tagTransparency: "Maximale Transparenz",
 pillarsHeading: "Drei Dinge, die Sie bei uns nicht finden",
 pillarsSub: "Wir glauben, dass modernes Golfen auf Vertrauen, Klarheit und Verlässlichkeit beruht. Deshalb verzichten wir konsequent auf alles, was Sie anderswo ärgert.",
 pillar1Title: "Keine Aufnahmegebühr",
 pillar1Desc: "Der Eintritt in unsere Gemeinschaft kostet nichts extra. Sie zahlen Ihren Mitgliedsbeitrag, sonst nichts. Kein Einstandsbetrag, keine Aufnahmegebühr, keine Einlage, kein Anteilsschein.",
 pillar2Title: "Keine Umlagen",
 pillar2Desc: "Neue Bewässerung, neuer Fuhrpark, neues Clubhaus: Was auf der Anlage investiert wird, tragen wir als Betreiber. Unsere Mitglieder werden nicht nachträglich zur Kasse gebeten. Nie.",
 pillar3Title: "Keine Nachforderungen",
 pillar3Desc: "Natürlich gibt es Spielrechtsvertrag und AGB. Wir schreiben sie so, dass man sie versteht, und geben sie Ihnen vor der Unterschrift. Darin steht, was Ihre Mitgliedschaft kostet. Was dort nicht steht, kommt später auch nicht dazu.",
 calloutTitle: "Vollkommene Offenheit vor Vertragsabschluss:",
 calloutSub: "Sie können unseren Mitgliedsantrag, die Spielbedingungen und AGB jederzeit transparent einsehen.",
 btnCallout: "Mitgliedsantrag & AGB (Stand 05/2026) ansehen",

 tagFair: "Kalkulierbar & Fair",
 ratesHeading: "Ein Betrag. Klar, fest, kalkulierbar.",
 ratesSub: "Sie wissen am ersten Tag, was das Jahr kostet. Der Beitrag steht fest, wird nicht unterjährig angepasst und enthält alles, was zur Mitgliedschaft gehört. Auf Wunsch zahlen Sie monatlich – ohne Aufschlag, ohne Finanzierung, einfach als zwölf gleiche Beträge.",

 badgeTrial: "Empfehlung für den Start",
 cardTrialTitle: "Schnuppermitgliedschaft",
 cardTrialSub: "Volles Spielrecht zum Kennenlernen ohne Risiko",
 priceTrialPeriod: "pro Monat <span class=\"price-yearly-sub\">(1.020 € pro Jahr)</span>",
 trialF1: "Volles Spielrecht auf dem 18-Loch Resort Course & Canyon Kurs",
 trialF2: "Volle Nutzung aller Trainingsbereiche (Driving Range, Pitching & Putting)",
 trialF3: "Offizieller DGV-Ausweis & Handicapführung",
 trialF4: "Alle regulären Club-Vorteile & Gäste-Privilegien",
 trialF5: "Freie Nutzung aller Übungsanlagen (Driving Range & Grüns)",
 trialF6: "12 Monate Schnupperphase – transparenter Einstieg",
 btnSelectTrial: "Schnuppermitgliedschaft anfragen",

 badgeFull: "Das Premium-Erlebnis",
 cardFullTitle: "Vollmitgliedschaft",
 cardFullSub: "Das uneingeschränkte Rundum-sorglos-Golferlebnis",
 priceFullPeriod: "pro Monat <span class=\"price-yearly-sub\">(1.836 € pro Jahr)</span>",
 fullF1: "Uneingeschränktes Spielrecht auf dem 18-Loch Resort Course & Canyon Kurs",
 fullF2: "Inkl. aller Übungsanlagen, Driving Range & Kurzspielbereiche",
 fullF3: "DGV-Ausweis & weltweite Turnierteilnahme",
 fullF4: "Exklusiver Mehrwert: Jährlich 5 kostenlose Greenfee-Runden im Golfresort Hardenberg inklusive!",
 fullF5: "Vorzugskonditionen für Begleitpersonen & Gäste",
        fullF6: "Locker- & Garderoben-Service inklusive",
        fullF7: "Clubturniere, Mannschaftsspiel & exklusive Events",
 btnSelectFull: "Vollmitgliedschaft anfragen",

 moreRatesTitle: "Weitere maßgeschneiderte Mitgliedschaftsformen",
 periodMonth: "/ Monat",
 btnInquire: "Anfragen",

 	catWeekTitle: "Wochenmitgliedschaft",
	catWeekTag: "Mo. – Fr.",
	catWeekDesc: "Für alle, die flexibel unter der Woche (Mo.–Fr., gilt nicht an Feiertagen) spielen möchten. Spielen am Wochenende und an Feiertagen gegen reduziertes Greenfee möglich.",
	catWeekYearly: "(1.596 € pro Jahr)",

	catSecondTitle: "Zweitmitgliedschaft",
	catSecondTag: "Heimatclub<br>extern",
	catSecondDesc: "Für Golfer mit bestehender Vollmitgliedschaft in einem anderen anerkannten Golfclub.",
	catSecondYearly: "(1.656 € pro Jahr)",

	cat85Title: "Mitglied 85+",
	cat85Tag: "Ab 86<br>Jahre",
	cat85Desc: "Spezieller Tarif für unsere älteren Golffreunde ab dem vollendeten 85. Lebensjahr.",
	cat85Yearly: "(996 € pro Jahr)",

	catGreenfeeTitle: "Greenfee-Mitgliedschaft",
	catGreenfeeTag: "12 × 9-Loch",
	catGreenfeeDesc: "Inkl. 12 × 9-Loch-Runden pro Jahr, offiziellem DGV-Ausweis und weltweiter Handicapführung. Spielen auf der Anlage nach Erreichen der inkludierten Runden gegen reduziertes Greenfee möglich.",
	catGreenfeeYearly: "(780 € pro Jahr)",

	catRemoteTitle: "Fernmitgliedschaft (1. Person)",
	catRemoteTag: "Wohnsitz<br>ab 100 km",
	catRemoteDesc: "Für Golfer ab 100 km Wohnsitzentfernung. Inklusive offiziellem DGV-Ausweis und Handicapführung. Spielen gegen reduziertes Greenfee möglich.",
	catRemoteYearly: "(444 € pro Jahr)",

	catRemote2Title: "Fernmitgliedschaft (2. Person)",
	catRemote2Tag: "Partner<br>Tarif",
	catRemote2Desc: "Partnertarif: Voraussetzung ist, dass der Ehe- oder Lebenspartner bereits Fernmitglied ist. Spielen gegen reduziertes Greenfee möglich.",
	catRemote2Yearly: "(348 € pro Jahr)",

	catTrainTitle: "Trainingsmitgliedschaft",
	catTrainTag: "Range &amp;<br>Canyon",
	catTrainDesc: "Volle Nutzung aller Übungsbereiche (Driving Range, Pitching & Putting) und des Canyon-Kurses.",
	catTrainYearly: "(504 € pro Jahr)",

	catStudentTitle: "Ausbildung / Studenten",
	catStudentTag: "19 – 27<br>Jahre",
	catStudentDesc: "Volles 18-Loch Spielrecht zu fairen Konditionen für Studierende & Azubis mit Nachweis.",
	catStudentYearly: "(528 € pro Jahr)",

	catYouthTitle: "Jugendliche (13–18 J.)",
	catYouthTag: "13 – 18<br>Jahre",
	catYouthDesc: "Nachwuchsförderung: Freies Spiel auf allen Plätzen, Jugendtraining und Turniere.",
	catYouthYearly: "(372 € pro Jahr)",

	catChildTitle: "Kinder (bis 12 Jahre)",
	catChildTag: "Bis 12<br>Jahre",
	catChildDesc: "Spielerischer Einstieg in den Golfsport mit Zugang zu allen Übungsanlagen und Kursen.",
	catChildYearly: "(192 € pro Jahr)",

	catPassivTitle: "Passive Mitgliedschaft",
	catPassivTag: "Ehem.<br>Aktive",
	catPassivDesc: "Clubverbundenheit: Nur möglich, wenn zuvor eine aktive Mitgliedschaft bestand.",
	catPassivYearly: "(372 € pro Jahr)",

 tagStepByStep: "Einfach Ausprobieren",
 pathHeading: "Der entspannte Weg auf den Platz",
 pathSub: "Sie möchten Golf ohne Druck und ohne langfristige Bindung kennenlernen? Bei uns gibt es keine Hürden – starten Sie einfach in Ihrem eigenen Rhythmus.",
 step1Title: "Schnupperkurs & Driving Range",
 step1Desc: "Erste Bälle schlagen, das Gefühl für den Schwung spüren. Völlig unkompliziert auf unserer modernen Driving Range.",
 step2Title: "Platzreife auf Gut Wissmannshof",
 step2Desc: "Lernen Sie die Grundlagen in lockerer Atmosphäre bei unseren Golf-Professionals. Praxisnah, verständlich und mit Spaß.",
 step3Title: "1 Jahr Schnuppermitgliedschaft",
 step3Desc: "Für nur 85 € monatlich volle 365 Tage unbegrenzt spielen, Trainieren, Turniere spielen und Clubfreunde finden.",
 step4Title: "Frei & flexibel entscheiden",
 step4Desc: "Nach dem Schnupperjahr geht Ihr Spielrecht nahtlos in die reguläre Mitgliedschaft über – mit transparenter Kündigungsmöglichkeit.",

 tagContracts: "Transparenz",
 contractsHeading: "Alles schwarz auf weiß.<br>Schon vor Ihrer Entscheidung.",
 contractsLead: "Versteckte Klauseln, Kleingedrucktes mit bösen Überraschungen oder intransparente Vereinsstatuten? Nicht bei uns. Wir stellen alle Vertragsgrundlagen offen zur Verfügung.",
 cL1: "Spielrechtsvertrag in einfacher, juristisch klarer Sprache",
 cL2: "Klar geregelte Laufzeiten und transparente Kündigungsfristen",
 cL3: "Platz- und Spielordnung im Sinne eines respektvollen Miteinanders",
 cL4: "Datenschutz nach strengen europäischen Richtlinien",
 btnDownloadContract: "Mitgliedsantrag (Stand 05/2026) ansehen & drucken",
 btnRequestCall: "Beratungsgespräch anfragen",
 certTitle: "Gut Wissmannshof Transparenz-Garantie",
 certDesc: "„Was nicht im Spielrechtsvertrag steht, kann und wird Ihnen niemals nachträglich berechnet werden.“",
 certSig: "Team Wissmannshof",

 tagResort: "Ihr neues Golf-Zuhause",
 resortHeading: "Mehr als 18 Löcher. Ein echtes Resort.",
 resortSub: "Gut Wissmannshof ist kein anonymer Platz, sondern ein Ort zum Wohlfühlen, Verweilen und Genießen.",
 resort1Title: "18-Loch Resort Course",
 resort1Desc: "Herausforderndes Design, sanfte Hügel, reizvolle Wasserhindernisse und ganzjährig exzellent gepflegte Bahnen.",
 resort2Title: "Resorthotel & Seeterrasse",
 resort2Desc: "Wohnen in Rundhäusern direkt am Platz und nach der Runde auf der Sonnenterrasse regionale und mediterrane Spitzenküche genießen.",
 resort3Title: "Golfakademie & Übungszentrum",
 resort3Desc: "25 überdachte Abschlagplätze, Chipping Green, Putting Green sowie zielgerichtete Einzel- und Gruppenkurse bei PGA-Profis.",
 resort4Title: "Gemeinschaft & Clubleben",
 resort4Desc: "Herzliche Willkommenskultur, offene Turniere für jede Spielstärke und gesellige After-Work-Runden unter Freunden.",

 tagFaq: "Häufige Fragen",
 faqHeading: "Fragen zur Mitgliedschaft? Hier sind die Antworten.",
 faq1Q: "Gibt es wirklich keine Aufnahmegebühr oder versteckten Kosten?",
 faq1A: "Ja, absolut. Bei uns zahlen Sie ausschließlich den im Vertrag vereinbarten Jahres- bzw. Monatsbeitrag. Es gibt weder Aufnahmegebühren, noch Bausteine, Investitionsumlagen oder sonstige Nachforderungen.",
 faq2Q: "Kostet die monatliche Zahlweise einen Aufpreis?",
 faq2A: "Nein. Sie können Ihren Jahresbeitrag bequem in 12 gleichen Monatsraten per SEPA-Lastschrift zahlen – ohne jeden Ratenzuschlag.",
 faq3Q: "Was passiert nach dem Schnupperjahr?",
 faq3A: "Die Schnuppermitgliedschaft dient dem risikolosen Kennenlernen. Nach Ablauf der 12 Monate geht Ihr Spielrecht nahtlos in die reguläre Mitgliedschaft über – mit transparenter Kündigungsmöglichkeit.",
 faq4Q: "Ist der Platz wirklich das ganze Jahr über bespielbar?",
 faq4A: "Ja! Durch unsere hervorragende Platzpflege und erstklassige Drainage spielen Sie bei uns ganzjährig auf regulären Sommergrüns – ohne monatelange witterungsbedingte Winterpausen (witterungsabhängig).",
 faq5Q: "Welche Vorteile bietet die Partnerschaft mit dem Golfresort Hardenberg?",
 faq5A: "Als Vollmitglied auf Gut Wissmannshof erhalten Sie jedes Jahr 5 kostenlose Greenfee-Runden im Golfresort Hardenberg inklusive. Das bedeutet maximalen Spielgenuss auf mehreren Spitzenplätzen!",

 tagContact: "Persönlicher Draht",
 contactHeading: "Lernen wir uns kennen.",
 contactLead: "Golfen beginnt mit dem ersten Gespräch. Kommen Sie auf einen Kaffee vorbei, spielen Sie eine Runde zur Probe oder lassen Sie sich unverbindlich beraten.",
 contactName: "Team Wissmannshof",
 contactRole: "Mitgliederbetreuung & Clubmanagement",
 contactQuote: "„Wir nehmen uns Zeit für Sie. Transparent, ehrlich und auf Augenhöhe.“",
 labelAddress: "Adresse",
 labelPhone: "Telefon",
 labelEmail: "E-Mail",

 formTitle: "Unverbindliche Anfrage senden",
 formSub: "Wir melden uns schnellstmöglich persönlich bei Ihnen zurück.",
 	lblInterest: "Interesse an Mitgliedschaft",
	optTrial: "Schnuppermitgliedschaft (85 € / Monat)",
	optFull: "Vollmitgliedschaft (153 € / Monat)",
	optWeek: "Wochenmitgliedschaft Mo.–Fr. (133 € / Monat)",
	optSecond: "Zweitmitgliedschaft (138 € / Monat)",
	opt85: "Mitglied 85+ (83 € / Monat)",
	optGreenfee: "Greenfee-Mitgliedschaft (65 € / Monat)",
	optRemote: "Fernmitgliedschaft (1. Person) (37 € / Monat)",
	optRemote2: "Fernmitgliedschaft (2. Person) (29 € / Monat)",
	optTrain: "Trainingsmitgliedschaft (42 € / Monat)",
	optStudent: "Ausbildung / Studenten (44 € / Monat)",
	optYouth: "Jugendliche 13–18 Jahre (31 € / Monat)",
	optChild: "Kinder bis 12 Jahre (16 € / Monat)",
	optPassiv: "Passive Mitgliedschaft (31 € / Monat)",
	optGeneral: "Allgemeine Beratung & Probespielen",
 lblName: "Ihr vollständiger Name *",
 phName: "Vor- und Nachname",
 lblPhone: "Telefonnummer *",
 phPhone: "Für Rückfragen",
 lblEmail: "Ihre E-Mail-Adresse *",
 phEmail: "name@beispiel.de",
 lblHcp: "Aktueller Golf-Status / Handicap",
 optBeginner: "Golf-Einsteiger (noch keine Platzreife)",
 optPR: "Platzreife vorhanden",
 optHcp: "Aktives Handicap (Mitglied in anderem Club)",
 optReturner: "Wiedereinsteiger",
 lblMessage: "Ihre Nachricht oder Wunschtermin (optional)",
 phMessage: "Wann können wir Sie am besten erreichen? Haben Sie spezielle Fragen?",
 btnSubmitForm: "Jetzt unverbindlich anfragen",
 privacyNote: "Ihre Angaben werden vertraulich behandelt und ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.",

 footerCol1: "Resort & Golf",
 fLinkHome: "Startseite Wissmannshof",
 fLinkGuest: "Gäste & Greenfee",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golfakademie & Pros",
 footerCol2: "Direktkontakt",
 fPhone: "Telefon: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fEmail: "E-Mail: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fHours: "Sekretariat: Mo.–So. 08:00 – 18:00 Uhr",
 footerCol3: "Rechtliches",
 fImprint: "Impressum",
 fPrivacy: "Datenschutz",
 fTerms: "AGB & Platzordnung",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle Rechte vorbehalten.",
 fTagline: "Ein Preis. Ein Versprechen. Golfen auf Gut Wissmannshof."
 },
 en: {
 navPhilosophy: "Philosophy",
 navMemberships: "Memberships",
 navTrial: "Trial Path",
 navContracts: "Contract Clarity",
 navResort: "Resort",
 navFaq: "FAQ",
 navBtnContact: "Schedule a Call",

 heroBadge: "Sport- & Golf-Resort Gut Wissmannshof",
 heroTitle: "One Price.<br><span class=\"hero-gold-text\">One Promise.</span>",
 heroLead: "Membership at Gut Wissmannshof: Fixed dues, €0 initiation fee, zero special levies and transparent terms.",
 btnHeroTrial: "Request Trial Membership",
 btnHeroRates: "View All Rates ↓",

 trust1Title: "365 Days a Year",
 trust1Sub: "Full playing rights on 18-hole resort course",
 trust2Title: "€0 Admission Fee",
 trust2Sub: "No deposit, no share purchase",
 trust3Title: "No Special Levies",
 trust3Sub: "All investments covered by operator",
 trust4Title: "100% Predictable",
 trust4Sub: "Payable monthly with zero surcharge",

 tagTransparency: "Maximum Transparency",
 pillarsHeading: "Three Things You Will Never Find Here",
 pillarsSub: "We believe modern golf is built on trust, clarity, and reliability. That is why we consistently avoid everything that causes frustration elsewhere.",
 pillar1Title: "No Admission Fee",
 pillar1Desc: "Joining our golf community costs nothing extra. You only pay your membership fee, nothing else. No joining fee, no initiation charge, no share certificate.",
 pillar2Title: "No Special Levies",
 pillar2Desc: "New irrigation system, upgraded machinery fleet, new clubhouse: All resort investments are funded entirely by us. Our members are never asked to pay extra. Ever.",
 pillar3Title: "No Hidden Surcharges",
 pillar3Desc: "We provide clear contracts and terms that are easy to understand before you sign. They specify exact costs. What isn't listed will never be charged later.",
 calloutTitle: "Total openness before signing:",
 calloutSub: "You can review our membership application, playing terms, and club policies at any time.",
 btnCallout: "View Application & Terms (As of 05/2026)",

 tagFair: "Fair & Predictable",
 ratesHeading: "One Amount. Clear, Fixed, Predictable.",
 ratesSub: "You know on day one exactly what the year will cost. The fee is fixed, never adjusted during the season, and includes everything that belongs to your membership. Pay monthly with zero surcharge if you prefer.",

 badgeTrial: "Recommended for Beginners",
 cardTrialTitle: "Trial Membership",
 cardTrialSub: "Full playing rights to get to know the resort with zero risk",
 priceTrialPeriod: "per month <span class=\"price-yearly-sub\">(€1,020 per year)</span>",
 trialF1: "Full playing rights on the 18-hole Resort Course & Canyon Course",
 trialF2: "Full access to all practice facilities (driving range, pitching & putting)",
 trialF3: "Official DGV handicap card & handicap management",
 trialF4: "All regular club privileges & guest discounts",
 trialF5: "Free use of all practice facilities (driving range & greens)",
 trialF6: "12 months trial phase – transparent start without risk",
 btnSelectTrial: "Request Trial Membership",

 badgeFull: "The Premium Experience",
 cardFullTitle: "Full Membership",
 cardFullSub: "The unrestricted, all-inclusive golf experience",
 priceFullPeriod: "per month <span class=\"price-yearly-sub\">(€1,836 per year)</span>",
 fullF1: "Unlimited playing rights on the 18-hole Resort Course & Canyon Course",
 fullF2: "Includes all practice facilities, driving range & short game area",
 fullF3: "DGV membership card & worldwide tournament eligibility",
 fullF4: "Exclusive Perk: 5 complimentary green fee rounds per year at Golf Resort Hardenberg included!",
 fullF5: "Special guest rates for your playing partners",
        fullF6: "Locker room & wardrobe service included",
        fullF7: "Club tournaments, league games & exclusive member events",
 btnSelectFull: "Request Full Membership",

 moreRatesTitle: "Further Tailored Membership Categories",
 periodMonth: "/ month",
 btnInquire: "Inquire",

 	catWeekTitle: "Weekday Membership",
	catWeekTag: "Mon. – Fri.",
	catWeekDesc: "For players wanting flexible play during the week (Mon.–Fri., not valid on public holidays). Play on weekends and public holidays possible at a reduced green fee.",
	catWeekYearly: "(€1,596 per year)",

	catSecondTitle: "Secondary Membership",
	catSecondTag: "External<br>Club",
	catSecondDesc: "For golfers holding a full membership at another recognized golf club.",
	catSecondYearly: "(€1,656 per year)",

	cat85Title: "Member 85+",
	cat85Tag: "Age 86+",
	cat85Desc: "Special tariff for senior golfers having reached their 85th year of age.",
	cat85Yearly: "(€996 per year)",

	catGreenfeeTitle: "Greenfee Membership",
	catGreenfeeTag: "12 × 9 Holes",
	catGreenfeeDesc: "Includes 12 × 9-hole rounds per year, official DGV card and worldwide handicap management. Play on the course after using included rounds possible at a reduced green fee.",
	catGreenfeeYearly: "(€780 per year)",

	catRemoteTitle: "Remote Membership (1st Person)",
	catRemoteTag: "Residence<br>min. 100 km",
	catRemoteDesc: "For golfers residing at least 100 km away. Includes official DGV card and handicap management. Play possible at a reduced green fee.",
	catRemoteYearly: "(€444 per year)",

	catRemote2Title: "Remote Membership (2nd Person)",
	catRemote2Tag: "Partner<br>Rate",
	catRemote2Desc: "Partner tariff: Valid if spouse or life partner already holds remote membership. Play possible at a reduced green fee.",
	catRemote2Yearly: "(€348 per year)",

	catTrainTitle: "Practice Membership",
	catTrainTag: "Range &amp;<br>Canyon",
	catTrainDesc: "Full access to all practice areas (driving range, pitching & putting) and the 9-hole Canyon course.",
	catTrainYearly: "(€504 per year)",

	catStudentTitle: "Students & Apprentices",
	catStudentTag: "19 – 27<br>yrs",
	catStudentDesc: "Full 18-hole playing rights at preferential rates for students & trainees with valid proof.",
	catStudentYearly: "(€528 per year)",

	catYouthTitle: "Juniors (13–18 yrs)",
	catYouthTag: "13 – 18<br>yrs",
	catYouthDesc: "Youth development: Free play across all courses, junior coaching and tournaments.",
	catYouthYearly: "(€372 per year)",

	catChildTitle: "Kids (up to 12 yrs)",
	catChildTag: "Up to 12<br>yrs",
	catChildDesc: "Playful introduction to golf with full access to practice grounds and courses.",
	catChildYearly: "(€192 per year)",

	catPassivTitle: "Passive Membership",
	catPassivTag: "Former<br>Active",
	catPassivDesc: "Maintain club connection. Only available to former active members of Gut Wissmannshof.",
	catPassivYearly: "(€372 per year)",

 tagStepByStep: "Easy Start",
 pathHeading: "Your Relaxed Path onto the Course",
 pathSub: "Want to explore golf without pressure or long-term obligations? We keep things simple – get started at your own pace.",
 step1Title: "Taster Course & Driving Range",
 step1Desc: "Hit your first balls and feel the rhythm of the swing. Super relaxed on our modern driving range.",
 step2Title: "Course License at Gut Wissmannshof",
 step2Desc: "Learn the fundamentals in an enjoyable setting with our golf professionals. Practical, engaging, and fun.",
 step3Title: "1-Year Trial Membership",
 step3Desc: "For just €85 per month, enjoy 365 days of unlimited golf, practice, club tournaments, and new friendships.",
 step4Title: "Decide Freely & Flexibly",
 step4Desc: "After your trial year, your playing rights transition seamlessly into regular membership – with transparent cancellation options.",

 tagContracts: "Contract Clarity",
 contractsHeading: "Everything in Black and White.<br>Before You Decide.",
 contractsLead: "Hidden clauses, complicated small print, or intransparent club politics? Not with us. We share all terms and conditions with complete openness.",
 cL1: "Playing rights contract in plain, legally clear language",
 cL2: "Clearly defined terms and transparent cancellation periods",
 cL3: "Course and club etiquette fostering mutual respect",
 cL4: "Data protection adhering to strict European GDPR standards",
 btnDownloadContract: "Membership Application (05/2026) & Print",
 btnRequestCall: "Schedule Personal Consultation",
 certTitle: "Gut Wissmannshof Transparency Guarantee",
 certDesc: "“Whatever is not explicitly stated in your contract will never and can never be billed to you subsequently.”",
 certSig: "Team Wissmannshof",

 tagResort: "Your New Golf Home",
 resortHeading: "More than 18 Holes. A Genuine Resort.",
 resortSub: "Gut Wissmannshof is not an anonymous course, but a destination to relax, stay, and enjoy life.",
 resort1Title: "18-Hole Resort Course",
 resort1Desc: "Challenging course design, rolling hills, scenic water hazards, and playable 365 days on regular summer greens.",
 resort2Title: "Resort Hotel & Lake Terrace",
 resort2Desc: "Stay in unique circular guest houses right on the course and enjoy regional and Mediterranean cuisine on the lake terrace.",
 resort3Title: "Golf Academy & Practice Center",
 resort3Desc: "25 covered driving bays, chipping green, putting green, and modern fitting and coaching technology.",
 resort4Title: "Community & Club Life",
 resort4Desc: "Warm welcoming culture, tournaments for every handicap level, and regular club gatherings among friends.",

 tagFaq: "Frequently Asked Questions",
 faqHeading: "Questions About Membership? Here Are the Answers.",
 faq1Q: "Are there truly zero admission fees or hidden costs?",
 faq1A: "Yes, absolutely. You only pay the agreed annual or monthly fee specified in your contract. There are no entry fees, club shares, investment levies, or surprise surcharges.",
 faq2Q: "Does monthly payment incur an additional fee?",
 faq2A: "No. You can easily pay your annual fee in 12 equal monthly installments via SEPA direct debit – with zero extra charges.",
 faq3Q: "What happens after the trial year?",
 faq3A: "The trial membership provides 12 full months of exploration. Afterwards, your playing rights seamlessly transition into regular membership, with transparent cancellation terms.",
 faq4Q: "Is the course truly open and playable year-round?",
 faq4A: "Yes! Thanks to outstanding course maintenance and excellent drainage, our course is playable year-round on regular summer greens (subject to weather conditions).",
 faq5Q: "What benefits does the Hardenberg partnership offer?",
 faq5A: "As a Full Member at Gut Wissmannshof, you receive 5 complimentary green fee rounds every year for the renowned Golf Resort Hardenberg included – ensuring varied championship golf at top courses!",

 tagContact: "Direct Contact",
 contactHeading: "Let's Connect Personally.",
 contactLead: "Golf starts with a friendly conversation. Stop by for coffee, play a test round, or get advice tailored to your game.",
 contactName: "Team Wissmannshof",
 contactRole: "Member Relations & Club Management",
 contactQuote: "“We take the time to answer your questions. Transparently, honestly, and on equal footing.”",
 labelAddress: "Address",
 labelPhone: "Phone",
 labelEmail: "Email",

 formTitle: "Send Non-Binding Inquiry",
 formSub: "We will get back to you as quickly as possible.",
 	lblInterest: "Membership of Interest",
	optTrial: "Trial Membership (€85 / month)",
	optFull: "Full Membership (€153 / month)",
	optWeek: "Weekday Membership Mon.–Fri. (€133 / month)",
	optSecond: "Secondary Membership (€138 / month)",
	opt85: "Member 85+ (€83 / month)",
	optGreenfee: "Greenfee Membership (€65 / month)",
	optRemote: "Remote Membership (1st Person) (€37 / month)",
	optRemote2: "Remote Membership (2nd Person) (€29 / month)",
	optTrain: "Practice Membership (€42 / month)",
	optStudent: "Students & Apprentices (€44 / month)",
	optYouth: "Juniors 13–18 yrs (€31 / month)",
	optChild: "Kids up to 12 yrs (€16 / month)",
	optPassiv: "Passive Membership (€31 / month)",
	optGeneral: "General Consultation & Test Round",
 lblName: "Your Full Name *",
 phName: "First and last name",
 lblPhone: "Phone Number *",
 phPhone: "For direct follow-up",
 lblEmail: "Your Email Address *",
 phEmail: "name@example.com",
 lblHcp: "Current Golf Status / Handicap",
 optBeginner: "Golf Beginner (no license yet)",
 optPR: "Course License acquired",
 optHcp: "Active Handicap (Member at another club)",
 optReturner: "Returning Golfer",
 lblMessage: "Your Message or Preferred Date (Optional)",
 phMessage: "When is the best time to reach you? Do you have specific questions?",
 btnSubmitForm: "Submit Inquiry Now",
 privacyNote: "Your information will be handled confidentially and used solely to process your inquiry.",

 footerCol1: "Resort & Golf",
 fLinkHome: "Main Website Wissmannshof",
 fLinkGuest: "Guests & Green Fee",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golf Academy & Pros",
 footerCol2: "Direct Contact",
 fPhone: "Phone: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fEmail: "Email: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fHours: "Club Office: Mon.–Sun. 08:00 AM – 06:00 PM",
 footerCol3: "Legal",
 fImprint: "Imprint",
 fPrivacy: "Privacy Policy",
 fTerms: "Terms & Course Rules",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. All rights reserved.",
 fTagline: "One Price. One Promise. Golfing at Gut Wissmannshof."
 },
 nl: {
 navPhilosophy: "Filosofie",
 navMemberships: "Lidmaatschappen",
 navTrial: "Kennismaken",
 navContracts: "Transparantie",
 navResort: "Resort",
 navFaq: "FAQ",
 navBtnContact: "Gesprek plannen",

 heroBadge: "Sport- en Golf-Resort Gut Wissmannshof",
 heroTitle: "Eén prijs.<br><span class=\"hero-gold-text\">Eén belofte.</span>",
 heroLead: "Lidmaatschap op Gut Wissmannshof: vaste contributies, € 0 inschrijfgeld, geen extra heffingen en geen verrassingen achteraf.",
 btnHeroTrial: "Proeflidmaatschap aanvragen",
 btnHeroRates: "Tarieven in één oogopslag ↓",

 trust1Title: "Het hele jaar bespeelbaar",
 trust1Sub: "Volledig speelrecht op de Resort Course",
 trust2Title: "€ 0 inschrijfgeld",
 trust2Sub: "Geen inleg, geen participaties",
 trust3Title: "Geen extra heffingen",
 trust3Sub: "Investeringen worden door de exploitant gedragen",
 trust4Title: "100% duidelijkheid",
 trust4Sub: "Maandelijks zonder toeslag te betalen",

 tagTransparency: "Maximale Transparantie",
 pillarsHeading: "Drie dingen die u bij ons niet zult vinden",
 pillarsSub: "Wij geloven dat modern golf draait om vertrouwen, duidelijkheid en betrouwbaarheid. Daarom laten we consequent alles weg wat elders ergernis oplevert.",
 pillar1Title: "Geen inschrijfgeld",
 pillar1Desc: "Lid worden van onze gemeenschap kost niets extra. U betaalt uw contributie en verder niets. Geen entreegeld, geen inschrijfgeld, geen inleg, geen participatiebewijs.",
 pillar2Title: "Geen extra heffingen",
 pillar2Desc: "Nieuwe beregening, nieuw machinepark, nieuw clubhuis: alles wat op de baan wordt geïnvesteerd, betalen wij als exploitant. Onze leden krijgen nooit een naheffing.",
 pillar3Title: "Geen verborgen kosten",
 pillar3Desc: "Uiteraard zijn er een speelrechtovereenkomst en algemene voorwaarden. Wij schrijven ze in duidelijke taal en geven ze vooraf. Wat er niet in staat, wordt later ook niet berekend.",
 calloutTitle: "Volledige openheid vóór ondertekening:",
 calloutSub: "U kunt ons inschrijfformulier, de spelvoorwaarden en algemene voorwaarden op elk moment inzien.",
 btnCallout: "Inschrijfformulier & Voorwaarden (05/2026) bekijken",

 tagFair: "Helder & Eerlijk",
 ratesHeading: "Eén bedrag. Helder, vast, overzichtelijk.",
 ratesSub: "U weet vanaf dag één precies wat het jaar kost. De contributie staat vast, wordt tussentijds niet aangepast en omvat alles wat bij uw lidmaatschap hoort. Desgewenst betaalt u maandelijks – zonder toeslag, gewoon in twaalf gelijke termijnen.",

 badgeTrial: "Aanrader om te starten",
 cardTrialTitle: "Proeflidmaatschap",
 cardTrialSub: "Volledig speelrecht om vrijblijvend kennis te maken",
 priceTrialPeriod: "per maand <span class=\"price-yearly-sub\">(€ 1.020 per jaar)</span>",
 trialF1: "Volledig speelrecht op de 18-holes Resort Course & Canyon Course",
 trialF2: "Volledig gebruik van alle trainingsfaciliteiten (Driving Range, Pitching & Putting)",
 trialF3: "Officieel DGV-pasje & handicapregistratie",
 trialF4: "Alle reguliere clubvoordelen & gastenprivileges",
 trialF5: "Vrij gebruik van alle oefenfaciliteiten (Driving Range & greens)",
 trialF6: "12 maanden kennismakingsfase – transparante instap",
 btnSelectTrial: "Proeflidmaatschap aanvragen",

 badgeFull: "De Premium Belevenis",
 cardFullTitle: "Volledig Lidmaatschap",
 cardFullSub: "Onbeperkt en zorgeloos golfplezier",
 priceFullPeriod: "per maand <span class=\"price-yearly-sub\">(€ 1.836 per jaar)</span>",
 fullF1: "Onbeperkt speelrecht op de 18-holes Resort Course & Canyon Course",
 fullF2: "Incl. alle oefenfaciliteiten, Driving Range & kortspelgebieden",
 fullF3: "DGV-pasje & wereldwijde toernooideelname",
 fullF4: "Exclusief voordeel: jaarlijks 5 gratis greenfeerondes bij Golfresort Hardenberg inbegrepen!",
 fullF5: "Voordeeltarieven voor meespelende gasten",
 fullF6: "Locker- & garderobeservice inbegrepen",
 fullF7: "Clubwedstrijden, competitie & exclusieve leden-events",
 btnSelectFull: "Volledig lidmaatschap aanvragen",

 moreRatesTitle: "Overige lidmaatschapsvormen op maat",
 periodMonth: "/ maand",
 btnInquire: "Aanvragen",

 catWeekTitle: "Weeklidmaatschap",
 catWeekTag: "Ma. – Vr.",
 catWeekDesc: "Voor wie flexibel doordeweeks (ma.–vr., m.u.v. feestdagen) wil spelen. Spelen in het weekend en op feestdagen mogelijk tegen gereduceerde greenfee.",
 catWeekYearly: "(€ 1.596 per jaar)",

 catSecondTitle: "Tweede Lidmaatschap",
 catSecondTag: "Homeclub<br>elders",
 catSecondDesc: "Voor golfers met een bestaand volledig lidmaatschap bij een andere erkende golfclub.",
 catSecondYearly: "(€ 1.656 per jaar)",

 cat85Title: "Lid 85+",
 cat85Tag: "Vanaf 86<br>jaar",
 cat85Desc: "Speciaal tarief voor onze oudere golfvrienden vanaf het bereiken van het 85e levensjaar.",
 cat85Yearly: "(€ 996 per jaar)",

 catGreenfeeTitle: "Greenfee-Lidmaatschap",
 catGreenfeeTag: "12 × 9 Holes",
 catGreenfeeDesc: "Incl. 12 × 9-holes rondes per jaar, officieel DGV-pasje en wereldwijde handicapregistratie. Extra rondes mogelijk tegen gereduceerde greenfee.",
 catGreenfeeYearly: "(€ 780 per jaar)",

 catRemoteTitle: "Afstandslidmaatschap (1e pers.)",
 catRemoteTag: "Woonplaats<br>vanaf 100 km",
 catRemoteDesc: "Voor golfers op minstens 100 km reisafstand. Inclusief officieel DGV-pasje en handicapregistratie. Spelen tegen gereduceerde greenfee mogelijk.",
 catRemoteYearly: "(€ 444 per jaar)",

 catRemote2Title: "Afstandslidmaatschap (2e pers.)",
 catRemote2Tag: "Partner<br>Tarief",
 catRemote2Desc: "Partnertarief: voorwaarde is dat echtgenoot of partner reeds afstandslid is. Spelen tegen gereduceerde greenfee mogelijk.",
 catRemote2Yearly: "(€ 348 per jaar)",

 catTrainTitle: "Trainingslidmaatschap",
 catTrainTag: "Range &amp;<br>Canyon",
 catTrainDesc: "Volledig gebruik van alle oefenfaciliteiten (Driving Range, Pitching & Putting) en de Canyon Course.",
 catTrainYearly: "(€ 504 per jaar)",

 catStudentTitle: "Studenten & Scholieren",
 catStudentTag: "19 – 27<br>jaar",
 catStudentDesc: "Volledig 18-holes speelrecht tegen voordelige voorwaarden voor studenten en leerlingen op vertoon van bewijs.",
 catStudentYearly: "(€ 528 per jaar)",

 catYouthTitle: "Jeugd (13–18 jaar)",
 catYouthTag: "13 – 18<br>jaar",
 catYouthDesc: "Jeugdontwikkeling: vrij spelen op alle banen, jeugdtraining en wedstrijden.",
 catYouthYearly: "(€ 372 per jaar)",

 catChildTitle: "Kinderen (t/m 12 jaar)",
 catChildTag: "T/m 12<br>jaar",
 catChildDesc: "Spelenderwijs kennismaken met golf met toegang tot alle oefenfaciliteiten en cursussen.",
 catChildYearly: "(€ 192 per jaar)",

 catPassivTitle: "Passief Lidmaatschap",
 catPassivTag: "Voorm.<br>Actief",
 catPassivDesc: "Verbonden blijven met de club: alleen mogelijk indien er eerder een actief lidmaatschap bestond.",
 catPassivYearly: "(€ 372 per jaar)",

 tagStepByStep: "Eenvoudig proberen",
 pathHeading: "De ontspannen weg naar de baan",
 pathSub: "Wilt u golf zonder druk en zonder langdurige verplichtingen leren kennen? Bij ons zijn er geen drempels – start gewoon in uw eigen tempo.",
 step1Title: "Kennismakingscursus & Driving Range",
 step1Desc: "Eerste ballen slaan en het gevoel van de swing ervaren. Geheel ongedwongen op onze moderne Driving Range.",
 step2Title: "Baanpermissie op Gut Wissmannshof",
 step2Desc: "Leer de basis in een ontspannen sfeer bij onze golfprofessionals. Praktijkgericht, duidelijk en met plezier.",
 step3Title: "1 jaar proeflidmaatschap",
 step3Desc: "Voor slechts € 85 per maand 365 dagen onbeperkt spelen, trainen, wedstrijden spelen en clubvrienden maken.",
 step4Title: "Vrij & flexibel beslissen",
 step4Desc: "Na het proefjaar gaat uw speelrecht naadloos over in het reguliere lidmaatschap – met transparante opzegmogelijkheid.",

 tagContracts: "Transparantie",
 contractsHeading: "Alles zwart op wit.<br>Nog vóór uw beslissing.",
 contractsLead: "Verborgen clausules, kleine lettertjes met onaangename verrassingen of ondoorzichtige clubregels? Niet bij ons. Wij stellen alle contractdocumenten openlijk beschikbaar.",
 cL1: "Speelrechtovereenkomst in heldere, juridisch duidelijke taal",
 cL2: "Duidelijk geregelde looptijden en transparante opzegtermijnen",
 cL3: "Baan- en spelreglement gericht op respectvol samenspel",
 cL4: "Privacybescherming volgens strenge Europese AVG-richtlijnen",
 btnDownloadContract: "Inschrijfformulier (05/2026) bekijken & printen",
 btnRequestCall: "Adviesgesprek aanvragen",
 certTitle: "Gut Wissmannshof Transparantie-Garantie",
 certDesc: "„Wat niet in de speelrechtovereenkomst staat, kan en zal u nooit achteraf in rekening worden gebracht.“",
 certSig: "Team Wissmannshof",

 tagResort: "Uw nieuwe golf-thuis",
 resortHeading: "Meer dan 18 holes. Een echt resort.",
 resortSub: "Gut Wissmannshof is geen anonieme golfbaan, maar een plek om u thuis te voelen, te ontspannen en te genieten.",
 resort1Title: "18-Holes Resort Course",
 resort1Desc: "Uitdagend ontwerp, glooiende heuvels, fraaie waterhindernissen en het hele jaar uitstekend onderhouden banen.",
 resort2Title: "Resorthotel & Meerterras",
 resort2Desc: "Verblijven in ronde gastenverblijven direct aan de baan en na de ronde op het zonneterras genieten van regionale en mediterrane topkeuken.",
 resort3Title: "Golfacademie & Oefencentrum",
 resort3Desc: "25 overdekte afslagplaatsen, chipping green, putting green en gerichte privé- en groepslessen bij PGA-pros.",
 resort4Title: "Gemeenschap & Clubleven",
 resort4Desc: "Hartelijke welkomstcultuur, open toernooien voor elk spelniveau en gezellige after-work rondes met vrienden.",

 tagFaq: "Veelgestelde vragen",
 faqHeading: "Vragen over het lidmaatschap? Hier zijn de antwoorden.",
 faq1Q: "Is er echt geen inschrijfgeld of verborgen kosten?",
 faq1A: "Ja, absoluut. Bij ons betaalt u uitsluitend de overeengekomen jaar- of maandcontributie. Er zijn geen inschrijfgelden, participaties, investeringsheffingen of naheffingen.",
 faq2Q: "Kost maandelijks betalen extra?",
 faq2A: "Nee. U kunt uw jaarcontributie gemakkelijk in 12 gelijke maandtermijnen via SEPA-incasso betalen – zonder enige toeslag.",
 faq3Q: "Wat gebeurt er na het proefjaar?",
 faq3A: "Het proeflidmaatschap is bedoeld om risicovrij kennis te maken. Na 12 maanden gaat uw speelrecht naadloos over in een regulier lidmaatschap, met heldere opzegmogelijkheid.",
 faq4Q: "Is de baan echt het hele jaar door bespeelbaar?",
 faq4A: "Ja! Dankzij ons uitstekende baanonderhoud en drainage speelt u bij ons vrijwel het hele jaar door op reguliere zomergreens (afhankelijk van de weersomstandigheden).",
 faq5Q: "Welke voordelen biedt de samenwerking met Golfresort Hardenberg?",
 faq5A: "Als volledig lid op Gut Wissmannshof ontvangt u elk jaar 5 gratis greenfeerondes bij Golfresort Hardenberg inbegrepen. Zo geniet u van extra variatie op meerdere topbanen!",

 tagContact: "Persoonlijk contact",
 contactHeading: "Laten we kennismaken.",
 contactLead: "Golf begint met een eerste gesprek. Kom langs voor een kop koffie, speel een proefronde of laat u vrijblijvend adviseren.",
 contactName: "Team Wissmannshof",
 contactRole: "Ledenbegeleiding & Clubmanagement",
 contactQuote: "„Wij nemen de tijd voor u. Transparant, eerlijk en op gelijk niveau.“",
 labelAddress: "Adres",
 labelPhone: "Telefoon",
 labelEmail: "E-mail",

 formTitle: "Vrijblijvende aanvraag versturen",
 formSub: "Wij nemen zo snel mogelijk persoonlijk contact met u op.",
 lblInterest: "Interesse in lidmaatschap",
 optTrial: "Proeflidmaatschap (€ 85 / maand)",
 optFull: "Volledig lidmaatschap (€ 153 / maand)",
 optWeek: "Weeklidmaatschap ma.–vr. (€ 133 / maand)",
 optSecond: "Tweede lidmaatschap (€ 138 / maand)",
 opt85: "Lid 85+ (€ 83 / maand)",
 optGreenfee: "Greenfee-lidmaatschap (€ 65 / maand)",
 optRemote: "Afstandslidmaatschap (1e pers.) (€ 37 / maand)",
 optRemote2: "Afstandslidmaatschap (2e pers.) (€ 29 / maand)",
 optTrain: "Trainingslidmaatschap (€ 42 / maand)",
 optStudent: "Studenten & Scholieren (€ 44 / maand)",
 optYouth: "Jeugd 13–18 jaar (€ 31 / maand)",
 optChild: "Kinderen t/m 12 jaar (€ 16 / maand)",
 optPassiv: "Passief lidmaatschap (€ 31 / maand)",
 optGeneral: "Algemeen advies & Proefspelen",
 lblName: "Uw volledige naam *",
 phName: "Voor- en achternaam",
 lblPhone: "Telefoonnummer *",
 phPhone: "Voor telefonisch contact",
 lblEmail: "Uw e-mailadres *",
 phEmail: "naam@voorbeeld.nl",
 lblHcp: "Huidige golfstatus / Handicap",
 optBeginner: "Golfbeginner (nog geen baanpermissie)",
 optPR: "Baanpermissie / GVB aanwezig",
 optHcp: "Actieve handicap (lid van andere club)",
 optReturner: "Herintreder",
 lblMessage: "Uw bericht of gewenste datum (optioneel)",
 phMessage: "Wanneer kunnen wij u het beste bereiken? Heeft u specifieke vragen?",
 btnSubmitForm: "Nu vrijblijvend aanvragen",
 privacyNote: "Uw gegevens worden vertrouwelijk behandeld en uitsluitend gebruikt om uw aanvraag te beantwoorden.",

 footerCol1: "Resort & Golf",
 fLinkHome: "Startpagina Wissmannshof",
 fLinkGuest: "Gasten & Greenfee",
 fLinkAdv: "Adventure Golf",
 fLinkAcad: "Golfacademie & Pros",
 footerCol2: "Direct contact",
 fPhone: "Telefoon: <a href=\"tel:+495543999335\">+49 (0) 55 43 / 999 335</a>",
 fEmail: "E-mail: <a href=\"mailto:info@wissmannshof.de\">info@wissmannshof.de</a>",
 fHours: "Secretariaat: ma.–zo. 08:00 – 18:00 uur",
 footerCol3: "Juridisch",
 fImprint: "Colofon / Impressum",
 fPrivacy: "Privacyverklaring",
 fTerms: "Algemene voorwaarden & Baanregels",
 fCopyright: "&copy; 2026 Sport- und Golf-Resort Gut Wissmannshof. Alle rechten voorbehouden.",
 fTagline: "Eén prijs. Eén belofte. Golfen op Gut Wissmannshof."
 }
};

// Global Language State (Shared with Adventure Golf & Guest Info)
const urlParams = new URLSearchParams(window.location.search);
const urlLang = urlParams.get('lang');
let currentLang = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
if (currentLang !== 'en' && currentLang !== 'nl' && currentLang !== 'de') currentLang = 'de';

document.addEventListener('DOMContentLoaded', () => {
 initLanguage();
 initHeaderScroll();
 initMobileNav();
 initPreselectHandlers();
 initFaqAccordion();
 initInquiryForm();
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
}

/* ==========================================================================
 1. Header Background on Scroll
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
 3. Preselect Category in Contact Form from Pricing Cards
 ========================================================================== */
function initPreselectHandlers() {
 const selectBox = document.getElementById('mgl-type');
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
 4. FAQ Accordion Logic
 ========================================================================== */
function initFaqAccordion() {
 const faqItems = document.querySelectorAll('.faq-item');

 faqItems.forEach(item => {
 const questionBtn = item.querySelector('.faq-question');
 if (!questionBtn) return;

 questionBtn.addEventListener('click', () => {
 const isActive = item.classList.contains('active');
 
 // Close all other items
 faqItems.forEach(other => {
 other.classList.remove('active');
 const otherIcon = other.querySelector('.faq-icon');
 if (otherIcon) otherIcon.textContent = '+';
 });

 // Toggle current
 if (!isActive) {
 item.classList.add('active');
 const icon = item.querySelector('.faq-icon');
 if (icon) icon.textContent = '−';
 }
 });
 });
}

/* ==========================================================================
 5. Membership Inquiry Form Handler (mailto generator)
 ========================================================================== */
function initInquiryForm() {
	const form = document.getElementById('membership-form');
	if (!form) return;

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		const type = document.getElementById('mgl-type').value;
		const name = document.getElementById('mgl-name').value.trim();
		const phone = document.getElementById('mgl-phone').value.trim();
		const email = document.getElementById('mgl-email').value.trim();
		const hcp = document.getElementById('mgl-hcp').value;
		const message = document.getElementById('mgl-message').value.trim();

		if (!name || !phone || !email) {
			const reqMsg = currentLang === 'en' ? 'Please fill in all required fields.' : (currentLang === 'nl' ? 'Vul alstublieft alle verplichte velden in.' : 'Bitte füllen Sie alle Pflichtfelder aus.');
			alert(reqMsg);
			return;
		}

		const typeLabels = {
			schnupper: 'Schnuppermitgliedschaft (85 € / Monat)',
			voll: 'Vollmitgliedschaft (153 € / Monat)',
			woche: 'Wochenmitgliedschaft Mo.–Fr. (133 € / Monat)',
			zweit: 'Zweitmitgliedschaft (138 € / Monat)',
			mgl85: 'Mitglied 85+ (83 € / Monat)',
			greenfee: 'Greenfee-Mitgliedschaft (65 € / Monat)',
			fern: 'Fernmitgliedschaft (1. Person) (37 € / Monat)',
			fern2: 'Fernmitgliedschaft (2. Person) (29 € / Monat)',
			training: 'Trainingsmitgliedschaft (42 € / Monat)',
			student: 'Ausbildung / Studenten (44 € / Monat)',
			jugend: 'Jugendliche 13–18 Jahre (31 € / Monat)',
			kinder: 'Kinder bis 12 Jahre (16 € / Monat)',
			passiv: 'Passive Mitgliedschaft (31 € / Monat)',
			beratung: 'Allgemeine Beratung & Probespielen'
		};

		const hcpLabels = {
			einsteiger: 'Golf-Einsteiger (noch keine Platzreife)',
			platzreife: 'Platzreife vorhanden',
			hcp: 'Aktives Handicap (Mitglied in anderem Club)',
			wiedereinsteiger: 'Wiedereinsteiger'
		};

		const typeSelect = document.getElementById('mgl-type');
		const chosenOption = typeSelect && typeSelect.selectedIndex >= 0 ? typeSelect.options[typeSelect.selectedIndex] : null;
		const chosenType = chosenOption ? chosenOption.textContent.trim() : (typeLabels[type] || type);

		const hcpSelect = document.getElementById('mgl-hcp');
		const chosenHcpOption = hcpSelect && hcpSelect.selectedIndex >= 0 ? hcpSelect.options[hcpSelect.selectedIndex] : null;
		const chosenHcp = chosenHcpOption ? chosenHcpOption.textContent.trim() : (hcpLabels[hcp] || hcp);

		const subject = encodeURIComponent(`[via Webseite] Mitgliedschafts-Anfrage: ${chosenType} - ${name}`);
		
		const bodyText = 
`Hallo Team Wissmannshof,

ich interessiere mich für eine Mitgliedschaft auf Gut Wissmannshof (via Webseite):

- Gewünschtes Modell: ${chosenType}
- Name: ${name}
- Telefon: ${phone}
- E-Mail: ${email}
- Aktueller Golf-Status: ${chosenHcp}

${message ? `Nachricht / Anmerkungen:\n${message}\n\n` : ''}====================================================
Hinweis: Diese Anfrage wurde über das Online-Formular auf wissmannshof.golf (via Webseite) gesendet.
Mit freundlichen Grüßen,
${name}`;

		const body = encodeURIComponent(bodyText);
		window.location.href = `mailto:info@wissmannshof.de?subject=${subject}&body=${body}`;
		form.reset();
	});
}
