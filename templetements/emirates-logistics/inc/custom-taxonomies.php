<?php
/**
 * Register Custom Taxonomies
 *
 * @package Emirates_Logistics
 */

function emirates_logistics_register_taxonomies() {
    // News Categories Taxonomy
    $labels = array(
        'name'              => _x('News Categories', 'taxonomy general name', 'emirates-logistics'),
        'singular_name'     => _x('News Category', 'taxonomy singular name', 'emirates-logistics'),
        'search_items'      => __('Search News Categories', 'emirates-logistics'),
        'all_items'         => __('All News Categories', 'emirates-logistics'),
        'parent_item'       => __('Parent News Category', 'emirates-logistics'),
        'parent_item_colon' => __('Parent News Category:', 'emirates-logistics'),
        'edit_item'         => __('Edit News Category', 'emirates-logistics'),
        'update_item'       => __('Update News Category', 'emirates-logistics'),
        'add_new_item'      => __('Add New News Category', 'emirates-logistics'),
        'new_item_name'     => __('New News Category Name', 'emirates-logistics'),
        'menu_name'         => __('News Categories', 'emirates-logistics'),
    );

    $args = array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'show_ui'           => true,
        'show_admin_column' => true,
        'query_var'         => true,
        'rewrite'           => array('slug' => 'news-category'),
        'show_in_rest'      => true,
    );

    register_taxonomy('news_category', array('news'), $args);
}
add_action('init', 'emirates_logistics_register_taxonomies', 0);
