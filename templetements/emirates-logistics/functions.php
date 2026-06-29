<?php
/**
 * Emirates Logistics Theme Functions and Definitions
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define theme constants
define('EMIRATES_LOGISTICS_VERSION', '1.0.0');
define('EMIRATES_LOGISTICS_DIR', get_template_directory());
define('EMIRATES_LOGISTICS_URI', get_template_directory_uri());
define('EMIRATES_LOGISTICS_ASSETS', EMIRATES_LOGISTICS_URI . '/assets');

/**
 * Theme Setup
 */
function emirates_logistics_setup() {
    // Load text domain
    load_theme_textdomain('emirates-logistics', EMIRATES_LOGISTICS_DIR . '/languages');
    
    // Add default posts and comments RSS feed links to head
    add_theme_support('automatic-feed-links');
    
    // Let WordPress manage the document title
    add_theme_support('title-tag');
    
    // Enable support for Post Thumbnails
    add_theme_support('post-thumbnails');
    
    // Add custom image sizes
    add_image_size('hero-desktop', 1920, 886, true);
    add_image_size('hero-mobile', 480, 550, true);
    add_image_size('about-image', 748, 485, true);
    add_image_size('news-thumb', 420, 360, true);
    add_image_size('tech-thumb', 620, 390, true);
    
    // Register navigation menus
    register_nav_menus(array(
        'primary'     => __('Primary Menu', 'emirates-logistics'),
        'upper'       => __('Upper Menu', 'emirates-logistics'),
        'footer'      => __('Footer Menu', 'emirates-logistics'),
        'footer-bottom' => __('Footer Bottom Menu', 'emirates-logistics'),
        'mobile'      => __('Mobile Menu', 'emirates-logistics'),
    ));
    
    // Switch default core markup to output valid HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
        'navigation-widgets',
    ));
    
    // Set up the WordPress core custom background feature
    add_theme_support('custom-background', apply_filters('emirates_custom_background_args', array(
        'default-color' => 'ffffff',
        'default-image' => '',
    )));
    
    // Add theme support for selective refresh for widgets
    add_theme_support('customize-selective-refresh-widgets');
    
    // Add support for custom logo
    add_theme_support('custom-logo', array(
        'height'      => 75,
        'width'       => 275,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    
    // Add support for custom header
    add_theme_support('custom-header', array(
        'default-image' => '',
        'width'         => 1920,
        'height'        => 886,
        'flex-height'   => true,
    ));
    
    // Add support for block styles
    add_theme_support('wp-block-styles');
    
    // Add support for full and wide align images
    add_theme_support('align-wide');
    
    // Add support for responsive embeds
    add_theme_support('responsive-embeds');
    
    // Add support for editor styles
    add_theme_support('editor-styles');
    add_editor_style('assets/css/editor-style.css');
}
add_action('after_setup_theme', 'emirates_logistics_setup');

/**
 * Set content width
 */
function emirates_logistics_content_width() {
    $GLOBALS['content_width'] = apply_filters('emirates_content_width', 1200);
}
add_action('after_setup_theme', 'emirates_logistics_content_width', 0);

/**
 * Register widget areas
 */
function emirates_logistics_widgets_init() {
    // Sidebar
    register_sidebar(array(
        'name'          => __('Sidebar', 'emirates-logistics'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here to appear in your sidebar.', 'emirates-logistics'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
    
    // Footer Widgets
    for ($i = 1; $i <= 5; $i++) {
        register_sidebar(array(
            'name'          => sprintf(__('Footer Column %d', 'emirates-logistics'), $i),
            'id'            => 'footer-' . $i,
            'description'   => sprintf(__('Add widgets here for footer column %d.', 'emirates-logistics'), $i),
            'before_widget' => '<div id="%1$s" class="fItem widget %2$s">',
            'after_widget'  => '</div>',
            'before_title'  => '<h6 class="h6 toggle-btn">',
            'after_title'   => '</h6>',
        ));
    }
}
add_action('widgets_init', 'emirates_logistics_widgets_init');

/**
 * Enqueue scripts and styles
 */
function emirates_logistics_scripts() {
    // Google Fonts
    wp_enqueue_style('emirates-google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', array(), null);
    
    // Vendor CSS
    wp_enqueue_style('swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', array(), '11.0.0');
    wp_enqueue_style('fancybox-css', 'https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.css', array(), '5.0.0');
    wp_enqueue_style('choices-css', 'https://cdn.jsdelivr.net/npm/choices.js@10.2.0/public/assets/styles/choices.min.css', array(), '10.2.0');
    
    // Theme CSS
    wp_enqueue_style('emirates-logistics-style', get_stylesheet_uri(), array(), EMIRATES_LOGISTICS_VERSION);
    wp_enqueue_style('emirates-home', EMIRATES_LOGISTICS_ASSETS . '/css/home.min.css', array(), '1.5.0');
    
    // Vendor JS
    wp_enqueue_script('swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), '11.0.0', true);
    wp_enqueue_script('fancybox-js', 'https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.umd.js', array(), '5.0.0', true);
    wp_enqueue_script('choices-js', 'https://cdn.jsdelivr.net/npm/choices.js@10.2.0/public/assets/scripts/choices.min.js', array(), '10.2.0', true);
    
    // Theme JS
    wp_enqueue_script('emirates-home', EMIRATES_LOGISTICS_ASSETS . '/js/home.min.js', array('jquery'), '1.2.1', true);
    wp_enqueue_script('emirates-logistics-navigation', EMIRATES_LOGISTICS_ASSETS . '/js/navigation.js', array(), EMIRATES_LOGISTICS_VERSION, true);
    
    // Localize script
    wp_localize_script('emirates-home', 'emiratesData', array(
        'ajaxurl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('emirates_nonce'),
        'themeUrl' => EMIRATES_LOGISTICS_URI,
        'homeUrl' => home_url(),
        'isRTL' => is_rtl(),
    ));
    
    // Comment reply script
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'emirates_logistics_scripts');

/**
 * Admin scripts
 */
function emirates_logistics_admin_scripts($hook) {
    if ('post.php' == $hook || 'post-new.php' == $hook) {
        wp_enqueue_style('emirates-admin', EMIRATES_LOGISTICS_ASSETS . '/css/admin-style.css', array(), EMIRATES_LOGISTICS_VERSION);
    }
}
add_action('admin_enqueue_scripts', 'emirates_logistics_admin_scripts');

// Require Helper Files (wrapped in file_exists to prevent errors if not present)
foreach (array(
    'template-tags.php',
    'template-functions.php',
    'customizer.php',
    'custom-post-types.php',
    'custom-taxonomies.php',
    'custom-widgets.php',
    'mega-menu-walker.php',
    'ajax-handlers.php',
    'theme-options.php',
    'elementor-compatibility.php',
    'jetpack.php',
    'woocommerce.php',
    'wpml-compatibility.php'
) as $file) {
    $filepath = EMIRATES_LOGISTICS_DIR . '/inc/' . $file;
    if (file_exists($filepath)) {
        require_once $filepath;
    }
}

/**
 * Set favicon
 */
function emirates_logistics_favicon() {
    echo '<link rel="icon" type="image/x-icon" href="' . EMIRATES_LOGISTICS_ASSETS . '/favicon.ico">';
}
add_action('wp_head', 'emirates_logistics_favicon');

/**
 * Add body classes
 */
function emirates_logistics_body_classes($classes) {
    // Adds a class of hfeed to non-singular pages
    if (!is_singular()) {
        $classes[] = 'hfeed';
    }
    
    // Adds a class for homepage
    if (is_front_page()) {
        $classes[] = 'home';
    }
    
    // RTL support
    if (is_rtl()) {
        $classes[] = 'rtl';
    }
    
    return $classes;
}
add_filter('body_class', 'emirates_logistics_body_classes');

/**
 * Add a pingback url auto-discovery header for single posts
 */
function emirates_logistics_pingback_header() {
    if (is_singular() && pings_open()) {
        printf('<link rel="pingback" href="%s">', esc_url(get_bloginfo('pingback_url')));
    }
}
add_action('wp_head', 'emirates_logistics_pingback_header');

/**
 * Remove WP version from head
 */
function emirates_logistics_remove_version() {
    return '';
}
add_filter('the_generator', 'emirates_logistics_remove_version');

/**
 * Custom excerpt length
 */
function emirates_logistics_excerpt_length($length) {
    return 20;
}
add_filter('excerpt_length', 'emirates_logistics_excerpt_length', 999);

/**
 * Custom excerpt more
 */
function emirates_logistics_excerpt_more($more) {
    return '...';
}
add_filter('excerpt_more', 'emirates_logistics_excerpt_more');

/**
 * Add custom image sizes to media library
 */
function emirates_logistics_custom_image_sizes($sizes) {
    return array_merge($sizes, array(
        'hero-desktop' => __('Hero Desktop', 'emirates-logistics'),
        'hero-mobile' => __('Hero Mobile', 'emirates-logistics'),
        'about-image' => __('About Image', 'emirates-logistics'),
        'news-thumb' => __('News Thumbnail', 'emirates-logistics'),
    ));
}
add_filter('image_size_names_choose', 'emirates_logistics_custom_image_sizes');

/**
 * Disable Gutenberg editor for specific post types
 */
function emirates_logistics_disable_gutenberg($is_enabled, $post_type) {
    if ($post_type === 'news') {
        return false;
    }
    return $is_enabled;
}
add_filter('use_block_editor_for_post_type', 'emirates_logistics_disable_gutenberg', 10, 2);
