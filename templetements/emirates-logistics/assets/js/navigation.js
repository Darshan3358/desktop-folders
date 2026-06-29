/**
 * Emirates Logistics Navigation scripts
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // --- Page Loader ---
    const loader = document.querySelector('.loader-first');
    if (loader) {
        const hideLoader = function() {
            if (loader.style.display !== 'none') {
                loader.classList.add('show'); // Trigger sliding animation
                setTimeout(function() {
                    loader.style.display = 'none';
                }, 1000);
            }
        };

        if (document.readyState === 'complete') {
            hideLoader();
        } else {
            window.addEventListener('load', hideLoader);
            // Safety timeout
            setTimeout(hideLoader, 2500);
        }
    }

    // --- Mobile Menu Toggle ---
    const toggleBtn = document.getElementById('toggle');
    const navWrapper = document.querySelector('.navigation-wrapper');
    const mobileMenu = document.querySelector('.mobile-menu');
    if (toggleBtn && (navWrapper || mobileMenu)) {
        toggleBtn.addEventListener('click', function() {
            toggleBtn.classList.toggle('open');
            if (navWrapper) navWrapper.classList.toggle('open');
            if (mobileMenu) mobileMenu.classList.toggle('open');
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
            const searchInput = searchPopup.querySelector('input[type="search"]');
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

    // --- SVG Converter with CORS Rewrite ---
    const themeUrl = (window.emiratesData && window.emiratesData.themeUrl) ? window.emiratesData.themeUrl : '';
    document.querySelectorAll(".svg-convert").forEach(function(img) {
        const id = img.getAttribute("id");
        const cls = img.getAttribute("class");
        let src = img.getAttribute("src");
        if (!src) return;

        // Rewrite live site URLs to local theme assets to prevent CORS block
        if (themeUrl) {
            if (src.indexOf('emirateslogistics.com/wp-content/themes/emirates/') !== -1) {
                src = src.replace(/https?:\/\/emirateslogistics.com\/wp-content\/themes\/emirates\//, themeUrl + '/');
            }
        }

        fetch(src)
            .then(function(res) {
                if (!res.ok) throw new Error('HTTP error ' + res.status);
                return res.text();
            })
            .then(function(data) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(data, "text/html");
                const svg = doc.querySelector("svg");
                if (svg) {
                    if (id) svg.setAttribute("id", id);
                    if (cls) svg.setAttribute("class", cls + " replaced-svg");
                    svg.removeAttribute("xmlns:a");
                    const w = img.getAttribute("width");
                    const h = img.getAttribute("height");
                    if (w) svg.setAttribute("width", w);
                    if (h) svg.setAttribute("height", h);
                    
                    img.parentNode.replaceChild(svg, img);
                }
            })
            .catch(function(err) {
                console.warn("SVG convert failed for " + src + ":", err);
            });
    });

});
