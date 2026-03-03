

document.addEventListener("DOMContentLoaded", function () {
	Fancybox.bind('[data-fancybox]', {
		//
	});

	Array.prototype.forEach.call(
		document.querySelectorAll('.scroll_y'),
		(el) => new SimpleBar(el, {
			autoHide: false
		})
	);



	// sticky nav
	if ($('.all_project_holder').length > 0) {
		var parentSection = document.querySelector('.all_project_holder');
		var stickyChild = document.querySelector('.section_scroll');
		var sectionOffset;

		function calculateSectionOffset() {
			var sectionRect = parentSection.getBoundingClientRect();
			sectionOffset = window.pageYOffset + sectionRect.top;
		}

		calculateSectionOffset(); // Calculate initial section offset

		window.addEventListener('scroll', function () {
			calculateSectionOffset(); // Recalculate section offset on scroll

			if (window.pageYOffset >= sectionOffset) {
				stickyChild.classList.add('sticky');
			} else {
				stickyChild.classList.remove('sticky');
			}
		});
	}

	// if ($('[data-textify]').length > 0) {
	// 	new Textify({
	// 		// once: false
	// 	});
	// }


	AOS.init({
		duration: 1500
	});
});

document.addEventListener("DOMContentLoaded", function () {
	const sections = document.querySelectorAll(".scroll-section");

	function translateOnScroll() {
		for (let i = 0; i < sections.length; i++) {
			const section = sections[i];
			const translateDiv = section.querySelector(".translate-div");
			const rect = section.getBoundingClientRect();
			const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

			if (isVisible) {
				const scrollPercentage = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
				const translateY = scrollPercentage * -130;
				translateDiv.style.transform = `translateY(${translateY}px)`;
			}
		}
	}

	window.addEventListener("scroll", translateOnScroll);


});



jQuery(document).ready(function ($) {

	if ($('.pillars_section').length > 0) {
		$('.pillars_owl').owlCarousel({
			loop: false,
			nav: false,
			responsive: {
				0: {
					dots: true,
					items: 1,
					loop: true,

				},
				600: {
					dots: true,
					items: 2,
					loop: true,
					stagePadding: 30
				},
				1000: {
					dots: true,
					items: 2,
					loop: true,
					stagePadding: 50
				},
				1100: {
					items: 3,
					mouseDrag: false,
					touchDrag: false
				}
			}
		});
	}

	if ($(window).width() < 575) {
		// console.log('me');
		$('.csr_counter_item .csr_counter_item_content h4').find('br').remove('br');
	}

	// Get all the pillar_owl_item elements
	var pillarItems = document.getElementsByClassName("pillar_owl_item");
	var mainCategorySection = document.querySelector(".main_category_section");

	// Iterate over each pillar_owl_item element
	for (var i = 0; i < pillarItems.length; i++) {
		// Add a click event listener to each pillar_owl_item
		pillarItems[i].addEventListener("click", function () {
			// Remove the 'active' class from the main_category_section
			mainCategorySection.classList.remove("active");

			// Get the ID of the corresponding sub_category_section
			var targetId = this.dataset.targetId;

			// Remove the 'active' class from all sub_category_sections
			var sections = document.getElementsByClassName("sub_category_section");
			for (var j = 0; j < sections.length; j++) {
				sections[j].classList.remove("active");
			}

			// Add the 'active' class to the targeted sub_category_section
			var targetSection = document.getElementById(targetId);
			targetSection.classList.add("active");
		});
	}

	// Get all the sub_category_section elements
	var subCategorySections = document.getElementsByClassName("sub_category_section");

	// Iterate over each sub_category_section element
	for (var k = 0; k < subCategorySections.length; k++) {
		// Add a click event listener to each h2 within sub_category_section
		var h2Elements = subCategorySections[k].querySelectorAll(".btn_main_bck");

		// Iterate over each h2 element within the sub_category_section
		for (var i = 0; i < h2Elements.length; i++) {
			h2Elements[i].addEventListener("click", function () {
				// Remove the 'active' class from the sub_category_section
				var currentSection = this.parentElement.parentElement.parentElement;
				currentSection.classList.remove("active");

				// Add the 'active' class to the main_category_section
				var mainCategorySection = document.getElementsByClassName("main_category_section")[0];
				mainCategorySection.classList.add("active");
			});
		}
	}



	// Add event listeners to the "sub_category_item" elements
	const subCategoryItems = document.querySelectorAll('.sub_category_item');
	subCategoryItems.forEach((item) => {
		item.addEventListener('click', () => {
			// Get the data-target attribute value
			const targetId = item.getAttribute('data-target');

			// Remove the "active" class from all sub_category_post_section elements
			const postSections = document.querySelectorAll('.sub_category_post_section');
			postSections.forEach((section) => {
				section.classList.remove('active');
			});

			// Add the "active" class to the target sub_category_post_section
			const targetSection = document.getElementById(targetId);
			targetSection.classList.add('active');
		});
	});

	// Add event listeners to the "Back" buttons
	const backButtonList = document.querySelectorAll('.btn_bck');
	backButtonList.forEach((button) => {
		button.addEventListener('click', () => {
			// Remove the "active" class from the current sub_category_post_section
			const currentSection = button.closest('.sub_category_post_section');
			currentSection.classList.remove('active');
		});
	});


	// Add event listeners to the post_nav links
	const postNavLinks = document.querySelectorAll('.post_nav a');
	postNavLinks.forEach((link) => {
		link.addEventListener('click', (event) => {
			event.preventDefault(); // Prevent the default link behavior

			// Get the data-target attribute value
			const targetId = link.getAttribute('data-target');

			// Remove the "active" class from all sub_category_post_section elements
			const postSections = document.querySelectorAll('.sub_category_section');
			postSections.forEach((section) => {
				section.classList.remove('active');
			});

			// Add the "active" class to the target sub_category_post_section
			const targetSection = document.getElementById(targetId);
			targetSection.classList.add('active');
		});
	});


});




