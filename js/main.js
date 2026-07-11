/* =================================
------------------------------------
	Game Warrior Template
	Version: 1.0
 ------------------------------------ 
 ====================================*/


'use strict';


$(window).on('load', function () {
	/*------------------
		Preloder
	--------------------*/
	$(".loader").fadeOut();
	$("#preloder").delay(400).fadeOut("slow");

});

(function ($) {

	/*------------------
		Navigation (Handled natively by Bootstrap 5)
	--------------------*/


	/*------------------
		Background Set
	--------------------*/
	$('.set-bg').each(function () {
		var bg = $(this).data('setbg');
		$(this).css('background-image', 'url(' + bg + ')');
	});


	/*------------------
		Hero Slider
	--------------------*/
	$('.hero-slider').owlCarousel({
		loop: true,
		nav: false,
		dots: true,
		mouseDrag: false,
		animateOut: 'fadeOut',
		animateIn: 'fadeIn',
		items: 1,
		autoplay: true
	});

	/*------------------
		Load Announcements & Links Dynamically
	--------------------*/
	function loadAnnouncementsAndLinks() {
		fetch('announcements.txt?_t=' + Date.now())
			.then(response => {
				if (!response.ok) throw new Error('Failed to load announcements');
				return response.text();
			})
			.then(text => {
				var lines = text.split('\n');
				var playstoreUrl = '';
				var discordUrl = '';
				var youtubeUrl = '';
				var announcements = [];

				lines.forEach(function (line) {
					line = line.trim();
					if (!line || line.indexOf('#') === 0) return;

					var eqIdx = line.indexOf('=');
					if (eqIdx === -1) return;

					var key = line.substring(0, eqIdx).trim();
					var val = line.substring(eqIdx + 1).trim();

					if (key === 'PLAYSTORE_URL') {
						playstoreUrl = val;
					} else if (key === 'DISCORD_URL') {
						discordUrl = val;
					} else if (key === 'YOUTUBE_URL') {
						youtubeUrl = val;
					} else if (key === 'ANNOUNCEMENT') {
						var pipeIdx = val.indexOf('|');
						if (pipeIdx !== -1) {
							var type = val.substring(0, pipeIdx).trim();
							var content = val.substring(pipeIdx + 1).trim();
							announcements.push({ type: type, content: content });
						} else {
							announcements.push({ type: 'new', content: val });
						}
					}
				});

				// Update social links globally on the page
				if (playstoreUrl) {
					$('a[href*="play.google.com/store/apps/developer"], a.playstore').attr('href', playstoreUrl);
				}
				if (discordUrl) {
					$('a[href*="discord.gg"], a.discord').attr('href', discordUrl);
				}
				if (youtubeUrl) {
					$('a[href*="youtube.com/@ekdantstudio"], a[href*="youtube.com/@theshowngaming"], a.youtube').attr('href', youtubeUrl);
				}

				// Populate News Ticker
				if (announcements.length > 0) {
					var $tickerCont = $('.news-ticker-contant');
					if ($tickerCont.length) {
						$tickerCont.empty();
						announcements.forEach(function (ann) {
							var $item = $('<div class="nt-item"></div>');
							var $badge = $('<span class="' + ann.type + '">' + ann.type + '</span>');
							$item.append($badge).append(' ' + ann.content + ' ');
							$tickerCont.append($item);
						});
					}
				}

				// Initialize Marquee after DOM update
				$('.news-ticker').marquee({
					duration: 10000,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true
				});
			})
			.catch(err => {
				console.error(err);
				// Fallback marquee initialization if fetch fails
				$('.news-ticker').marquee({
					duration: 10000,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true
				});
			});
	}

	loadAnnouncementsAndLinks();

})(jQuery);

