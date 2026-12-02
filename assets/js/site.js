/*
	Site davranışları — kütüphane yok.
	1) TR/EN dil değiştirici (seçim localStorage'da, ilk ziyarette tarayıcı dili)
	2) Kaydırınca menü arka planı, mobil menü
	3) Proje filtreleri
	4) Kaydırınca görünme animasyonu
*/
(function () {
	var root = document.documentElement;

	/* 1) Dil ------------------------------------------------------------- */
	var KEY = 'gd-lang';
	var toggle = document.getElementById('lang-toggle');
	var titles = {
		tr: 'Gökberk Dökmen — Android, Web & AI Chatbot Geliştirici',
		en: 'Gökberk Dökmen — Android, Web & AI Chatbot Developer'
	};

	function applyLang(lang) {
		root.setAttribute('data-lang', lang);
		root.setAttribute('lang', lang);
		document.title = titles[lang];
		if (toggle) toggle.setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
		try { localStorage.setItem(KEY, lang); } catch (e) {}
	}

	var saved = null;
	try { saved = localStorage.getItem(KEY); } catch (e) {}
	var param = (location.search.match(/[?&]lang=(tr|en)/) || [])[1];
	if (param) saved = param;
	if (saved !== 'tr' && saved !== 'en')
		saved = (navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
	applyLang(saved);

	if (toggle) toggle.addEventListener('click', function () {
		applyLang(root.getAttribute('data-lang') === 'tr' ? 'en' : 'tr');
	});

	/* 2) Menü ------------------------------------------------------------ */
	var nav = document.querySelector('.nav');
	var menuBtn = document.querySelector('.menu-btn');
	function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 10); }
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	if (menuBtn) {
		menuBtn.addEventListener('click', function () {
			var open = nav.classList.toggle('is-open');
			menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
		});
		document.querySelectorAll('.nav__links a').forEach(function (a) {
			a.addEventListener('click', function () {
				nav.classList.remove('is-open');
				menuBtn.setAttribute('aria-expanded', 'false');
			});
		});
	}

	/* 3) Proje filtreleri ------------------------------------------------ */
	var filters = document.querySelectorAll('.filter');
	var projects = document.querySelectorAll('.project');
	filters.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var f = btn.getAttribute('data-filter');
			filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
			projects.forEach(function (p) {
				var cats = (p.getAttribute('data-cat') || '').split(' ');
				p.classList.toggle('is-hidden', f !== 'all' && cats.indexOf(f) === -1);
			});
		});
	});

	/* 4) Görünme animasyonu ---------------------------------------------- */
	var items = document.querySelectorAll('.reveal');
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
			});
		}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
		items.forEach(function (el) { io.observe(el); });
	} else {
		items.forEach(function (el) { el.classList.add('is-visible'); });
	}

	/* Yıl */
	var y = document.getElementById('year');
	if (y) y.textContent = new Date().getFullYear();
})();
