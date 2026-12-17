/**
 * Sport- und Golf-Resort Gut Wissmannshof - Legal Pages Multilingual Controller (DE / EN / NL)
 * Handles header navigation, hero, footer, and legal language notice on Impressum & Datenschutz.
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
            impTag: 'Rechtliche Angaben',
            impTitle: 'Impressum',
            impLead: 'Pflichtangaben gemäß § 5 DDG und § 18 Abs. 2 MStV',
            privTag: 'DSGVO &amp; TDDDG',
            privTitle: 'Datenschutzerklärung',
            privLead: 'Informationen zur Verarbeitung Ihrer personenbezogenen Daten',
            legalNotice: '',
            footerSub: '18-Loch Resort Course, Canyon Academy Kurs, Adventure Golf &amp; Premium-Golfresort.',
            footerContactHeading: 'Direktkontakt &amp; Anreise',
            footerLegalHeading: 'Rechtliches &amp; Information',
            footerImprint: 'Impressum',
            footerPrivacy: 'Datenschutz',
            footerGuestInfo: 'Gast-Informationen',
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
            impTag: 'Legal Notice',
            impTitle: 'Imprint',
            impLead: 'Statutory information pursuant to § 5 DDG and § 18 (2) MStV',
            privTag: 'GDPR &amp; TDDDG',
            privTitle: 'Privacy Policy',
            privLead: 'Information on the processing of your personal data',
            legalNotice: '<strong>Language Notice:</strong> As a German golf resort operated by Sport- &amp; Golf-Resort Gut Wissmannshof GmbH (Wissmannshof 1, 34355 Staufenberg, Germany), the legally binding version of our legal disclosures and privacy policy below is provided in German. If you have any questions in English, please contact us at <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a>.',
            footerSub: '18-Hole Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Golf Resort.',
            footerContactHeading: 'Contact &amp; Directions',
            footerLegalHeading: 'Legal &amp; Information',
            footerImprint: 'Imprint',
            footerPrivacy: 'Privacy Policy',
            footerGuestInfo: 'Guest Information',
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
            impTag: 'Juridische gegevens',
            impTitle: 'Colofon / Impressum',
            impLead: 'Wettelijke verplichte gegevens conform § 5 DDG en § 18 lid 2 MStV',
            privTag: 'AVG / DSGVO &amp; TDDDG',
            privTitle: 'Privacyverklaring',
            privLead: 'Informatie over de verwerking van uw persoonsgegevens',
            legalNotice: '<strong>Taalopmerking:</strong> Omdat Sport- &amp; Golf-Resort Gut Wissmannshof GmbH (Wissmannshof 1, 34355 Staufenberg, Duitsland) in Duitsland is gevestigd, is de juridisch bindende tekst van ons colofon en privacybeleid hieronder in het Duits opgesteld. Heeft u vragen? Neem gerust contact met ons op via <a href="mailto:info@wissmannshof.de">info@wissmannshof.de</a>.',
            footerSub: '18-Holes Resort Course, Canyon Academy Course, Adventure Golf &amp; Premium Golfresort.',
            footerContactHeading: 'Direct contact &amp; Route',
            footerLegalHeading: 'Juridisch &amp; Informatie',
            footerImprint: 'Colofon / Impressum',
            footerPrivacy: 'Privacyverklaring',
            footerGuestInfo: 'Gastinformatie',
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

        // Show or hide legal language notice banner
        let noticeEl = document.getElementById('legal-lang-notice');
        if (!noticeEl) {
            const legalCard = document.querySelector('.legal-card');
            if (legalCard) {
                noticeEl = document.createElement('div');
                noticeEl.id = 'legal-lang-notice';
                noticeEl.className = 'legal-info-box';
                noticeEl.style.marginBottom = '24px';
                legalCard.insertBefore(noticeEl, legalCard.firstChild);
            }
        }
        if (noticeEl) {
            if (t.legalNotice) {
                noticeEl.innerHTML = t.legalNotice;
                noticeEl.style.display = 'block';
            } else {
                noticeEl.style.display = 'none';
            }
        }
    }

    window.setLanguage = applyLanguage;

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                if (lang) applyLanguage(lang);
            });
        });

        applyLanguage(currentLang);
    });
})();
