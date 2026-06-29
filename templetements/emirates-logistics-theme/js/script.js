/**
 * Emirates Logistics Theme Javascript functionality
 */

document.addEventListener('DOMContentLoaded', function() {

    // --- Page Loader ---
    const loader = document.querySelector('.loader-first');
    if (loader) {
        // Fade out loader on window load
        window.addEventListener('load', function() {
            loader.classList.add('hide');
        });
        
        // Safety fallback if page load event already fired or is slow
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

    // --- Mobile Menu Sub-levels Toggle ---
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
    
    // Close search on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchPopup && searchPopup.classList.contains('open')) {
            searchPopup.classList.remove('open');
        }
    });

    // --- Swiper Sliders Initialization ---

    // 1. Home Hero Slider (Fade Effect)
    if (document.querySelector('.home-hero__heroSlider')) {
        const heroSwiper = new Swiper('.home-hero__heroSlider', {
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            autoplay: {
                delay: 5500,
                disableOnInteraction: false
            },
            loop: true,
            speed: 1000,
            pagination: {
                el: '.home-hero__heroSlider .swiper-pagination',
                clickable: true
            }
        });
    }

    // 2. About Logistics Section Image Slider
    if (document.querySelector('.about-slider')) {
        const aboutSwiper = new Swiper('.about-slider', {
            loop: true,
            speed: 800,
            autoplay: {
                delay: 4500,
                disableOnInteraction: false
            },
            pagination: {
                el: '.about-slider .swiper-pagination',
                clickable: true
            }
        });
    }

    // 3. Solutions & Products Synchronized Sliders
    if (document.querySelector('.solution-contentSlider')) {
        const solutionThumb = new Swiper('.solution-thumbSlider', {
            slidesPerView: 3,
            spaceBetween: 10,
            freeMode: true,
            watchSlidesProgress: true
        });

        const solutionContent = new Swiper('.solution-contentSlider', {
            loop: false,
            speed: 800,
            thumbs: {
                swiper: solutionThumb
            }
        });

        // Listen for slide change to coordinate flip images and background panels
        solutionContent.on('slideChange', function() {
            const activeIndex = solutionContent.activeIndex;

            // Flip images
            const images = document.querySelectorAll('.flip-images .single-image');
            images.forEach(function(img, idx) {
                if (idx === activeIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });

            // Slide background color panels
            const panels = document.querySelectorAll('.background-before .before-color');
            panels.forEach(function(panel, idx) {
                if (idx === activeIndex) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    }

    // 4. Tech Enabled Logistics Horizontal Slider
    if (document.querySelector('.logistics-slider')) {
        const techSwiper = new Swiper('.logistics-slider', {
            slidesPerView: 3,
            spaceBetween: 30,
            speed: 800,
            navigation: {
                nextEl: '.tech-logistics .swiper-button-next',
                prevEl: '.tech-logistics .swiper-button-prev'
            },
            breakpoints: {
                0: {
                    slidesPerView: 1,
                    spaceBetween: 15
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30
                }
            }
        });
    }

    // 5. News & Stories Card Slider
    if (document.querySelector('.latest-slider')) {
        const newsSwiper = new Swiper('.latest-slider', {
            slidesPerView: 3,
            spaceBetween: 30,
            speed: 800,
            pagination: {
                el: '.news-stories .swiper-pagination',
                clickable: true
            },
            breakpoints: {
                0: {
                    slidesPerView: 1,
                    spaceBetween: 15
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30
                }
            }
        });
    }

});
