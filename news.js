/**
 * Gut Wissmannshof - News Frontend Controller
 * Handles article rendering, category filtering, search, reader modal, and language toggle.
 */

(function () {
    'use strict';

    // State & URL Parameter Support
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    let currentLang = (urlLang === 'en' || urlLang === 'nl' || urlLang === 'de') ? urlLang : (localStorage.getItem('sgr_lang') || 'de');
    if (currentLang !== 'en' && currentLang !== 'nl' && currentLang !== 'de') currentLang = 'de';

    let currentCategory = 'all';
    let currentSearchTerm = '';
    let allNews = [];

    // UI Translations
    const I18N = {
        de: {
            heroBadge: 'Resort Neuigkeiten & Einblicke',
            heroTitle: 'Aktuelles aus dem<br><span class="hero-title-highlight">Gut Wissmannshof</span>',
            heroLead: 'Entdecken Sie die neuesten Nachrichten, Turnier-Highlights, Platz-Updates und exklusive Angebote unseres Golf Resorts.',
            allCategories: 'Alle',
            catTurniere: 'Turniere & Events',
            catPlatz: 'Platz & Natur',
            catResort: 'Neues aus dem Golfresort',
            catGolfschule: 'Golfschule',
            catProShop: 'Pro Shop',
            catHotelGastro: 'Hotel & Gastronomie',
            catAngebote: 'Angebote & Training',
            searchPlaceholder: 'Nachrichten durchsuchen…',
            readMore: 'Weiterlesen',
            featuredBadge: 'Top-Meldung',
            minRead: 'Min. Lesezeit',
            noNewsTitle: 'Keine Neuigkeiten gefunden',
            noNewsText: 'Zu Ihren Suchkriterien wurden leider keine passenden Beiträge gefunden.',
            resetFilter: 'Filter zurücksetzen',
            closeModal: 'Schließen',
            shareArticle: 'Artikel teilen',
            copiedNotification: 'Link in die Zwischenablage kopiert!',
            backToOverview: '← Zurück zur Übersicht',
            authorPrefix: 'Verfasser:'
        },
        en: {
            heroBadge: 'Resort News & Insights',
            heroTitle: 'Latest News from<br><span class="hero-title-highlight">Gut Wissmannshof</span>',
            heroLead: 'Discover the latest updates, tournament highlights, course updates, and exclusive offers from our golf resort.',
            allCategories: 'All',
            catTurniere: 'Tournaments & Events',
            catPlatz: 'Course & Nature',
            catResort: 'Golfresort News',
            catGolfschule: 'Golf Academy',
            catProShop: 'Pro Shop',
            catHotelGastro: 'Hotel & Gastronomy',
            catAngebote: 'Offers & Training',
            searchPlaceholder: 'Search news…',
            readMore: 'Read Article',
            featuredBadge: 'Featured Story',
            minRead: 'min read',
            noNewsTitle: 'No news found',
            noNewsText: 'We could not find any articles matching your search criteria.',
            resetFilter: 'Reset filters',
            closeModal: 'Close',
            shareArticle: 'Share Article',
            copiedNotification: 'Link copied to clipboard!',
            backToOverview: '← Back to Overview',
            authorPrefix: 'Author:'
        },
        nl: {
            heroBadge: 'Resortnieuws & Inzichten',
            heroTitle: 'Actueel nieuws van<br><span class="hero-title-highlight">Gut Wissmannshof</span>',
            heroLead: 'Ontdek het laatste nieuws, toernooihoogtepunten, baanupdates en exclusieve aanbiedingen van ons golfresort.',
            allCategories: 'Alles',
            catTurniere: 'Toernooien & Events',
            catPlatz: 'Baan & Natuur',
            catResort: 'Nieuws uit het golfresort',
            catGolfschule: 'Golfacademie',
            catProShop: 'Pro Shop',
            catHotelGastro: 'Hotel & Gastronomie',
            catAngebote: 'Aanbiedingen & Training',
            searchPlaceholder: 'Zoek nieuwsberichten…',
            readMore: 'Lees verder',
            featuredBadge: 'Uitgelicht',
            minRead: 'min. leestijd',
            noNewsTitle: 'Geen nieuwsberichten gevonden',
            noNewsText: 'Er zijn helaas geen berichten gevonden die aan uw zoekcriteria voldoen.',
            resetFilter: 'Filters resetten',
            closeModal: 'Sluiten',
            shareArticle: 'Artikel delen',
            copiedNotification: 'Link gekopieerd naar klembord!',
            backToOverview: '← Terug naar overzicht',
            authorPrefix: 'Auteur:'
        }
    };

    const CATEGORY_I18N_MAP = {
        turniere: 'catTurniere',
        platz: 'catPlatz',
        resort: 'catResort',
        golfschule: 'catGolfschule',
        proshop: 'catProShop',
        hotel_gastro: 'catHotelGastro',
        angebote: 'catAngebote'
    };

    /**
     * Format Date string (YYYY-MM-DD to localized short date)
     */
    function formatDate(dateStr, lang) {
        if (!dateStr) return '';
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            const locale = lang === 'en' ? 'en-US' : (lang === 'nl' ? 'nl-NL' : 'de-DE');
            return date.toLocaleDateString(locale, {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch (e) {
            return dateStr;
        }
    }

    /**
     * Helper to get localized string from string or object {de, en, nl}
     */
    function getLoc(obj, lang) {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return obj[lang] || obj['de'] || obj['en'] || '';
    }

    function getCategoryLabel(item, lang) {
        if (item && item.categoryLabel && typeof item.categoryLabel === 'object' && item.categoryLabel[lang]) {
            return item.categoryLabel[lang];
        }
        const t = I18N[lang] || I18N.de;
        const mapKey = item && CATEGORY_I18N_MAP[item.category];
        if (mapKey && t[mapKey]) return t[mapKey];
        return getLoc(item && item.categoryLabel, lang) || (item && item.category) || '';
    }

    /**
     * Formats raw text or HTML with proper paragraph tags and markdown heading support
     */
    function formatArticleContent(htmlOrText) {
        if (!htmlOrText) return '';
        let text = htmlOrText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();

        // Split on 2 or more newlines into logical paragraph blocks
        const blocks = text.split(/\n\s*\n+/);

        const formattedBlocks = blocks.map(block => {
            block = block.trim();
            if (!block) return '';

            // If it already starts with an HTML block-level tag, keep as is
            if (/^<(p|h[1-6]|figure|blockquote|ul|ol|hr|div|table|section|header|footer)[\s>]/i.test(block)) {
                return block;
            }

            // Markdown headings
            if (/^###\s+(.+)$/m.test(block)) {
                block = block.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
            }
            if (/^##\s+(.+)$/m.test(block)) {
                block = block.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
            }

            // If not wrapped in a block element, wrap in <p>
            if (!/^<(p|h[1-6]|figure|blockquote|ul|ol|hr|div)/i.test(block)) {
                const inner = block.replace(/\n/g, '<br>');
                return `<p>${inner}</p>`;
            }

            return block;
        });

        return formattedBlocks.filter(Boolean).join('\n\n');
    }

    /**
     * Automatically calculates estimated read time based on word count (~190 words/min)
     */
    function calculateReadTime(textOrHtml, lang) {
        const t = I18N[lang] || I18N.de;
        if (!textOrHtml) return `2 ${t.minRead}`;
        const cleanText = String(textOrHtml)
            .replace(/<[^>]*>/g, ' ')
            .replace(/\[(FOTO|BILD)[^\]]*\]/gi, ' ')
            .replace(/[#*_~`]/g, ' ')
            .trim();
        const words = cleanText.split(/\s+/).filter(w => w.length > 0).length;
        const minutes = Math.max(1, Math.ceil(words / 190));
        return `${minutes} ${t.minRead}`;
    }

    /**
     * Initialize News application
     */
    async function init() {
        if (typeof NewsRepository === 'undefined') {
            console.error('NewsRepository not found. Please make sure news-data.js is loaded before news.js.');
            return;
        }

        setupDOMReferences();
        setupEventListeners();
        applyLanguage(currentLang);

        allNews = NewsRepository.getAll();
        renderNewsGrid();
        handleUrlHash();

        // Cross-tab and live sync listeners
        window.addEventListener('storage', (e) => {
            if (e.key === 'sgr_resort_news_v5') {
                allNews = NewsRepository.getAll();
                renderNewsGrid();
            }
        });
        window.addEventListener('sgr_news_updated', () => {
            allNews = NewsRepository.getAll();
            renderNewsGrid();
        });

        // Seamless server-side sync in background
        try {
            const syncedNews = await NewsRepository.syncFromServer();
            if (syncedNews && Array.isArray(syncedNews) && syncedNews.length > 0) {
                allNews = syncedNews;
                renderNewsGrid();
                handleUrlHash();
            }
        } catch (e) {
            console.log('Using local news cache.');
        }
    }

    // DOM Elements
    let elements = {};

    function setupDOMReferences() {
        elements = {
            grid: document.getElementById('news-grid'),
            searchInput: document.getElementById('news-search-input'),
            filterPills: document.querySelectorAll('.filter-pill'),
            modal: document.getElementById('article-modal'),
            modalBackdrop: document.getElementById('article-modal-backdrop'),
            modalClose: document.getElementById('article-modal-close'),
            modalImage: document.getElementById('modal-image'),
            modalImageCaption: document.getElementById('modal-image-caption'),
            modalCategory: document.getElementById('modal-category'),
            modalDate: document.getElementById('modal-date'),
            modalReadTime: document.getElementById('modal-read-time'),
            modalTitle: document.getElementById('modal-title'),
            modalAuthor: document.getElementById('modal-author'),
            modalContent: document.getElementById('modal-content'),
            modalShareBtn: document.getElementById('modal-share-btn'),
            langBtns: document.querySelectorAll('.lang-btn')
        };
    }

    function setupEventListeners() {
        // Search Input
        if (elements.searchInput) {
            elements.searchInput.addEventListener('input', function (e) {
                currentSearchTerm = e.target.value.toLowerCase().trim();
                renderNewsGrid();
            });
        }

        // Filter Pills
        if (elements.filterPills) {
            elements.filterPills.forEach(pill => {
                pill.addEventListener('click', function () {
                    elements.filterPills.forEach(p => p.classList.remove('active'));
                    this.classList.add('active');
                    currentCategory = this.getAttribute('data-category') || 'all';
                    renderNewsGrid();
                });
            });
        }

        // Language Switcher Buttons
        if (elements.langBtns) {
            elements.langBtns.forEach(btn => {
                btn.addEventListener('click', function () {
                    const lang = this.getAttribute('data-lang');
                    if (lang && lang !== currentLang) {
                        setLanguage(lang);
                    }
                });
            });
        }

        // Modal Close
        if (elements.modalClose) {
            elements.modalClose.addEventListener('click', closeModal);
        }
        if (elements.modalBackdrop) {
            elements.modalBackdrop.addEventListener('click', closeModal);
        }

        // Modal Share
        if (elements.modalShareBtn) {
            elements.modalShareBtn.addEventListener('click', function () {
                const articleId = this.getAttribute('data-article-id');
                const shareUrl = `${window.location.origin}${window.location.pathname}#${articleId}`;
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(shareUrl).then(() => {
                        const originalText = elements.modalShareBtn.innerHTML;
                        const t = I18N[currentLang];
                        elements.modalShareBtn.innerHTML = `✓ ${t.copiedNotification}`;
                        setTimeout(() => {
                            elements.modalShareBtn.innerHTML = originalText;
                        }, 2500);
                    });
                }
            });
        }

        // Keyboard navigation (Escape closes modal)
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && elements.modal && elements.modal.classList.contains('active')) {
                closeModal();
            }
        });

        // Listen for browser back/forward with hash
        window.addEventListener('hashchange', handleUrlHash);
    }

    /**
     * Handle direct URL linking via hash (e.g. #news-001)
     */
    function handleUrlHash() {
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            const article = NewsRepository.getById(hash);
            if (article) {
                openArticleModal(article);
            }
        }
    }

    /**
     * Switch language & persist
     */
    function setLanguage(lang) {
        currentLang = lang;
        try {
            localStorage.setItem('sgr_lang', lang);
            const url = new URL(window.location.href);
            if (url.searchParams.has('lang')) {
                url.searchParams.set('lang', lang);
                window.history.replaceState({}, '', url.toString());
            }
        } catch (e) {}
        applyLanguage(lang);
        renderNewsGrid();
    }

    /**
     * Apply active language to UI static elements
     */
    function applyLanguage(lang) {
        const t = I18N[lang] || I18N.de;

        // Set document lang
        document.documentElement.lang = lang;

        // Update active class on language toggle buttons
        if (elements.langBtns) {
            elements.langBtns.forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
            });
        }

        // Static texts with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) {
                el.innerHTML = t[key];
            }
        });

        // Placeholders
        if (elements.searchInput) {
            elements.searchInput.placeholder = t.searchPlaceholder;
        }
    }

    /**
     * Check if article is currently published and within schedule
     */
    function isArticleActive(item) {
        if (!item) return false;
        if (item.status === 'draft' || item.status === 'expired' || item.status === 'archived') return false;

        const now = new Date();

        if (item.publishFrom) {
            let from;
            if (typeof item.publishFrom === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.publishFrom.trim())) {
                const p = item.publishFrom.trim().split('-');
                from = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10), 0, 0, 0, 0);
            } else {
                from = new Date(item.publishFrom);
            }
            if (!isNaN(from.getTime()) && from > now) return false;
        }

        if (item.publishUntil) {
            let until;
            if (typeof item.publishUntil === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.publishUntil.trim())) {
                const p = item.publishUntil.trim().split('-');
                until = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10), 23, 59, 59, 999);
            } else {
                until = new Date(item.publishUntil);
            }
            if (!isNaN(until.getTime()) && until < now) return false;
        }

        return true;
    }

    /**
     * Render the News Grid
     */
    function renderNewsGrid() {
        if (!elements.grid) return;

        const t = I18N[currentLang] || I18N.de;

        // Reload data in case it changed in admin or localStorage
        if (typeof NewsRepository !== 'undefined') {
            allNews = NewsRepository.getAll();
        }

        const filtered = allNews.filter(item => {
            if (!isArticleActive(item)) return false;

            const matchCategory = (currentCategory === 'all' || item.category === currentCategory);
            
            if (!matchCategory) return false;

            if (!currentSearchTerm) return true;

            const title = getLoc(item.title, currentLang).toLowerCase();
            const teaser = getLoc(item.teaser, currentLang).toLowerCase();
            const author = (item.author || '').toLowerCase();

            return title.includes(currentSearchTerm) || 
                   teaser.includes(currentSearchTerm) || 
                   author.includes(currentSearchTerm);
        });

        // Sort articles chronologically (newest date first)
        filtered.sort((a, b) => {
            const timeA = a.date ? new Date(a.date).getTime() : 0;
            const timeB = b.date ? new Date(b.date).getTime() : 0;
            return timeB - timeA;
        });

        if (filtered.length === 0) {
            elements.grid.innerHTML = `
                <div class="news-empty-state">
                    <div class="empty-icon">🔍</div>
                    <h3>${t.noNewsTitle}</h3>
                    <p>${t.noNewsText}</p>
                    <button class="btn-reset-filter" onclick="window.NewsController.resetFilter()">${t.resetFilter}</button>
                </div>
            `;
            return;
        }

        let html = '';

        filtered.forEach((item, index) => {
            const title = getLoc(item.title, currentLang);
            const teaser = getLoc(item.teaser, currentLang);
            const categoryBadge = getCategoryLabel(item, currentLang);
            const dateStr = formatDate(item.date, currentLang);
            const isFeatured = item.featured && index === 0 && currentCategory === 'all' && !currentSearchTerm;
            
            const contentText = getLoc(item.content, currentLang);
            const autoReadTime = calculateReadTime((contentText ? contentText + ' ' : '') + teaser, currentLang);
            const readTimeStr = item.readTime ? item.readTime : autoReadTime;

            html += `
                <article class="news-card ${isFeatured ? 'featured' : ''}" data-id="${item.id}" onclick="window.NewsController.openArticle('${item.id}')">
                    <div class="news-card-image-wrap">
                        <img src="${item.image || 'assets/hero_bg.jpg'}" alt="${title}" class="news-card-image" loading="lazy" style="object-position: ${item.cropPosX !== undefined ? item.cropPosX : 50}% ${item.cropPosY !== undefined ? item.cropPosY : 50}%; transform: scale(${item.cropZoom !== undefined ? item.cropZoom : 1}); transform-origin: center center;">
                        <span class="category-badge cat-${item.category}">${categoryBadge}</span>
                        ${isFeatured ? `<span class="featured-badge">${t.featuredBadge}</span>` : ''}
                    </div>
                    <div class="news-card-body">
                        <div class="news-card-meta">
                            <span class="news-date">${dateStr}</span>
                            <span class="news-read-time">${readTimeStr}</span>
                        </div>
                        <h3 class="news-card-title">${title}</h3>
                        <p class="news-card-teaser">${teaser}</p>
                        <div class="news-card-footer">
                            <span class="read-more-link">
                                ${t.readMore} <span class="arrow">→</span>
                            </span>
                            ${item.author ? `<span class="news-author-mini">${item.author}</span>` : ''}
                        </div>
                    </div>
                </article>
            `;
        });

        elements.grid.innerHTML = html;
    }

    /**
     * Open Full Article Reader Modal
     */
    function openArticleModal(article) {
        if (!elements.modal) return;

        fillModalContent(article);

        elements.modal.classList.add('active');
        document.body.classList.add('modal-open');

        // Update URL hash without reload
        history.replaceState(null, null, `#${article.id}`);
    }

    /**
     * Fill modal details from article object
     */
    function fillModalContent(article) {
        const title = getLoc(article.title, currentLang);
        const categoryBadge = getCategoryLabel(article, currentLang);
        const dateStr = formatDate(article.date, currentLang);
        const contentHtml = getLoc(article.content, currentLang);
        const t = I18N[currentLang] || I18N.de;

        if (elements.modalImage) {
            elements.modalImage.src = article.image || 'assets/hero_bg.jpg';
            const posX = article.cropPosX !== undefined ? article.cropPosX : 50;
            const posY = article.cropPosY !== undefined ? article.cropPosY : 50;
            const zoom = article.cropZoom !== undefined ? article.cropZoom : 1.0;
            elements.modalImage.style.objectPosition = `${posX}% ${posY}%`;
            elements.modalImage.style.transform = `scale(${zoom})`;
            elements.modalImage.style.transformOrigin = 'center center';
        }
        
        const imageCaption = getLoc(article.imageCaption, currentLang);
        if (elements.modalImageCaption) {
            if (imageCaption) {
                elements.modalImageCaption.innerHTML = `<span class="caption-label">Foto:</span> ${imageCaption}`;
                elements.modalImageCaption.style.display = 'flex';
            } else {
                elements.modalImageCaption.style.display = 'none';
            }
        }

        if (elements.modalCategory) {
            elements.modalCategory.textContent = categoryBadge;
            elements.modalCategory.className = `modal-category-badge cat-${article.category}`;
        }
        if (elements.modalDate) elements.modalDate.textContent = dateStr;
        const autoModalReadTime = calculateReadTime((contentHtml ? contentHtml + ' ' : '') + getLoc(article.teaser, currentLang), currentLang);
        if (elements.modalReadTime) elements.modalReadTime.textContent = article.readTime || autoModalReadTime;
        if (elements.modalTitle) elements.modalTitle.textContent = title;
        if (elements.modalAuthor) elements.modalAuthor.textContent = article.author ? `${t.authorPrefix || 'Verfasser:'} ${article.author}` : '';
        if (elements.modalContent) elements.modalContent.innerHTML = formatArticleContent(contentHtml);
        if (elements.modalShareBtn) elements.modalShareBtn.setAttribute('data-article-id', article.id);
    }

    /**
     * Close modal
     */
    function closeModal() {
        if (!elements.modal) return;
        elements.modal.classList.remove('active');
        document.body.classList.remove('modal-open');

        // Clear hash from URL cleanly
        if (window.location.hash) {
            history.replaceState(null, null, window.location.pathname + window.location.search);
        }
    }

    /**
     * Reset search & category filters
     */
    function resetFilter() {
        currentCategory = 'all';
        currentSearchTerm = '';
        if (elements.searchInput) elements.searchInput.value = '';
        if (elements.filterPills) {
            elements.filterPills.forEach(p => {
                if (p.getAttribute('data-category') === 'all') {
                    p.classList.add('active');
                } else {
                    p.classList.remove('active');
                }
            });
        }
        renderNewsGrid();
    }

    // Expose global methods
    window.NewsController = {
        init: init,
        setLanguage: setLanguage,
        openArticle: function (id) {
            const article = (typeof NewsRepository !== 'undefined' && NewsRepository.getById) ? NewsRepository.getById(id) : null;
            if (article) openArticleModal(article);
        },
        closeModal: closeModal,
        resetFilter: resetFilter
    };

    // Auto-init on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
