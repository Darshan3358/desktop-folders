<?php
/**
 * Emirates Elementor Theme functions and definitions
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'emirates_elementor_setup' ) ) :
	/**
	 * Sets up theme defaults and registers support for various WordPress features.
	 */
	function emirates_elementor_setup() {
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );

		// Register Navigation Menu
		register_nav_menus(
			array(
				'menu-primary' => esc_html__( 'Primary Menu', 'emirates-elementor' ),
			)
		);

		add_theme_support(
			'html5',
			array(
				'search-form',
				'comment-form',
				'comment-list',
				'gallery',
				'caption',
				'style',
				'script',
			)
		);
	}
endif;
add_action( 'after_setup_theme', 'emirates_elementor_setup' );

/**
 * Enqueue scripts and styles.
 */
function emirates_elementor_scripts() {
	// Google Fonts
	wp_enqueue_style( 'emirates-elementor-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Kufi+Arabic:wght@100..900&display=swap', array(), null );

	// Swiper CSS
	wp_enqueue_style( 'swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', array(), '11.0.0' );

	// Theme style.css
	wp_enqueue_style( 'emirates-elementor-style', get_stylesheet_uri(), array( 'swiper-css' ), '1.0.0' );

	// Swiper JS
	wp_enqueue_script( 'swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), '11.0.0', true );

	// Theme script.js
	wp_enqueue_script( 'emirates-elementor-script', get_template_directory_uri() . '/js/script.js', array( 'swiper-js' ), '1.0.0', true );
}
add_action( 'wp_enqueue_scripts', 'emirates_elementor_scripts' );

/**
 * Load Elementor Custom Widgets
 */
if ( did_action( 'elementor/loaded' ) || isset( $_GET['elementor-preview'] ) ) {
	require_once get_template_directory() . '/inc/elementor-widgets.php';
} else {
	add_action( 'elementor/init', function() {
		require_once get_template_directory() . '/inc/elementor-widgets.php';
	});
}
