(function () {

	'use strict'


	AOS.init({
		duration: 350,
		delay: 0,
		easing: 'ease-out',
		once: true
	});

	var rellax = new Rellax('.rellax');

	var preloader = function () {

		var loader = document.querySelector('.loader');
		var overlay = document.getElementById('overlayer');

		function fadeOut(el) {
			el.style.opacity = 1;
			(function fade() {
				if ((el.style.opacity -= .1) < 0) {
					el.style.display = "none";
				} else {
					requestAnimationFrame(fade);
				}
			})();
		};

		setTimeout(function () {
			fadeOut(loader);
			fadeOut(overlay);
		}, 200);
	};
	preloader();


	var tinyslier = function () {



		var el = document.querySelectorAll('.wide-slider-testimonial');
		if (el.length > 0) {
			var slider = tns({
				container: ".wide-slider-testimonial",
				items: 1,
				slideBy: 1,
				axis: "horizontal",
				swipeAngle: false,
				speed: 700,
				nav: true,
				loop: true,
				edgePadding: 40,
				controls: true,
				controlsPosition: "bottom",
				autoHeight: true,
				autoplay: true,
				mouseDrag: true,
				autoplayHoverPause: true,
				autoplayTimeout: 3500,
				autoplayButtonOutput: false,
				controlsContainer: "#prevnext-testimonial",
				responsive: {
					350: {
						items: 1
					},

					500: {
						items: 2
					},
					600: {
						items: 3
					},
					900: {
						items: 5
					}
				},
			});
		}


		// Hero Slider (Swiper)
		var heroSwiper = new Swiper(".hero-swiper", {
			effect: "slide", // or 'slide'
			loop: true,
			autoplay: {
				delay: 3000,
				disableOnInteraction: false,
			},
			navigation: {
				nextEl: ".swiper-button-next",
				prevEl: ".swiper-button-prev",
			},
			pagination: {
				el: ".swiper-pagination",
				clickable: true,
			},
		});

		var destinationSlider = document.querySelectorAll('.destination-slider');

		if (destinationSlider.length > 0) {
			var desSlider = tns({
				container: ".destination-slider",
				mouseDrag: true,
				items: 1,
				axis: "horizontal",
				swipeAngle: false,
				speed: 700,
				edgePadding: 50,
				nav: true,
				gutter: 30,
				autoplay: true,
				autoplayButtonOutput: false,
				controlsContainer: "#destination-controls",
				responsive: {
					350: {
						items: 1
					},

					500: {
						items: 2
					},
					600: {
						items: 3
					},
					900: {
						items: 5
					}
				},
			})
		}



	}
	tinyslier();


	var lightbox = function () {
		var lightboxVideo = GLightbox({
			selector: '.glightbox3'
		});
		var lightboxGallery = GLightbox({
			selector: '.glightbox-gallery',
			touchNavigation: true,
			loop: true,
			autoplayVideos: true
		});
	};
	lightbox();

	var stickyNav = function () {
		var siteNav = document.querySelector('.site-nav');
		var stickyOffset = 100;

		window.addEventListener('scroll', function () {
			if (window.scrollY > stickyOffset) {
				siteNav.classList.add('sticky');
			} else {
				siteNav.classList.remove('sticky');
			}
		});
	};
	stickyNav();

})();