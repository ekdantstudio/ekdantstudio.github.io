/* =================================
------------------------------------
	Ekdant Studio - Main JS
	Version: 1.7 (Fail-Safe & Instant)
 ------------------------------------ 
 ====================================*/

'use strict';

(function ($) {
    // Prevent double execution
    if (window.studioEngineLoaded) return;
    window.studioEngineLoaded = true;

    // 1. Core Config
    const CACHE_V = '1.7.0';
    const isLocal = window.location.protocol === 'file:';

    const getRelRoot = () => {
        const path = window.location.pathname;
        if (path.includes('/legacy-templates/')) return '../';
        return '';
    };
    const rel = getRelRoot();

    // 2. Fail-Safe: Always show the site after a short delay
    const revealSite = () => {
        const $preloder = $("#preloder");
        if ($preloder.length && $preloder.is(":visible")) {
            $(".loader").fadeOut();
            $preloder.stop(true, true).delay(100).fadeOut("slow");
            initScrollAnimations();
        }
    };
    const revealTimer = setTimeout(revealSite, 1500); // Shorter timeout for better UX

    /*------------------
		Visual Engines
	--------------------*/
    function initScrollAnimations() {
        if (!('IntersectionObserver' in window)) {
            $('.glass-card, .section-title, .hs-text').css('opacity', '1');
            return;
        }
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('reveal-active');
                    obs.unobserve(en.target);
                }
            });
        }, { threshold: 0.05 });
        document.querySelectorAll('.glass-card, .section-title, .hs-text').forEach(el => {
            el.classList.add('reveal-item');
            obs.observe(el);
        });
    }

    function initBackgrounds() {
        $('.set-bg').each(function () {
            let bg = $(this).data('setbg');
            if (bg) {
                if (!bg.startsWith('http') && !bg.startsWith('/')) bg = rel + bg;
                $(this).css('background-image', 'url(' + bg + ')');
            }
        });
    }

    function initHeroSlider() {
        const $s = $('.hero-slider');
        if ($s.length && $.fn.owlCarousel) {
            $s.owlCarousel({ loop: true, nav: false, dots: true, items: 1, autoplay: true, animateOut: 'fadeOut', animateIn: 'fadeIn' });
            $s.find('.owl-dot').each(function () {
                const i = $(this).index() + 1;
                $(this).html(i < 10 ? '0' + i : i).append('<span>.</span>');
            });
        }
    }

    /*------------------
		Component Loader
	--------------------*/
    async function loadComponents() {
        const headerCont = document.getElementById('header-placeholder');
        const footerCont = document.getElementById('footer-placeholder');

        if (isLocal) {
            console.warn("CORS: Local file detected. Dynamic components may be blocked by browser security.");
        }

        try {
            if (headerCont) {
                const res = await fetch(rel + 'components/header.html?v=' + CACHE_V).catch(() => null);
                if (res && res.ok) {
                    headerCont.innerHTML = await res.text();
                    const $h = $(headerCont);
                    $h.find('a, img').each(function() {
                        const attr = $(this).is('img') ? 'src' : 'href';
                        const v = $(this).attr(attr);
                        if (v && !v.startsWith('http') && !v.startsWith('#') && !v.startsWith('mailto')) $(this).attr(attr, rel + v);
                    });
                    const pg = window.location.pathname.split("/").pop() || 'index.html';
                    $h.find(`a[href*="${pg}"]`).addClass('active');
                }
            }
            if (footerCont) {
                const res = await fetch(rel + 'components/footer.html?v=' + CACHE_V).catch(() => null);
                if (res && res.ok) {
                    footerCont.innerHTML = await res.text();
                    $(footerCont).find('a').each(function() {
                        const h = $(this).attr('href');
                        if (h && !h.startsWith('http')) $(this).attr('href', rel + h);
                    });
                    $('#copyright-year').text(new Date().getFullYear());
                }
            }
        } catch (e) { console.error("Component load failed", e); }
    }

    /*------------------
		Data Loader
	--------------------*/
    async function loadData() {
        try {
            const [annRes, projRes] = await Promise.all([
                fetch(rel + 'announcements.txt?v=' + CACHE_V).catch(() => null),
                fetch(rel + 'projects.json?v=' + CACHE_V).catch(() => null)
            ]);

            // Announcements
            if (annRes && annRes.ok) {
                const text = await annRes.text();
                const announcements = [];
                let discord = 'https://discord.gg/K7feFtvbF', youtube = 'https://youtube.com/@theshowngaming';
                text.split('\n').forEach(line => {
                    const parts = line.trim().split('=');
                    if (parts.length < 2) return;
                    const k = parts[0].trim(), v = parts[1].trim();
                    if (k === 'DISCORD_URL') discord = v;
                    if (k === 'YOUTUBE_URL') youtube = v;
                    if (k === 'ANNOUNCEMENT') {
                        const p = v.split('|');
                        announcements.push({ type: p.length > 1 ? p[0].trim() : 'new', content: p.length > 1 ? p[1].trim() : v });
                    }
                });
                $('a.discord, a[href*="discord.gg"]').attr('href', discord);
                $('a.youtube, a[href*="youtube.com"]').attr('href', youtube);
                const $ticker = $('.news-ticker-contant');
                if ($ticker.length && announcements.length > 0) {
                    $ticker.empty();
                    announcements.forEach(a => $ticker.append(`<div class="nt-item"><span class="${a.type}">${a.type}</span> ${a.content}</div>`));
                    if ($.fn.marquee) $('.news-ticker').marquee({ duration: 10000, duplicated: true, gap: 50, direction: 'left' });
                }
            }

            // Projects
            if (projRes && projRes.ok) {
                const projects = await projRes.json();
                const cont = {
                    homeGames: $('#dynamic-home-games'), homeApps: $('#dynamic-home-apps'),
                    all: $('#dynamic-project-list'), games: $('#dynamic-games-list'), apps: $('#dynamic-apps-list')
                };

                projects.forEach(p => {
                    const card = `
                    <div class="col-lg-6 col-md-12 project-item ${p.type}">
                        <div class="recent-game-item glass-card p-3 position-relative h-100 d-flex flex-column justify-content-between">
                            <div>
                                <span class="cata-badge ${p.type}">${p.badge}</span>
                                <div class="rgi-thumb set-bg rounded-3" data-setbg="${rel + p.image}" style="height: 250px;"></div>
                                <div class="rgi-content mt-3">
                                    <h4 class="text-white">${p.title}</h4>
                                    <p class="text-white-50 mt-2">${p.description}</p>
                                </div>
                            </div>
                            <div class="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary border-opacity-25">
                                <a href="${p.playstore}" target="_blank">
                                    <img src="${rel}img/google-play-badge.png" alt="Play Store" style="height: 40px;" onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg'">
                                </a>
                                <a href="${rel + p.link}" class="aaa-btn-outline">Details</a>
                            </div>
                        </div>
                    </div>`;
                    if (cont.homeGames.length && p.featured && p.type === 'game') cont.homeGames.append(card);
                    if (cont.homeApps.length && p.featured && p.type === 'app') cont.homeApps.append(card);
                    if (cont.all.length) cont.all.append(card);
                    if (cont.games.length && p.type === 'game') cont.games.append(card);
                    if (cont.apps.length && p.type === 'app') cont.apps.append(card);
                });

                const cur = window.location.pathname.split("/").pop() || 'index.html';
                const proj = projects.find(p => p.link === cur || p.link === cur + '.html');
                if (proj && typeof renderProjectDetail === 'function') renderProjectDetail(proj);
                initBackgrounds(); // Apply to new cards
            }
        } catch (e) { console.error("Data load failed", e); }
    }

    // Function specifically for detail pages (if exists)
    window.renderProjectDetail = function(p) {
        document.title = p.title + " | Ekdant Studio";
        $('#proj-title').text(p.title);
        $('#proj-tagline').text(p.tagline);
        $('#proj-rating').html('<i class="fa fa-star"></i> ' + p.rating + ' Rating');
        $('#proj-downloads').html('<i class="fa fa-download"></i> ' + p.downloads + ' Downloads');
        $('#proj-hero-bg').attr('data-setbg', rel + p.image).css('background-image', 'url(' + (rel + p.image) + ')');
        $('#proj-play-link').attr('href', p.playstore);
        $('#spec-version').text(p.version);
        $('#spec-size').text(p.size);
        $('#spec-req').text(p.req);
        if ($('#proj-trailer').length) $('#proj-trailer').attr('src', 'https://www.youtube.com/embed/' + p.trailer);
        const $feat = $('#proj-features');
        if ($feat.length) {
            $feat.empty();
            p.features.forEach(f => $feat.append('<div class="col-md-6 mb-4"><div class="spec-box glass-card h-100"><h5 class="text-white mb-2"><i class="fa ' + f.icon + ' text-warning me-2"></i>' + f.title + '</h5><p class="text-white-50 mb-0 small">' + f.text + '</p></div></div>'));
        }
        const $shots = $('#proj-screenshots');
        if ($shots.length) {
            $shots.empty();
            p.screenshots.forEach((s, i) => $shots.append('<div class="col-sm-4"><div class="glass-card p-2 text-center"><img src="' + (rel + s) + '" alt="Screen ' + (i+1) + '" class="rounded-3 img-fluid"></div></div>'));
        }
    };

    /*------------------
		Initialization
	--------------------*/
    $(document).ready(function() {
        // Step 1: Immediate Static Init
        initBackgrounds();
        initHeroSlider();

        // Step 2: Load Components
        loadComponents().then(() => {
            // Once Header/Footer are ready (or failed), reveal the site
            clearTimeout(revealTimer);
            revealSite();
            // Step 3: Load Data in background
            loadData();
        });
    });

})(jQuery);
