/**
 * Theme Customizer enhancements for active live preview.
 */
(function($) {
    // Collect modifications in customizer
    wp.customize('blogname', function(value) {
        value.bind(function(to) {
            $('.brand-logo__anchor img').attr('alt', to);
        });
    });
})(jQuery);
