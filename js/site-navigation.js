(() => {
	const stylesheet = document.createElement('link');
	stylesheet.rel = 'stylesheet';
	stylesheet.href = 'css/site-navigation.css?v=1';
	document.head.appendChild(stylesheet);

	const animationStylesheet = document.createElement('link');
	animationStylesheet.rel = 'stylesheet';
	animationStylesheet.href = 'css/animation-speed.css?v=3';
	document.head.appendChild(animationStylesheet);

	const currentPage = window.location.pathname.split('/').pop() || 'index.html';
	const services = [
		['Conference Management', 'conference-management.html'],
		['Meeting Management', 'meeting-management.html'],
		['Corporate Experiences', 'corporate-experiences.html'],
		['Team Building', 'team-building.html'],
		['Conference Energizers', 'conference-energizers.html'],
		['Conference Experiences', 'conference-experiences.html']
	];
	const isServicePage = services.some(([, href]) => href === currentPage);
	const isWorkPage = currentPage === 'portfolio.html';
	const isInsightPage = currentPage === 'blog.html' || currentPage === 'single.html';
	const noContentAnimations = ['about.html', 'portfolio.html', 'blog.html', 'single.html', 'contact.html'].includes(currentPage);
	if (noContentAnimations) document.body.classList.add('no-content-animations');

	document.querySelectorAll('.site-mobile-menu, .site-nav, header.site-header').forEach((header) => header.remove());

	const serviceLinks = services.map(([label, href]) =>
		`<a href="${href}"${currentPage === href ? ' aria-current="page"' : ''}>${label}</a>`
	).join('');
	const header = document.createElement('header');
	header.className = 've-header';
	header.innerHTML = `
		<div class="ve-header-inner">
			<a class="ve-brand" href="index.html" aria-label="Vector Events home">
				<img src="images/vector-events-uganda-logo.png" alt="Vector Events">
			</a>
			<nav class="ve-desktop-nav" aria-label="Primary navigation">
				<a href="index.html"${currentPage === 'index.html' ? ' aria-current="page"' : ''}>Home</a>
				<a href="about.html"${currentPage === 'about.html' ? ' aria-current="page"' : ''}>About Us</a>
				<div class="ve-services">
					<button class="ve-services-toggle${isServicePage ? ' is-active' : ''}" type="button" aria-haspopup="true" aria-expanded="false">Our Services</button>
					<div class="ve-services-menu">${serviceLinks}</div>
				</div>
				<a href="portfolio.html"${isWorkPage ? ' aria-current="page"' : ''}>Our Work</a>
				<a href="blog.html"${isInsightPage ? ' aria-current="page"' : ''}>Insights</a>
				<a href="https://theteambuildingcompanyuganda.com/" target="_blank" rel="noopener noreferrer">Professional Development</a>
				<a href="contact.html"${currentPage === 'contact.html' ? ' aria-current="page"' : ''}>Contact</a>
			</nav>
			<a class="ve-proposal" href="contact.html#contact">Request a Proposal</a>
			<button class="ve-menu-toggle" type="button" aria-expanded="false" aria-controls="ve-mobile-menu" aria-label="Open menu">
				<span></span><span></span><span></span>
			</button>
		</div>
		<nav class="ve-mobile-menu" id="ve-mobile-menu" aria-label="Mobile navigation">
			<a href="index.html"${currentPage === 'index.html' ? ' aria-current="page"' : ''}>Home</a>
			<a href="about.html"${currentPage === 'about.html' ? ' aria-current="page"' : ''}>About Us</a>
			<details class="ve-mobile-services"${isServicePage ? ' open' : ''}>
				<summary>Our Services</summary>
				${serviceLinks}
			</details>
			<a href="portfolio.html"${isWorkPage ? ' aria-current="page"' : ''}>Our Work</a>
			<a href="blog.html"${isInsightPage ? ' aria-current="page"' : ''}>Insights</a>
			<a href="https://theteambuildingcompanyuganda.com/" target="_blank" rel="noopener noreferrer">Professional Development</a>
			<a href="contact.html"${currentPage === 'contact.html' ? ' aria-current="page"' : ''}>Contact</a>
			<a class="ve-proposal" href="contact.html#contact">Request a Proposal</a>
		</nav>`;
	document.body.insertBefore(header, document.body.firstChild);

	const servicesMenu = header.querySelector('.ve-services');
	const servicesToggle = header.querySelector('.ve-services-toggle');
	servicesToggle.addEventListener('click', () => {
		const open = servicesMenu.classList.toggle('is-open');
		servicesToggle.setAttribute('aria-expanded', String(open));
	});
	document.addEventListener('click', (event) => {
		if (!servicesMenu.contains(event.target)) {
			servicesMenu.classList.remove('is-open');
			servicesToggle.setAttribute('aria-expanded', 'false');
		}
	});
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') {
			servicesMenu.classList.remove('is-open');
			servicesToggle.setAttribute('aria-expanded', 'false');
		}
	});

	const menuToggle = header.querySelector('.ve-menu-toggle');
	const mobileMenu = header.querySelector('.ve-mobile-menu');
	menuToggle.addEventListener('click', () => {
		const open = menuToggle.getAttribute('aria-expanded') === 'true';
		menuToggle.setAttribute('aria-expanded', String(!open));
		menuToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
		mobileMenu.classList.toggle('is-open', !open);
	});
})();
