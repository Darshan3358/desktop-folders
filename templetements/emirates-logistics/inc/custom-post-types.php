<?php
/**
 * Register Custom Post Types
 *
 * @package Emirates_Logistics
 */

function emirates_logistics_register_post_types() {
    // News CPT
    $labels = array(
        'name'               => _x('News', 'post type general name', 'emirates-logistics'),
        'singular_name'      => _x('News Item', 'post type singular name', 'emirates-logistics'),
        'menu_name'          => _x('News', 'admin menu', 'emirates-logistics'),
        'name_admin_bar'     => _x('News Item', 'add new on admin bar', 'emirates-logistics'),
        'add_new'            => _x('Add New', 'news', 'emirates-logistics'),
        'add_new_item'       => __('Add New News Item', 'emirates-logistics'),
        'new_item'           => __('New News Item', 'emirates-logistics'),
        'edit_item'          => __('Edit News Item', 'emirates-logistics'),
        'view_item'          => __('View News Item', 'emirates-logistics'),
        'all_items'          => __('All News', 'emirates-logistics'),
        'search_items'       => __('Search News', 'emirates-logistics'),
        'not_found'          => __('No news found.', 'emirates-logistics'),
        'not_found_in_trash' => __('No news found in Trash.', 'emirates-logistics')
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array('slug' => 'news'),
        'capability_type'    => 'post',
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => 5,
        'menu_icon'          => 'dashicons-megaphone',
        'supports'           => array('title', 'editor', 'thumbnail', 'excerpt', 'revisions'),
        'show_in_rest'       => true
    );

    register_post_type('news', $args);
}
add_action('init', 'emirates_logistics_register_post_types');
