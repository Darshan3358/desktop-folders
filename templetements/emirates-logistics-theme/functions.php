<?php
/**
 * Emirates Logistics Theme functions and definitions
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'emirates_logistics_setup' ) ) :
	/**
	 * Sets up theme defaults and registers support for various WordPress features.
	 */
	function emirates_logistics_setup() {
		// Add default posts and comments RSS feed links to head.
		add_theme_support( 'automatic-feed-links' );

		/*
		 * Let WordPress manage the document title.
		 * By adding theme support, we declare that this theme does not use a
		 * hard-coded <title> tag in the document head, and WordPress will
		 * provide it for us.
		 */
		add_theme_support( 'title-tag' );

		/*
		 * Enable support for Post Thumbnails on posts and pages.
		 *
		 * @link https://developer.wordpress.org/themes/functionality/featured-images-post-thumbnails/
		 */
		add_theme_support( 'post-thumbnails' );

		// This theme uses wp_nav_menu() in one location.
		register_nav_menus(
			array(
				'menu-primary' => esc_html__( 'Primary Menu', 'emirates-logistics' ),
			)
		);

		/*
		 * Switch default core markup for search form, comment form, and comments
		 * to output valid HTML5.
		 */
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
add_action( 'after_setup_theme', 'emirates_logistics_setup' );

/**
 * Enqueue scripts and styles.
 */
function emirates_logistics_scripts() {
	// Enqueue Google Fonts
	wp_enqueue_style( 'emirates-logistics-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Kufi+Arabic:wght@100..900&display=swap', array(), null );

	// Enqueue Swiper.js CSS from CDN
	wp_enqueue_style( 'swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', array(), '11.0.0' );

	// Enqueue Theme main stylesheet
	wp_enqueue_style( 'emirates-logistics-style', get_stylesheet_uri(), array( 'swiper-css' ), '1.0.0' );

	// Enqueue Swiper.js JS from CDN
	wp_enqueue_script( 'swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), '11.0.0', true );

	// Enqueue Theme main script
	wp_enqueue_script( 'emirates-logistics-script', get_template_directory_uri() . '/js/script.js', array( 'swiper-js' ), '1.0.0', true );
}
add_action( 'wp_enqueue_scripts', 'emirates_logistics_scripts' );
