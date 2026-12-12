/* ==========================================================================
   Ekdant Studio — Main Engine (v4.1)
   Handles dynamic root-path resolution, components, catalog,
   YouTube facades, and static-site forms.
   ========================================================================== */

'use strict';

(function ($) {
	if (window.studioEngineLoaded) return;
	window.studioEngineLoaded = true;

	const CACHE_V = '4.2.0';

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
		const targets = document.querySelectorAll('.glass-card, .studio-card, .section-title, .section-header, .featured-spotlight, .craft-pillar, .game-showcase-row, .app-catalog-row');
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
			statusEl.innerHTML = `Ready to send! Your email client should open a pre-filled draft to <strong>support@ekdantstudio.com</strong>. If it did not open, <a href="${mailtoUrl}" class="alert-link">click here to send via email</a> or reach us on <a href="https://discord.gg/EPZB73hFMj" target="_blank" rel="noopener noreferrer" class="alert-link">Discord</a>.`;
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
				if (!path.includes('/apps/')) {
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

	function buildHomeGameShowcase(p, idx) {
		const reverseClass = idx % 2 === 1 ? ' flex-lg-row-reverse' : '';
		const numLabel = String(idx + 1).padStart(2, '0');
		const steamBtn = buildSteamButton(p.steam);
		return `
		<article class="row g-4 g-lg-5 game-showcase-row${reverseClass}">
			<div class="col-lg-7">
				<a href="${resolveUrl(p.link)}" class="d-block game-showcase-media" aria-label="Explore ${p.title}">
					<img src="${resolveUrl(p.image)}" alt="${p.title} artwork" loading="lazy">
				</a>
			</div>
			<div class="col-lg-5">
				<div class="game-showcase-body">
					<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
						<span class="editorial-eyebrow mb-0">${numLabel} / ${p.badge || p.genre}</span>
						<span class="project-status-tag">${p.status || 'Coming Soon'}</span>
					</div>
					<h3 class="h2 mb-3">${p.title}</h3>
					<p class="mb-0">${p.tagline || p.description}</p>
					<div class="game-showcase-meta">
						<span><strong>Genre:</strong> ${p.genre || 'Arcade'}</span>
						<span><strong>Platforms:</strong> ${p.req || 'Android & PC'}</span>
					</div>
					<div class="d-flex flex-wrap align-items-center gap-2">
						<a href="${resolveUrl(p.link)}" class="studio-btn-primary">Explore Title</a>
						<a href="${p.playstore}" target="_blank" rel="noopener noreferrer" class="store-pill-btn" title="View on Google Play Store">
							<i class="fa fa-android" aria-hidden="true"></i>
							<span>Google Play</span>
						</a>
						${steamBtn}
					</div>
				</div>
			</div>
		</article>`;
	}

	function buildHomeAppRow(p) {
		return `
		<article class="app-catalog-row">
			<div class="row g-4 align-items-center">
				<div class="col-md-3 col-sm-4">
					<a href="${resolveUrl(p.link)}" class="d-block app-catalog-thumb" aria-label="View ${p.title}">
						<img src="${resolveUrl(p.image)}" alt="${p.title} preview" loading="lazy">
					</a>
				</div>
				<div class="col-md-6 col-sm-8">
					<div class="d-flex flex-wrap align-items-center gap-2 mb-2">
						<span class="cata-badge app">${p.genre || 'Utility'}</span>
						<span class="project-status-tag">${p.status || 'In Development'}</span>
					</div>
					<h3 class="h4 mb-2">${p.title}</h3>
					<p class="small mb-0">${p.description}</p>
				</div>
				<div class="col-md-3 d-flex flex-wrap justify-content-md-end gap-2">
					<a href="${p.playstore}" target="_blank" rel="noopener noreferrer" class="store-pill-btn" title="View on Google Play Store">
						<i class="fa fa-android" aria-hidden="true"></i>
						<span>Google Play</span>
					</a>
					<a href="${resolveUrl(p.link)}" class="studio-btn-outline py-2 px-3">Details</a>
				</div>
			</div>
		</article>`;
	}

	function buildProjectCard(p) {
		const badgeLabel = p.badge || p.type;
		const steamBtn = buildSteamButton(p.steam);
		return `
		<div class="col-lg-6 col-md-6 project-item ${p.type}">
			<article class="recent-game-item glass-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
				<div>
					<div class="project-thumb-wrap mb-3">
						<img src="${resolveUrl(p.image)}" alt="${p.title} preview" loading="lazy">
					</div>
					<div class="project-meta-row">
						<span class="cata-badge ${p.type}">${badgeLabel}</span>
						<span class="project-status-tag">${p.status || 'Coming Soon'}</span>
					</div>
					<h3 class="h4 mb-2">${p.title}</h3>
					<p class="small mb-0">${p.description}</p>
				</div>
				<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-4 pt-3" style="border-top: 1px solid var(--border-subtle);">
					<div class="d-flex flex-wrap align-items-center gap-2">
						<a href="${p.playstore}" target="_blank" rel="noopener noreferrer" class="store-pill-btn" title="View on Google Play Store">
							<i class="fa fa-android" aria-hidden="true"></i>
							<span>Google Play</span>
						</a>
						${steamBtn}
					</div>
					<a href="${resolveUrl(p.link)}" class="studio-btn-outline py-2 px-3">Overview</a>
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
				let discord = 'https://discord.gg/EPZB73hFMj';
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

				let homeGameIdx = 0;
				let catalogGameIdx = 0;
				projects.forEach(p => {
					if (cont.homeGames.length && p.featured && p.type === 'game') {
						cont.homeGames.append(buildHomeGameShowcase(p, homeGameIdx++));
					}
					if (cont.homeApps.length && p.featured && p.type === 'app') {
						cont.homeApps.append(buildHomeAppRow(p));
					}
					if (cont.games.length && p.type === 'game') {
						cont.games.append(buildHomeGameShowcase(p, catalogGameIdx++));
					}
					if (cont.apps.length && p.type === 'app') {
						cont.apps.append(buildHomeAppRow(p));
					}
					if (cont.all.length) {
						cont.all.append(buildProjectCard(p));
					}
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
				const colClass = i === 0 ? 'col-12' : 'col-md-6';
				const frameClass = i === 0 ? 'screenshot-frame is-lead' : 'screenshot-frame';
				$shots.append(`
					<div class="${colClass}">
						<figure class="${frameClass} mb-0">
							<img src="${resolveUrl(s)}" alt="${p.title} screenshot ${i + 1}" loading="lazy">
						</figure>
					</div>`);
			});
		}
	};

	window.renderProjectNotFound = function (reqId) {
		document.title = 'Project Not Found | Ekdant Studio';
		$('#proj-badge').text('CATALOG');
		$('#proj-status').text('NOT FOUND');
		$('#proj-title').text('Project Not Found');
		$('#proj-tagline').text(
			reqId
				? `We could not find a game or app matching "${reqId}". Browse our active catalog below.`
				: 'Select a game or app from our catalog to view features, trailers, and store links.'
		);
		$('#proj-play-link, #proj-steam-link, a[href="#media"]').hide();
		$('#spec-genre, #spec-version, #spec-target, #spec-req').text('—');
		$('#proj-media-section, #proj-screenshots-section').hide();
		$('#proj-features').html(`
			<div class="col-12">
				<div class="spec-box">
					<h3 class="h5 mb-2"><i class="fa fa-compass text-warning me-2" aria-hidden="true"></i>Explore Active Projects</h3>
					<p class="small mb-3">Visit our catalog pages to view upcoming Android &amp; Steam games and utility apps.</p>
					<div class="d-flex flex-wrap gap-2">
						<a href="${resolveUrl('games.html')}" class="studio-btn-primary">Browse Games</a>
						<a href="${resolveUrl('review.html')}" class="studio-btn-outline">All Projects</a>
					</div>
				</div>
			</div>`);
	};

	/*------------------
		Initialization
	--------------------*/
	$(document).ready(function () {
		initBackgrounds();
		initHeroSlider();
		initYouTubeFacades();
		initStudioForms();
		revealSite();
		loadComponents().then(() => loadData());
	});

})(jQuery);
