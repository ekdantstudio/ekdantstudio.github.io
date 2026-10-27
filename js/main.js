/* =================================
------------------------------------
	Ekdant Studio - Main JS
	Version: 1.9.0 (Theme & Indie Engine)
 ------------------------------------ 
 ====================================*/

'use strict';

(function ($) {
    // Prevent double execution
    if (window.studioEngineLoaded) return;
    window.studioEngineLoaded = true;

    // 1. Core Config
    const CACHE_V = '1.9.0';
    const rel = '';

    /*------------------
		Theme Engine
	--------------------*/
    function getStoredTheme() {
        return localStorage.getItem('studio_theme') || 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('studio_theme', theme);
        updateThemeToggleButton(theme);
    }

    function updateThemeToggleButton(theme) {
        const $btn = $('#theme-toggle-btn');
        if ($btn.length) {
            if (theme === 'light') {
                $btn.find('.theme-icon-dark').hide();
                $btn.find('.theme-icon-light').show();
                $btn.attr('title', 'Switch to Dark Mode');
            } else {
                $btn.find('.theme-icon-light').hide();
                $btn.find('.theme-icon-dark').show();
                $btn.attr('title', 'Switch to Light Mode');
            }
        }
    }

    function initThemeToggle() {
        const current = getStoredTheme();
        applyTheme(current);

        $(document).on('click', '#theme-toggle-btn', function (e) {
            e.preventDefault();
            const active = getStoredTheme();
            const next = active === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    // Apply theme immediately to html
    document.documentElement.setAttribute('data-theme', getStoredTheme());

    // 2. Fail-Safe: Always show the site after a short delay
    const revealSite = () => {
        const $preloder = $("#preloder");
        if ($preloder.length && $preloder.is(":visible")) {
            $(".loader").fadeOut();
            $preloder.stop(true, true).delay(100).fadeOut("slow");
            initScrollAnimations();
        }
    };
    const revealTimer = setTimeout(revealSite, 1200);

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
            updateThemeToggleButton(getStoredTheme());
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
                    const statusClass = p.statusColor ? `bg-${p.statusColor}` : 'bg-warning';
                    const steamBtn = p.steam ? `
                        <a href="${p.steam}" target="_blank" class="btn btn-outline-info btn-sm rounded-pill px-3 ms-1" title="Wishlist on Steam">
                            <i class="fa fa-steam me-1"></i>Steam
                        </a>` : '';

                    const card = `
                    <div class="col-lg-6 col-md-12 project-item ${p.type}">
                        <div class="recent-game-item glass-card p-3 position-relative h-100 d-flex flex-column justify-content-between">
                            <div>
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="cata-badge ${p.type}">${p.badge}</span>
                                    <span class="badge ${statusClass} text-dark font-title small">${p.status || 'Coming Soon'}</span>
                                </div>
                                <div class="rgi-thumb set-bg rounded-3 overflow-hidden" data-setbg="${rel + p.image}" style="height: 240px; background-size: cover; background-position: center;"></div>
                                <div class="rgi-content mt-3">
                                    <h4 class="text-white">${p.title}</h4>
                                    <p class="text-white-50 mt-2 small">${p.description}</p>
                                </div>
                            </div>
                            <div class="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary border-opacity-25">
                                <div class="d-flex align-items-center">
                                    <a href="${p.playstore}" target="_blank" class="me-1" title="Google Play Store">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" style="height: 36px;">
                                    </a>
                                    ${steamBtn}
                                </div>
                                <a href="${rel + p.link}" class="aaa-btn-outline py-2 px-3">Overview</a>
                            </div>
                        </div>
                    </div>`;

                    if (cont.homeGames.length && p.featured && p.type === 'game') cont.homeGames.append(card);
                    if (cont.homeApps.length && p.featured && p.type === 'app') cont.homeApps.append(card);
                    if (cont.all.length) cont.all.append(card);
                    if (cont.games.length && p.type === 'game') cont.games.append(card);
                    if (cont.apps.length && p.type === 'app') cont.apps.append(card);
                });

                // Match query parameter ?id=<game-id> or match filename
                const urlParams = new URLSearchParams(window.location.search);
                const reqId = urlParams.get('id');
                const cur = window.location.pathname.split("/").pop() || 'index.html';

                let proj = null;
                if (reqId) {
                    proj = projects.find(p => p.id === reqId);
                } else {
                    proj = projects.find(p => p.link === cur || p.link === cur + '.html');
                }

                if (proj && typeof window.renderProjectDetail === 'function') {
                    window.renderProjectDetail(proj);
                }

                initBackgrounds(); // Apply background images to dynamically created cards
            }
        } catch (e) { console.error("Data load failed", e); }
    }

    // Dynamic detail page renderer
    window.renderProjectDetail = function(p) {
        document.title = p.title + " | Ekdant Studio";
        $('#proj-title').text(p.title);
        $('#proj-tagline').text(p.tagline);
        $('#proj-badge').text(p.badge || p.type.toUpperCase());

        if (p.status) {
            $('#proj-status').text(p.status.toUpperCase());
            if (p.statusColor) {
                $('#proj-status').removeClass('bg-info bg-warning bg-success').addClass('bg-' + p.statusColor);
            }
        }

        if (p.image) {
            $('#proj-hero-bg').attr('data-setbg', rel + p.image).css('background-image', 'url(' + (rel + p.image) + ')');
        }

        if (p.playstore) {
            $('#proj-play-link').attr('href', p.playstore);
        }

        if (p.steam) {
            $('#proj-steam-link').attr('href', p.steam).show();
        } else {
            $('#proj-steam-link').hide();
        }

        $('#spec-genre').text(p.genre || 'Action / Mobile');
        $('#spec-version').text(p.version || 'In Development');
        $('#spec-target').text(p.releaseTarget || 'Google Play & Steam');
        $('#spec-req').text(p.req || 'Android 9.0+ / Windows 10');

        if ($('#proj-trailer').length && p.trailer) {
            $('#proj-trailer').attr('src', 'https://www.youtube.com/embed/' + p.trailer);
        }

        const $feat = $('#proj-features');
        if ($feat.length && p.features) {
            $feat.empty();
            p.features.forEach(f => {
                $feat.append(`
                    <div class="col-md-6 mb-3">
                        <div class="spec-box glass-card h-100 p-3">
                            <h5 class="text-white mb-2"><i class="fa ${f.icon} text-warning me-2"></i>${f.title}</h5>
                            <p class="text-white-50 mb-0 small">${f.text}</p>
                        </div>
                    </div>`);
            });
        }

        const $shots = $('#proj-screenshots');
        if ($shots.length && p.screenshots) {
            $shots.empty();
            p.screenshots.forEach((s, i) => {
                $shots.append(`
                    <div class="col-sm-4">
                        <div class="glass-card p-2 text-center h-100">
                            <img src="${rel + s}" alt="Screenshot ${i+1}" class="rounded-3 img-fluid">
                        </div>
                    </div>`);
            });
        }
    };

    /*------------------
		Initialization
	--------------------*/
    $(document).ready(function() {
        initThemeToggle();
        initBackgrounds();
        initHeroSlider();

        loadComponents().then(() => {
            clearTimeout(revealTimer);
            revealSite();
            loadData();
        });
    });

})(jQuery);
