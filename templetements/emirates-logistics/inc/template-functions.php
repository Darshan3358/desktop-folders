<?php
/**
 * Additional features to allow styling of templates
 *
 * @package Emirates_Logistics
 */

/**
 * Add body class for singular pages
 */
function emirates_logistics_body_classes_extra($classes) {
    if (is_singular() && !is_front_page()) {
        $classes[] = 'singular-page';
    }
    return $classes;
}
add_filter('body_class', 'emirates_logistics_body_classes_extra');
