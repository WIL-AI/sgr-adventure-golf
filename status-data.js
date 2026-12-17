/**
 * Gut Wissmannshof - Resort Status Database & Data Layer
 * Manages daily live status for Opening Hours, Trolleys, Carts, and Course Status.
 */

function getBerlinDateISO(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    try {
        return new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Europe/Berlin',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(d);
    } catch (e) {
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }
}

function getSeasonalOpeningHours(dateObj, lang = 'de') {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const month = d.getMonth(); // 0 = Jan, 1 = Feb, 2 = Mar, 3 = Apr ... 9 = Oct, 10 = Nov, 11 = Dec
    const day = d.getDate();
    const isEn = (lang === 'en');
    const isNl = (lang === 'nl');
    const iso = getBerlinDateISO(d);

    // Zeitgesteuerte Winter- & Feiertagsregelung:
    // 15.12.2026 – 23.12.2026: reduzierte Zeiten (10–14 Uhr), Hinweis auf Schließzeit 24.12.–03.01.
    if (iso >= '2026-12-15' && iso <= '2026-12-23') {
        return {
            short: isEn ? '10:00 – 14:00' : (isNl ? '10:00 – 14:00 uur' : '10 – 14 Uhr'),
            daily: isEn
                ? '10:00 – 14:00 · Closed Dec 24 – Jan 3 (urgent: please contact our telephone assistant)'
                : (isNl
                    ? '10:00 – 14:00 uur · 24 dec. – 3 jan. gesloten (dringend: neem contact op met onze telefoonassistente)'
                    : '10:00 – 14:00 Uhr · 24.12.–03.01. nicht besetzt (dringend: kontaktieren Sie unsere Telefonassistentin)')
        };
    }
    // 24.12.2026 – einschl. 03.01.2027: Service Center nicht besetzt
    if (iso >= '2026-12-24' && iso <= '2027-01-03') {
        return {
            short: isEn ? 'Closed (Dec 24 – Jan 3)' : (isNl ? 'Gesloten (24 dec. – 3 jan.)' : '24.12.–03.01. nicht besetzt'),
            daily: isEn
                ? 'Closed Dec 24 – Jan 3 (urgent: please contact our telephone assistant)'
                : (isNl
                    ? '24 dec. – 3 jan. gesloten (dringend: neem contact op met onze telefoonassistente)'
                    : '24.12.–03.01. nicht besetzt (dringend: kontaktieren Sie unsere Telefonassistentin)')
        };
    }
    // 04.01.2027 – einschl. 15.01.2027: reduzierte Zeiten (10–14 Uhr), ab 16.01. wieder regulär
    if (iso >= '2027-01-04' && iso <= '2027-01-15') {
        return {
            short: isEn ? '10:00 – 14:00' : (isNl ? '10:00 – 14:00 uur' : '10 – 14 Uhr'),
            daily: isEn
                ? '10:00 – 14:00 until Jan 15 (urgent: please contact our telephone assistant)'
                : (isNl
                    ? '10:00 – 14:00 uur t/m 15 jan. (dringend: neem contact op met onze telefoonassistente)'
                    : '10:00 – 14:00 Uhr bis 15.01. (dringend: kontaktieren Sie unsere Telefonassistentin)')
        };
    }

    // 1. November bis Ende Februar (28./29. Februar): 9 – 15 Uhr
    if (month === 10 || month === 11 || month === 0 || month === 1) {
        return {
            short: isEn ? '09:00 – 15:00' : (isNl ? '09:00 – 15:00 uur' : '9 – 15 Uhr'),
            daily: isEn ? 'Daily 09:00–15:00' : (isNl ? 'dagelijks 09–15 uur' : 'täglich 09–15 Uhr')
        };
    }
    // März (1. März – 31. März): 9 – 17 Uhr
    if (month === 2) {
        return {
            short: isEn ? '09:00 – 17:00' : (isNl ? '09:00 – 17:00 uur' : '9 – 17 Uhr'),
            daily: isEn ? 'Daily 09:00–17:00' : (isNl ? 'dagelijks 09–17 uur' : 'täglich 09–17 Uhr')
        };
    }
    // Mitte Oktober bis Ende Oktober (16. Oktober – 31. Oktober): 9 – 17 Uhr
    if (month === 9 && day >= 16) {
        return {
            short: isEn ? '09:00 – 17:00' : (isNl ? '09:00 – 17:00 uur' : '9 – 17 Uhr'),
            daily: isEn ? 'Daily 09:00–17:00' : (isNl ? 'dagelijks 09–17 uur' : 'täglich 09–17 Uhr')
        };
    }
    // 1. April bis Mitte Oktober (15. Oktober): 8 – 18 Uhr
    return {
        short: isEn ? '08:00 – 18:00' : (isNl ? '08:00 – 18:00 uur' : '8 – 18 Uhr'),
        daily: isEn ? 'Daily 08:00–18:00' : (isNl ? 'dagelijks 08–18 uur' : 'täglich 08–18 Uhr')
    };
}

const DEFAULT_STATUS = {
    openingHours: {
        title: "Öffnungszeiten Shop & Sekretariat",
        text: getSeasonalOpeningHours(new Date(), 'de').daily
    },
    trolleys: {
        status: "erlaubt",
        label: "Erlaubt",
        note: ""
    },
    carts: {
        status: "erlaubt",
        label: "Erlaubt",
        note: ""
    },
    courseStatus: {
        status: "open",
        course: "18-Loch regulär geöffnet",
        greens: "Sommergrüns",
        note: ""
    },
    lastUpdated: "2026-10-01T12:00:00.000Z",
    updatedBy: "Admin Studio"
};

const STATUS_STORAGE_KEY = 'sgr_resort_status_v1';

const StatusRepository = {
    _cached: null,

    getStatus: function() {
        if (this._cached) return this._cached;
        try {
            const stored = localStorage.getItem(STATUS_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (parsed && typeof parsed === 'object' && (parsed.openingHours || parsed.courseStatus)) {
                    this._cached = parsed;
                    return parsed;
                }
            }
        } catch (e) {
            console.warn('Could not read status from localStorage:', e);
        }
        this._cached = DEFAULT_STATUS;
        return DEFAULT_STATUS;
    },

    saveStatus: function(statusObj) {
        if (!statusObj || typeof statusObj !== 'object') return false;
        statusObj.lastUpdated = new Date().toISOString();
        this._cached = statusObj;

        try {
            localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(statusObj));
        } catch (e) {
            console.error('Failed to save status to localStorage:', e);
        }

        // Apply immediately to current DOM
        this.applyToDOM(statusObj);

        // Notify other windows/tabs
        try {
            window.dispatchEvent(new CustomEvent('sgr_status_updated', { detail: statusObj }));
        } catch (e) {}

        // Async sync to server
        this.pushToServerSync(statusObj);

        return statusObj;
    },

    pushToServerSync: async function(statusObj) {
        const data = statusObj || this.getStatus();
        let ghToken = '';
        try {
            ghToken = localStorage.getItem('sgr_gh_token') || sessionStorage.getItem('sgr_gh_token') || '';
        } catch (e) {}

        // 0. Central SGR Cloud Sync
        try {
            fetch('https://infoboard.wissmannshof.golf/api/infoscreen/news', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: 'status', statusData: data, ghToken: ghToken || undefined })
            }).then(r => r.json()).then(res => {
                if (res && res.success) {
                    console.log('✅ Resort status synced with SGR Central Server');
                    window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { type: 'status' } }));
                }
            }).catch(() => {});
        } catch (e) {}

        // 1. PHP API fallback
        try {
            fetch('api/status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(r => r.json()).then(res => {
                if (res && res.success) {
                    console.log('✅ Resort status synced with server (data/status.json)');
                }
            }).catch(() => {});
        } catch (e) {}

        // 2. Direct GitHub Cloud Sync
        if (ghToken) {
            try {
                const repo = 'WIL-AI/sgr-adventure-golf';
                const path = 'data/status.json';
                const branch = 'master';
                const getUrl = `https://api.github.com/repos/${repo}/contents/${path}?ref=${branch}&_t=${Date.now()}`;
                const putUrl = `https://api.github.com/repos/${repo}/contents/${path}`;

                let sha = null;
                const getRes = await fetch(getUrl, {
                    headers: {
                        'Authorization': `Bearer ${ghToken.trim().replace(/[^\x20-\x7E]/g, '')}`,
                        'Accept': 'application/vnd.github.v3+json'
                    }
                });
                if (getRes.ok) {
                    const fileData = await getRes.json();
                    sha = fileData.sha;
                }

                const contentStr = JSON.stringify(data, null, 2);
                const encodedContent = btoa(unescape(encodeURIComponent(contentStr)));

                const putRes = await fetch(putUrl, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${ghToken.trim().replace(/[^\x20-\x7E]/g, '')}`,
                        'Accept': 'application/vnd.github.v3+json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: `content(status): update resort & course live status [via Admin Studio]`,
                        content: encodedContent,
                        sha: sha || undefined,
                        branch: branch
                    })
                });

                if (putRes.ok) {
                    console.log('🚀 Successfully committed and pushed resort status directly to GitHub master');
                    window.dispatchEvent(new CustomEvent('sgr_server_sync_success', { detail: { type: 'status' } }));
                }
            } catch (err) {
                console.warn('GitHub status sync error:', err);
            }
        }
    },

    syncFromServer: async function() {
        const endpoints = ['https://infoboard.wissmannshof.golf/api/infoscreen/news?format=status', 'api/status.php', 'data/status.json'];
        for (const url of endpoints) {
            try {
                const sep = url.indexOf('?') !== -1 ? '&' : '?';
                const resp = await fetch(url + sep + 't=' + Date.now(), { cache: 'no-store' });
                if (resp.ok) {
                    const data = await resp.json();
                    if (data && typeof data === 'object' && (data.openingHours || data.courseStatus)) {
                        const local = this.getStatus();
                        const localTime = (local && local.lastUpdated) ? new Date(local.lastUpdated).getTime() : 0;
                        const serverTime = (data && data.lastUpdated) ? new Date(data.lastUpdated).getTime() : 0;

                        // Only overwrite local cache if server data is strictly newer
                        if (serverTime > localTime) {
                            this._cached = data;
                            try {
                                localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(data));
                            } catch (e) {}
                            this.applyToDOM(data);
                            return data;
                        } else {
                            this.applyToDOM(local);
                            return local;
                        }
                    }
                }
            } catch (err) {}
        }
        const current = this.getStatus();
        this.applyToDOM(current);
        return current;
    },

    /**
     * Translates status codes into label and colored dot class
     */
    getDotClass: function(status) {
        if (status === 'erlaubt' || status === 'open' || status === 'geöffnet') return 'status-dot-green';
        if (status === 'eingeschraenkt' || status === 'partial' || status === 'eingeschränkt') return 'status-dot-orange';
        if (status === 'nicht_gestattet' || status === 'closed' || status === 'gesperrt' || status === 'verboten') return 'status-dot-red';
        return 'status-dot-green';
    },

    getTopDotClass: function(status) {
        if (status === 'open' || status === 'geöffnet' || status === 'erlaubt') return 'badge-live-dot';
        if (status === 'partial' || status === 'eingeschraenkt' || status === 'eingeschränkt') return 'badge-live-dot dot-orange';
        if (status === 'closed' || status === 'gesperrt' || status === 'nicht_gestattet') return 'badge-live-dot dot-red';
        return 'badge-live-dot';
    },

    getStatusLabel: function(code, lang = 'de') {
        const isEn = (lang === 'en');
        const isNl = (lang === 'nl');
        if (code === 'erlaubt' || code === 'open' || code === 'permitted') {
            return isEn ? 'permitted' : (isNl ? 'toegestaan' : 'erlaubt');
        }
        if (code === 'eingeschraenkt' || code === 'partial' || code === 'restricted') {
            return isEn ? 'restricted' : (isNl ? 'beperkt' : 'eingeschränkt');
        }
        if (code === 'nicht_gestattet' || code === 'closed' || code === 'gesperrt' || code === 'verboten' || code === 'not permitted') {
            return isEn ? 'not permitted' : (isNl ? 'niet toegestaan' : 'nicht gestattet');
        }
        return code;
    },

    /**
     * Updates all status indicators across the current page DOM
     */
    applyToDOM: function(status, lang) {
        const s = status || this.getStatus();
        if (!s) return;

        const currentLang = lang || (typeof document !== 'undefined' && document.documentElement.lang) || 'de';
        const isEn = (currentLang === 'en');
        const isNl = (currentLang === 'nl');

        // 1. Top Bar Course Status (Header on all pages)
        const topBarElements = document.querySelectorAll('[data-i18n="topBarCourseStatus"], .top-bar-course-status');
        topBarElements.forEach(el => {
            let courseText = (s.courseStatus && s.courseStatus.course) ? s.courseStatus.course : (isEn ? 'Course open' : (isNl ? 'Baan geopend' : 'Platz geöffnet'));
            let greensText = (s.courseStatus && s.courseStatus.greens) ? s.courseStatus.greens : (isEn ? 'Summer greens' : (isNl ? 'Zomergreens' : 'Sommergrüns'));
            
            if (isEn) {
                if (courseText === '18-Loch regulär geöffnet' || courseText === 'Platz geöffnet') courseText = '18-Hole Course Open';
                if (greensText === 'Sommergrüns') greensText = 'Summer Greens';
                if (greensText === 'Wintergrüns') greensText = 'Winter Greens';
            } else if (isNl) {
                if (courseText === '18-Loch regulär geöffnet' || courseText === 'Platz geöffnet') courseText = '18-holes baan geopend';
                else if (courseText.includes('gesperrt')) courseText = 'Baan gesloten';
                if (greensText === 'Sommergrüns') greensText = 'Zomergreens';
                if (greensText === 'Wintergrüns') greensText = 'Wintergreens';
            }

            const dotClass = this.getTopDotClass(s.courseStatus ? s.courseStatus.status : 'open');
            el.innerHTML = `<span class="${dotClass}"></span> <strong>${courseText}</strong> · ${greensText}`;
        });

        // 2. Hero Opening Hours & Status Widget Cards on Homepage
        const seasonal = getSeasonalOpeningHours(new Date(), currentLang);
        const heroOpeningTime = document.getElementById('hero-opening-time');
        const heroOpeningLabel = document.querySelector('[data-i18n="heroOpeningLabel"], .hero-opening-label');
        if (heroOpeningLabel) {
            heroOpeningLabel.textContent = isEn ? 'Current Opening Hours:' : (isNl ? 'Actuele openingstijden:' : 'Aktuelle Öffnungszeit:');
        }
        if (heroOpeningTime) {
            heroOpeningTime.textContent = seasonal.short;
        }

        // Öffnungszeiten Status Card
        const shopVal = document.querySelector('[data-i18n="shopVal"], #status-val-hours');
        if (shopVal) {
            const rawHours = (s.openingHours && s.openingHours.text) ? s.openingHours.text.trim() : '';
            const isGenericSummerDefault = !rawHours || rawHours === 'täglich 08:00 – 18:00 Uhr' || rawHours === 'täglich 08–18 Uhr' || rawHours === 'Daily 08:00–18:00' || rawHours === 'täglich 09–15 Uhr' || rawHours === 'täglich 09–17 Uhr';
            shopVal.textContent = isGenericSummerDefault ? seasonal.daily : rawHours;
        }

        // Trolleys
        const trolleyVal = document.querySelector('[data-i18n="trolleyVal"], #status-val-trolleys');
        if (trolleyVal && s.trolleys) {
            const dot = this.getDotClass(s.trolleys.status);
            const label = this.getStatusLabel(s.trolleys.status, currentLang);
            const note = s.trolleys.note ? ` <small style="font-size:0.8em;opacity:0.85">(${s.trolleys.note})</small>` : '';
            trolleyVal.innerHTML = `<span class="${dot}"></span> ${label}${note}`;
        }

        // Carts
        const cartVal = document.querySelector('[data-i18n="cartVal"], #status-val-carts');
        if (cartVal && s.carts) {
            const dot = this.getDotClass(s.carts.status);
            const label = this.getStatusLabel(s.carts.status, currentLang);
            const note = s.carts.note ? ` <small style="font-size:0.8em;opacity:0.85">(${s.carts.note})</small>` : '';
            cartVal.innerHTML = `<span class="${dot}"></span> ${label}${note}`;
        }

        // Platzstatus
        const courseStatusVal = document.querySelector('[data-i18n="courseStatusVal"], #status-val-course');
        if (courseStatusVal && s.courseStatus) {
            const dot = this.getDotClass(s.courseStatus.status);
            let text = s.courseStatus.course || (isEn ? 'open' : (isNl ? 'geopend' : 'geöffnet'));
            if (isEn) {
                if (text === '18-Loch regulär geöffnet' || text === 'geöffnet') text = '18-Hole Course Open';
                else if (text.includes('gesperrt')) text = 'Course Closed';
            } else if (isNl) {
                if (text === '18-Loch regulär geöffnet' || text === 'geöffnet') text = '18-holes baan geopend';
                else if (text.includes('gesperrt')) text = 'Baan gesloten';
            }
            courseStatusVal.innerHTML = `<span class="${dot}"></span> ${text}`;
        }
    }
};

// Export to window
window.StatusRepository = StatusRepository;
window.DEFAULT_STATUS = DEFAULT_STATUS;

// Auto-run when loaded in browser
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            StatusRepository.applyToDOM();
            StatusRepository.syncFromServer();
        });
    } else {
        StatusRepository.applyToDOM();
        StatusRepository.syncFromServer();
    }

    // Listen to live cross-tab status updates
    window.addEventListener('storage', (e) => {
        if (e.key === STATUS_STORAGE_KEY && e.newValue) {
            try {
                const updated = JSON.parse(e.newValue);
                StatusRepository._cached = updated;
                StatusRepository.applyToDOM(updated);
            } catch (err) {}
        }
    });

    window.addEventListener('sgr_status_updated', (e) => {
        if (e.detail) {
            StatusRepository._cached = e.detail;
            StatusRepository.applyToDOM(e.detail);
        }
    });
}
