/**
 * Gut Wissmannshof - Karriere & Jobs Application Controller
 */

(function () {
    'use strict';

    const state = {
        lang: (function() {
	const urlParams = new URLSearchParams(window.location.search);
	const urlLang = urlParams.get('lang');
	let l = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
	return (l === 'en' || l === 'nl' || l === 'de') ? l : 'de';
})()
    };

    // DOM Elements
    const elements = {
        jobsContainer: document.getElementById('jobs-container'),
        applicantJobSelect: document.getElementById('applicant-job'),
        careerForm: document.getElementById('career-apply-form'),
        formSuccessAlert: document.getElementById('form-success-alert'),
        fileInput: document.getElementById('applicant-file'),
        fileChosenName: document.getElementById('file-chosen-name'),
        fileDropzone: document.getElementById('file-dropzone-box'),
        langButtons: document.querySelectorAll('.lang-btn'),
        heroLeadText: document.getElementById('hero-lead-text'),
        applyNoteText: document.getElementById('apply-note-text'),
        heroHeading: document.getElementById('hero-heading')
    };

    // Initialize
    function init() {
        renderJobs();
        setupEventListeners();
        applyLanguage(state.lang);
    }

    // Render the 3 exact job postings
    function renderJobs() {
        if (!elements.jobsContainer || !CAREER_DATA.jobs) return;
        const l = state.lang;
        const dict = CAREER_DATA.i18n[l] || CAREER_DATA.i18n.de;

        elements.jobsContainer.innerHTML = CAREER_DATA.jobs.map(job => {
            const title = job['title_' + l] || job.title_de;
            const subtitle = job['subtitle_' + l] || job.subtitle_de;
            const empType = job['employment_type_' + l] || job.employment_type_de;
            const p1 = job['text_p1_' + l] || job.text_p1_de;
            const p2 = job['text_p2_' + l] || job.text_p2_de;
            const mitbringen = job['mitbringen_' + l] || job.mitbringen_de;
            const erwartet = job['erwartet_' + l] || job.erwartet_de;
            const conclusion = job['conclusion_' + l] || job.conclusion_de;

            return `
                <article class="job-detail-card" id="${job.id}">
                    <div class="job-detail-grid">
                        <div class="job-image-column">
                            <img src="${job.image}" alt="${title}" class="job-featured-image" loading="lazy">
                        </div>

                        <div class="job-content-column">
                            <div class="job-header-meta">
                                <h2 class="job-heading-title">${title}</h2>
                                <div class="job-badges-line">
                                    <span class="job-badge-sub">${subtitle}</span>
                                    ${empType ? `<span class="job-badge-type">${empType}</span>` : ''}
                                </div>
                            </div>

                            <div class="job-text-body">
                                <p class="job-prose">${p1}</p>
                                <p class="job-prose">${p2}</p>

                                <div class="job-criteria-block">
                                    <h4 class="criteria-title">${dict.mitbringenHeading}</h4>
                                    <p class="criteria-text">${mitbringen}</p>
                                </div>

                                <div class="job-criteria-block">
                                    <h4 class="criteria-title">${dict.erwartetHeading}</h4>
                                    <p class="criteria-text">${erwartet}</p>
                                </div>

                                <p class="job-conclusion">${conclusion}</p>
                            </div>

                            <div class="job-action-wrap">
                                <button class="btn-job-apply" onclick="window.CareerApp.applyForJob('${job.id}')">
                                    ${dict.directApplyBtn} →
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Scroll to Apply section and prefill job
    function applyForJob(jobId) {
        if (elements.applicantJobSelect) {
            elements.applicantJobSelect.value = jobId;
        }
        const applySection = document.getElementById('bewerben');
        if (applySection) {
            applySection.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                const nameInput = document.getElementById('applicant-name');
                if (nameInput) nameInput.focus();
            }, 500);
        }
    }

    // Switch Language
    function applyLanguage(lang) {
	state.lang = lang;
	try {
		localStorage.setItem('sgr_lang', lang);
		const url = new URL(window.location.href);
		if (url.searchParams.has('lang')) {
			url.searchParams.set('lang', lang);
			window.history.replaceState({}, '', url.toString());
		}
	} catch (e) {}

        const dict = CAREER_DATA.i18n[lang];
        if (!dict) return;

        document.documentElement.lang = lang;

        // Update active class on language buttons
        elements.langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // Translate text elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (dict[key]) {
                el.placeholder = dict[key];
            }
        });

        // Update intro & contact notes
        if (elements.heroHeading && CAREER_DATA.intro) {
            elements.heroHeading.innerHTML = CAREER_DATA.intro['title_' + lang] || CAREER_DATA.intro.title_de;
        }
        if (elements.heroLeadText && CAREER_DATA.intro) {
            elements.heroLeadText.innerHTML = CAREER_DATA.intro['lead_' + lang] || CAREER_DATA.intro.lead_de;
        }
        if (elements.applyNoteText && CAREER_DATA.contact) {
            elements.applyNoteText.textContent = CAREER_DATA.contact['note_' + lang] || CAREER_DATA.contact.note_de;
        }

        // Re-render the jobs list
        renderJobs();
    }

    // Setup Event Listeners
    function setupEventListeners() {
        // Language toggle
        elements.langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                applyLanguage(btn.dataset.lang);
            });
        });

        // File dropzone
        if (elements.fileInput) {
            elements.fileInput.addEventListener('change', e => {
                if (e.target.files && e.target.files.length > 0) {
                    elements.fileChosenName.textContent = `Ausgewählt: ${e.target.files[0].name} (${(e.target.files[0].size / 1024 / 1024).toFixed(2)} MB)`;
                } else {
                    elements.fileChosenName.textContent = '';
                }
            });
        }

        // Form Submit
        if (elements.careerForm) {
            elements.careerForm.addEventListener('submit', e => {
                e.preventDefault();

                const name = document.getElementById('applicant-name').value.trim();
                const email = document.getElementById('applicant-email').value.trim();
                const phone = document.getElementById('applicant-phone').value.trim();
                const job = document.getElementById('applicant-job').value;
                const message = document.getElementById('applicant-message') ? document.getElementById('applicant-message').value.trim() : '';
                const privacy = document.getElementById('applicant-privacy').checked;

                if (!name || !email || !phone || !job || !privacy) {
                    const msg = state.lang === 'en'
                        ? 'Please fill in all mandatory fields (*) and accept the privacy terms.'
                        : (state.lang === 'nl'
                            ? 'Vul alstublieft alle verplichte velden (*) in en ga akkoord met het privacybeleid.'
                            : 'Bitte füllen Sie alle erforderlichen Pflichtfelder (*) aus und bestätigen Sie die Datenschutzerklärung.');
                    alert(msg);
                    return;
                }

                const subject = encodeURIComponent(`[via Webseite] Bewerbung für ${job} - ${name}`);
                const bodyText = 
`Hallo Herr Landefeld, Hallo Team Wissmannshof,

ich bewerbe mich hiermit auf folgende Position auf Gut Wissmannshof (via Webseite):

- Angestrebte Position: ${job}
- Name: ${name}
- E-Mail: ${email}
- Telefon: ${phone}

${message ? `Anschreiben / Nachricht:\n${message}\n\n` : ''}====================================================
Hinweis: Diese Bewerbung wurde über das Online-Formular auf wissmannshof.golf (via Webseite) abgesendet.
Mit freundlichen Grüßen,
${name}`;

                window.location.href = `mailto:hubert@landefeld.de,info@wissmannshof.de?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

                // Show successful submission banner
                elements.formSuccessAlert.style.display = 'block';
                elements.careerForm.reset();
                if (elements.fileChosenName) elements.fileChosenName.textContent = '';

                setTimeout(() => {
                    elements.formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
            });
        }
    }

    // Public API
    window.CareerApp = {
        applyForJob
    };

    // Auto init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
