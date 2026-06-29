<?php
/**
 * Elementor Compatibility Integration
 *
 * @package Emirates_Logistics
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Register Custom Widget Category
 */
function emirates_logistics_elementor_category($elements_manager) {
    $elements_manager->add_category(
        'emirates-widgets',
        array(
            'title' => esc_html__('Emirates Widgets', 'emirates-logistics'),
            'icon'  => 'fa fa-plug',
        )
    );
}
add_action('elementor/elements/categories_registered', 'emirates_logistics_elementor_category');

/**
 * Register Custom Widgets
 */
function emirates_logistics_register_elementor_widgets($widgets_manager) {
    $widgets = array(
        'hero-slider',
        'solutions-products',
        'tech-logistics',
        'news-stories',
        'global-footprint',
        'contact-form'
    );

    foreach ($widgets as $widget) {
        $filepath = get_template_directory() . '/elementor/widgets/' . $widget . '.php';
        if (file_exists($filepath)) {
            require_once $filepath;
        }
    }

    // Register widget classes in Elementor
    if (class_exists('\Emirates_Hero_Slider_Widget')) {
        $widgets_manager->register(new \Emirates_Hero_Slider_Widget());
    }
    if (class_exists('\Emirates_Solutions_Products_Widget')) {
        $widgets_manager->register(new \Emirates_Solutions_Products_Widget());
    }
    if (class_exists('\Emirates_Tech_Logistics_Widget')) {
        $widgets_manager->register(new \Emirates_Tech_Logistics_Widget());
    }
    if (class_exists('\Emirates_News_Stories_Widget')) {
        $widgets_manager->register(new \Emirates_News_Stories_Widget());
    }
    if (class_exists('\Emirates_Global_Footprint_Widget')) {
        $widgets_manager->register(new \Emirates_Global_Footprint_Widget());
    }
    if (class_exists('\Emirates_Contact_Form_Widget')) {
        $widgets_manager->register(new \Emirates_Contact_Form_Widget());
    }
}
add_action('elementor/widgets/register', 'emirates_logistics_register_elementor_widgets');
