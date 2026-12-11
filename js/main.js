/* ==========================================================================
   Ekdant Studio — Main Engine (v3.0)
   Handles dynamic root-path resolution, theme toggle, components, catalog,
   YouTube facades, and static-site forms.
   ========================================================================== */

'use strict';

(function ($) {
	if (window.studioEngineLoaded) return;
	window.studioEngineLoaded = true;

	const CACHE_V = '3.0.0';

	/*------------------
		Root Path Resolution
	--------------------*/
	function resolveRootPrefix() {
		const scriptEl = document.currentScript || document.querySelector('script[src*="js/main.js"]');
		if (scriptEl) {
			const src = scriptEl.getAttribute('src') || '';
			const idx = src.indexOf('js/main.js');
			if (idx !== -1) {
				return src.slice(0, idx);
			}
		}
		return '';
	}

	const rel = resolveRootPrefix();

	function resolveUrl(url) {
		if (!url) return url;
		if (/^(https?:|mailto:|tel:|javascript:|#|\/\/)/i.test(url)) return url;
		return rel + url.replace(/^\.\//, '');
	}

	/*------------------
		Theme Engine
	--------------------*/
	function getStoredTheme() {
		try {
			return localStorage.getItem('studio_theme') || 'dark';
		} catch (e) {
			return 'dark';
		}
	}

	function updateThemeToggleButton(theme) {
		const $btn = $('#theme-toggle-btn');
		if (!$btn.length) return;
		if (theme === 'light') {
			$btn.find('.theme-icon-dark').hide();
			$btn.find('.theme-icon-light').show();
			$btn.attr('title', 'Switch to Dark Mode');
			$btn.attr('aria-label', 'Switch to Dark Mode');
		} else {
			$btn.find('.theme-icon-light').hide();
			$btn.find('.theme-icon-dark').show();
			$btn.attr('title', 'Switch to Light Mode');
			$btn.attr('aria-label', 'Switch to Light Mode');
		}
	}

	function applyTheme(theme) {
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('studio_theme', theme);
		} catch (e) { /* ignore storage errors */ }
		updateThemeToggleButton(theme);
	}

	function initThemeToggle() {
		applyTheme(getStoredTheme());
		$(document).on('click', '#theme-toggle-btn', function (e) {
			e.preventDefault();
			const next = getStoredTheme() === 'dark' ? 'light' : 'dark';
			applyTheme(next);
		});
	}

	/*------------------
		Visual & Media Engines
	--------------------*/
	function revealSite() {
		const preloader = document.getElementById('preloder');
		if (preloader) {
			preloader.classList.add('is-hidden');
		}
		initScrollAnimations();
	}

	function initScrollAnimations() {
		const targets = document.querySelectorAll('.glass-card, .studio-card, .section-title');
		if (!targets.length) return;
		if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			targets.forEach(el => el.classList.add('reveal-active'));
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
		targets.forEach(el => {
			el.classList.add('reveal-item');
			obs.observe(el);
		});
	}

	function initBackgrounds() {
		$('.set-bg').each(function () {
			const bg = $(this).data('setbg');
			if (bg) {
				$(this).css('background-image', 'url("' + resolveUrl(bg) + '")');
			}
		});
	}

	function initHeroSlider() {
		const $s = $('.hero-slider');
		if ($s.length && $.fn.owlCarousel) {
			$s.owlCarousel({
				loop: true,
				nav: false,
				dots: true,
				items: 1,
				autoplay: true,
				autoplayTimeout: 6500,
				autoplayHoverPause: true,
				animateOut: 'fadeOut',
				animateIn: 'fadeIn'
			});
		}
	}

	function initYouTubeFacades() {
		$(document).on('click', '.yt-facade', function () {
			const $btn = $(this);
			const id = $btn.data('yt-id');
			const title = $btn.data('yt-title') || 'Video player';
			if (!id) return;
			const iframe = $('<iframe>', {
				src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0',
				title: title,
				allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
				allowfullscreen: true,
				class: 'w-100 h-100 border-0 rounded-3'
			});
			$btn.replaceWith(iframe);
		});
	}

	function initStudioForms() {
		$(document).on('submit', 'form[data-studio-form]', function (e) {
			e.preventDefault();
			const form = this;
			const type = form.getAttribute('data-studio-form');
			const data = new FormData(form);
			const name = (data.get('name') || '').toString().trim();
			const email = (data.get('email') || '').toString().trim();
			const subjectRaw = (data.get('subject') || '').toString().trim();
			const message = (data.get('message') || '').toString().trim();
			const channel = (data.get('channel') || '').toString().trim();
			const titleSel = (data.get('title') || '').toString().trim();

			const subject = type === 'press'
				? `[Press Key Request] ${titleSel || 'Ekdant Studio'} - ${name}`
				: `[Studio Contact] ${subjectRaw || 'General Inquiry'} - ${name}`;

			const bodyLines = [
				`Name: ${name}`,
				`Email: ${email}`,
				channel ? `Channel/Website: ${channel}` : null,
				titleSel ? `Requested Title: ${titleSel}` : null,
				'',
				message
			].filter(Boolean).join('\n');

			const mailtoUrl = `mailto:support@ekdantstudio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;

			let statusEl = form.querySelector('.form-status-msg');
			if (!statusEl) {
				statusEl = document.createElement('div');
				statusEl.className = 'form-status-msg alert alert-success mt-3 mb-0 small';
				statusEl.setAttribute('role', 'status');
				form.appendChild(statusEl);
			}
			statusEl.innerHTML = `Ready to send! Your email client should open a pre-filled draft to <strong>support@ekdantstudio.com</strong>. If it did not open, <a href="${mailtoUrl}" class="alert-link">click here to send via email</a> or reach us on <a href="https://discord.gg/K7feFtvbF" target="_blank" rel="noopener noreferrer" class="alert-link">Discord</a>.`;
			window.location.href = mailtoUrl;
		});
	}

	/*------------------
		Component Loader
	--------------------*/
	async function loadComponents() {
		const headerCont = document.getElementById('header-placeholder');
		const footerCont = document.getElementById('footer-placeholder');

		try {
			const [headRes, footRes] = await Promise.all([
				headerCont ? fetch(rel + 'components/header.html?v=' + CACHE_V).catch(() => null) : null,
				footerCont ? fetch(rel + 'components/footer.html?v=' + CACHE_V).catch(() => null) : null
			]);

			if (headerCont && headRes && headRes.ok) {
				headerCont.innerHTML = await headRes.text();
				const $h = $(headerCont);
				$h.find('a, img').each(function () {
					const attr = $(this).is('img') ? 'src' : 'href';
					const v = $(this).attr(attr);
					if (v) $(this).attr(attr, resolveUrl(v));
				});
				const path = window.location.pathname;
				const pg = path.endsWith('/') ? 'index.html' : (path.split('/').pop() || 'index.html');
				if (path.includes('/apps/')) {
					$h.find('a[href$="apps.html"]').addClass('active');
				} else {
					$h.find(`a.nav-link[href$="${pg}"]`).addClass('active');
				}
			}

			if (footerCont && footRes && footRes.ok) {
				footerCont.innerHTML = await footRes.text();
				$(footerCont).find('a').each(function () {
					const h = $(this).attr('href');
					if (h) $(this).attr('href', resolveUrl(h));
				});
				$('#copyright-year').text(new Date().getFullYear());
			}

			updateThemeToggleButton(getStoredTheme());
		} catch (e) {
			console.error('Component load failed', e);
		}
	}

	/*------------------
		Project Card Builder
	--------------------*/
	function isGenericSteamUrl(url) {
		if (!url) return true;
		const clean = url.replace(/\/+$/, '').toLowerCase();
		return clean === 'https://store.steampowered.com' || clean === 'http://store.steampowered.com';
	}

	function buildSteamButton(steamUrl) {
		if (!steamUrl) return '';
		if (isGenericSteamUrl(steamUrl)) {
			return `<span class="store-pill-btn is-wishlist" title="Steam page coming soon">
				<i class="fa fa-steam text-info" aria-hidden="true"></i>
				<span>Steam: Coming Soon</span>
			</span>`;
		}
		return `<a href="${steamUrl}" target="_blank" rel="noopener noreferrer" class="store-pill-btn is-wishlist" title="Wishlist on Steam">
			<i class="fa fa-steam text-info" aria-hidden="true"></i>
			<span>Wishlist</span>
		</a>`;
	}

	function buildProjectCard(p) {
		const statusClass = p.statusColor ? `bg-${p.statusColor}` : 'bg-warning';
		const badgeLabel = p.badge || p.type;
		const steamBtn = buildSteamButton(p.steam);
		return `
		<div class="col-lg-6 col-md-6 project-item ${p.type}">
			<article class="recent-game-item glass-card p-3 h-100 d-flex flex-column justify-content-between">
				<div>
					<div class="project-thumb-wrap mb-3">
						<img src="${resolveUrl(p.image)}" alt="${p.title} preview" loading="lazy">
						<span class="cata-badge ${p.type}">${badgeLabel}</span>
						<span class="badge ${statusClass} text-dark project-status-pill">${p.status || 'Coming Soon'}</span>
					</div>
					<div class="px-1">
						<h4 class="mb-2">${p.title}</h4>
						<p class="small mb-0">${p.description}</p>
					</div>
				</div>
				<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3 border-top border-secondary border-opacity-25 px-1">
					<div class="d-flex flex-wrap align-items-center gap-2">
						<a href="${p.playstore}" target="_blank" rel="noopener noreferrer" class="store-pill-btn" title="View on Google Play Store">
							<i class="fa fa-android text-success fs-6" aria-hidden="true"></i>
							<span>Google Play</span>
						</a>
						${steamBtn}
					</div>
					<a href="${resolveUrl(p.link)}" class="aaa-btn-outline py-2 px-3">Overview</a>
				</div>
			</article>
		</div>`;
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

			if (annRes && annRes.ok) {
				const text = await annRes.text();
				const announcements = [];
				let discord = 'https://discord.gg/K7feFtvbF';
				let youtube = 'https://youtube.com/@theshowngaming';

				text.split('\n').forEach(line => {
					const trimmed = line.trim();
					if (!trimmed || trimmed.startsWith('#')) return;
					const eqIdx = trimmed.indexOf('=');
					if (eqIdx === -1) return;
					const k = trimmed.slice(0, eqIdx).trim();
					const v = trimmed.slice(eqIdx + 1).trim();
					if (k === 'DISCORD_URL') discord = v;
					if (k === 'YOUTUBE_URL') youtube = v;
					if (k === 'ANNOUNCEMENT') {
						const p = v.split('|');
						announcements.push({
							type: p.length > 1 ? p[0].trim() : 'new',
							content: p.length > 1 ? p.slice(1).join('|').trim() : v
						});
					}
				});

				$('a.discord, a[href*="discord.gg"]').attr('href', discord);
				$('a.youtube, a[href*="youtube.com"]').attr('href', youtube);

				const $ticker = $('.news-ticker-contant');
				if ($ticker.length && announcements.length > 0) {
					const itemsHtml = announcements
						.map(a => `<div class="nt-item"><span class="${a.type}">${a.type}</span> ${a.content}</div>`)
						.join('');
					$ticker.html(itemsHtml + itemsHtml);
				}
			}

			if (projRes && projRes.ok) {
				const projects = await projRes.json();
				const cont = {
					homeGames: $('#dynamic-home-games'),
					homeApps: $('#dynamic-home-apps'),
					all: $('#dynamic-project-list'),
					games: $('#dynamic-games-list'),
					apps: $('#dynamic-apps-list')
				};

				projects.forEach(p => {
					const card = buildProjectCard(p);
					if (cont.homeGames.length && p.featured && p.type === 'game') cont.homeGames.append(card);
					if (cont.homeApps.length && p.featured && p.type === 'app') cont.homeApps.append(card);
					if (cont.all.length) cont.all.append(card);
					if (cont.games.length && p.type === 'game') cont.games.append(card);
					if (cont.apps.length && p.type === 'app') cont.apps.append(card);
				});

				if (typeof window.applyProjectHashFilter === 'function') {
					window.applyProjectHashFilter();
				}

				const urlParams = new URLSearchParams(window.location.search);
				const reqId = urlParams.get('id');
				const cur = window.location.pathname.split('/').pop() || 'index.html';

				let proj = null;
				if (reqId) {
					proj = projects.find(p => p.id === reqId);
				} else {
					proj = projects.find(p => p.id + '.html' === cur || p.link === cur);
				}

				if (proj && typeof window.renderProjectDetail === 'function') {
					window.renderProjectDetail(proj);
				} else if (!proj && $('#proj-title').length && typeof window.renderProjectNotFound === 'function') {
					window.renderProjectNotFound(reqId);
				}
			}
		} catch (e) {
			console.error('Data load failed', e);
		}
	}

	window.renderProjectDetail = function (p) {
		document.title = p.title + ' | Ekdant Studio';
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
			$('#proj-hero-bg').css('background-image', 'url("' + resolveUrl(p.image) + '")');
		}

		if (p.playstore) {
			$('#proj-play-link').attr('href', p.playstore);
		}

		const $steam = $('#proj-steam-link');
		if ($steam.length) {
			if (!p.steam) {
				$steam.hide();
			} else if (isGenericSteamUrl(p.steam)) {
				$steam.attr('href', p.steam).show();
				$('#proj-steam-text').text('Coming Soon on Steam');
			} else {
				$steam.attr('href', p.steam).show();
				$('#proj-steam-text').text('Wishlist on Steam');
			}
		}

		$('#spec-genre').text(p.genre || 'Action / Mobile');
		$('#spec-version').text(p.version || 'In Development');
		$('#spec-target').text(p.releaseTarget || 'Google Play & Steam');
		$('#spec-req').text(p.req || 'Android 9.0+ / Windows 10');

		const $trailerFacade = $('#proj-trailer-facade');
		if ($trailerFacade.length && p.trailer) {
			$trailerFacade.attr('data-yt-id', p.trailer);
			$trailerFacade.attr('data-yt-title', p.title + ' Trailer');
			$trailerFacade.find('img').attr('src', 'https://i.ytimg.com/vi/' + encodeURIComponent(p.trailer) + '/hqdefault.jpg');
		} else if ($('#proj-trailer').length && p.trailer) {
			$('#proj-trailer').attr('src', 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.trailer));
		}

		const $feat = $('#proj-features');
		if ($feat.length && p.features) {
			$feat.empty();
			p.features.forEach(f => {
				$feat.append(`
					<div class="col-md-6">
						<div class="spec-box">
							<h5 class="mb-2"><i class="fa ${f.icon} text-warning me-2" aria-hidden="true"></i>${f.title}</h5>
							<p class="mb-0 small">${f.text}</p>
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
							<img src="${resolveUrl(s)}" alt="${p.title} screenshot ${i + 1}" loading="lazy" class="rounded-3 img-fluid">
						</div>
					</div>`);
			});
		}
	};

	window.renderProjectNotFound = function (reqId) {
		document.title = 'Project Not Found | Ekdant Studio';
		$('#proj-badge').text('CATALOG');
		$('#proj-status').removeClass('bg-info bg-warning bg-success').addClass('bg-secondary text-white').text('NOT FOUND');
		$('#proj-title').text('Project Not Found');
		$('#proj-tagline').text(
			reqId
				? `We could not find a game or app matching "${reqId}". Browse our active catalog below.`
				: 'Select a game or app from our catalog to view features, trailers, and store links.'
		);
		$('#proj-play-link, #proj-steam-link, a[href="#media"]').hide();
		$('#spec-genre, #spec-version, #spec-target, #spec-req').text('—');
		$('#media').hide().next('.glass-card').hide();
		$('#proj-screenshots').hide().prev('h2').hide();
		$('#proj-features').html(`
			<div class="col-12">
				<div class="spec-box">
					<h3 class="h5 mb-2"><i class="fa fa-compass text-warning me-2" aria-hidden="true"></i>Explore Active Projects</h3>
					<p class="small mb-3">Visit our catalog pages to view upcoming Android &amp; Steam games and utility apps.</p>
					<div class="d-flex flex-wrap gap-2">
						<a href="${resolveUrl('games.html')}" class="aaa-btn-primary">Browse Games</a>
						<a href="${resolveUrl('apps.html')}" class="aaa-btn-outline">Browse Apps</a>
						<a href="${resolveUrl('review.html')}" class="aaa-btn-outline">All Projects</a>
					</div>
				</div>
			</div>`);
	};

	/*------------------
		Initialization
	--------------------*/
	$(document).ready(function () {
		initThemeToggle();
		initBackgrounds();
		initHeroSlider();
		initYouTubeFacades();
		initStudioForms();
		revealSite();
		loadComponents().then(() => loadData());
	});

})(jQuery);
