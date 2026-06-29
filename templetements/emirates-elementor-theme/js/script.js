/**
 * Emirates Elementor Theme Javascript
 */

document.addEventListener('DOMContentLoaded', function() {

    // --- Page Loader ---
    const loader = document.querySelector('.loader-first');
    if (loader) {
        window.addEventListener('load', function() {
            loader.classList.add('hide');
        });
        setTimeout(function() {
            loader.classList.add('hide');
        }, 1500);
    }

    // --- Mobile Menu Toggle ---
    const toggleBtn = document.getElementById('toggle');
    const navWrapper = document.querySelector('.navigation-wrapper');
    if (toggleBtn && navWrapper) {
        toggleBtn.addEventListener('click', function() {
            toggleBtn.classList.toggle('open');
            navWrapper.classList.toggle('open');
            document.body.classList.toggle('modal-root-hidden');
        });
    }

    // --- Mobile Sub-menu Toggle ---
    const mobileToggles = document.querySelectorAll('.mobileToggle');
    mobileToggles.forEach(function(toggle) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const menuItem = toggle.closest('.menu__menuitem');
            if (menuItem) {
                menuItem.classList.toggle('open');
            }
        });
    });

    // --- Search Modal Popup ---
    const searchTrigger = document.querySelector('.search-wrapper');
    const searchPopup = document.querySelector('.search-popup');
    const searchClose = document.querySelector('.search-popup .cross-icon');
    
    if (searchTrigger && searchPopup) {
        searchTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            searchPopup.classList.add('open');
            const searchInput = searchPopup.querySelector('input[type="text"]');
            if (searchInput) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });
    }
    
    if (searchClose && searchPopup) {
        searchClose.addEventListener('click', function() {
            searchPopup.classList.remove('open');
        });
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchPopup && searchPopup.classList.contains('open')) {
            searchPopup.classList.remove('open');
        }
    });

    // --- Helper Slider Initializers ---
    
    function initHeroSlider(element) {
        if (!element) return;
        new Swiper(element, {
            effect: 'fade',
            fadeEffect: { crossFade: true },
            autoplay: { delay: 5500, disableOnInteraction: false },
            loop: true,
            speed: 1000,
            pagination: {
                el: element.querySelector('.swiper-pagination'),
                clickable: true
            }
        });
    }

    function initAboutSlider(element) {
        if (!element) return;
        new Swiper(element, {
            loop: true,
            speed: 800,
            autoplay: { delay: 4500, disableOnInteraction: false },
            pagination: {
                el: element.querySelector('.swiper-pagination'),
                clickable: true
            }
        });
    }

    function initSolutionsSlider(container) {
        if (!container) return;
        
        const thumbSliderEl = container.querySelector('.solution-thumbSlider');
        const contentSliderEl = container.querySelector('.solution-contentSlider');
        if (!thumbSliderEl || !contentSliderEl) return;

        const solutionThumb = new Swiper(thumbSliderEl, {
            slidesPerView: 3,
            spaceBetween: 10,
            freeMode: true,
            watchSlidesProgress: true
        });

        const solutionContent = new Swiper(contentSliderEl, {
            loop: false,
            speed: 800,
            thumbs: {
                swiper: solutionThumb
            }
        });

        // Sync flip images and background panels
        solutionContent.on('slideChange', function() {
            const activeIndex = solutionContent.activeIndex;

            // Flip images
            const images = container.querySelectorAll('.flip-images .single-image');
            images.forEach(function(img, idx) {
                if (idx === activeIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });

            // Slide background color panels
            const panels = container.querySelectorAll('.background-before .before-color');
            panels.forEach(function(panel, idx) {
                if (idx === activeIndex) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    }

    function initTechSlider(element) {
        if (!element) return;
        new Swiper(element, {
            slidesPerView: 3,
            spaceBetween: 30,
            speed: 800,
            navigation: {
                nextEl: element.parentElement.querySelector('.swiper-button-next'),
                prevEl: element.parentElement.querySelector('.swiper-button-prev')
            },
            breakpoints: {
                0: { slidesPerView: 1, spaceBetween: 15 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }

    function initNewsSlider(element) {
        if (!element) return;
        new Swiper(element, {
            slidesPerView: 3,
            spaceBetween: 30,
            speed: 800,
            pagination: {
                el: element.querySelector('.swiper-pagination'),
                clickable: true
            },
            breakpoints: {
                0: { slidesPerView: 1, spaceBetween: 15 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }

    // --- Standard Init (On Page Load) ---
    document.querySelectorAll('.home-hero__heroSlider').forEach(initHeroSlider);
    document.querySelectorAll('.about-slider').forEach(initAboutSlider);
    document.querySelectorAll('.solutions-products').forEach(initSolutionsSlider);
    document.querySelectorAll('.logistics-slider').forEach(initTechSlider);
    document.querySelectorAll('.latest-slider').forEach(initNewsSlider);

    // --- Elementor Editor Live Preview Reload Support ---
    if (window.elementorFrontend) {
        window.addEventListener('elementor/frontend/init', function() {
            
            // Hero Slider Widget live reload
            elementorFrontend.hooks.addAction('frontend/element_ready/emirates_hero_slider.default', function($scope) {
                const element = $scope[0].querySelector('.home-hero__heroSlider');
                if (element) initHeroSlider(element);
            });

            // About Gallery Widget live reload
            elementorFrontend.hooks.addAction('frontend/element_ready/emirates_about.default', function($scope) {
                const element = $scope[0].querySelector('.about-slider');
                if (element) initAboutSlider(element);
            });

            // Solutions Widget live reload
            elementorFrontend.hooks.addAction('frontend/element_ready/emirates_solutions.default', function($scope) {
                const container = $scope[0].querySelector('.solutions-products');
                if (container) initSolutionsSlider(container);
            });

            // Tech Slider Widget live reload
            elementorFrontend.hooks.addAction('frontend/element_ready/emirates_tech.default', function($scope) {
                const element = $scope[0].querySelector('.logistics-slider');
                if (element) initTechSlider(element);
            });

            // News Slider Widget live reload
            elementorFrontend.hooks.addAction('frontend/element_ready/emirates_news.default', function($scope) {
                const element = $scope[0].querySelector('.latest-slider');
                if (element) initNewsSlider(element);
            });
            
        });
    }

});
