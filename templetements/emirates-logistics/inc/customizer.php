<?php
/**
 * Emirates Logistics Theme Customizer
 *
 * @package Emirates_Logistics
 */

function emirates_logistics_customize_register($wp_customize) {
    // Add Social section
    $wp_customize->add_section('emirates_social_section', array(
        'title'    => __('Social Links', 'emirates-logistics'),
        'priority' => 30,
    ));

    $socials = array('facebook_url' => 'Facebook URL', 'linkedin_url' => 'LinkedIn URL', 'twitter_url' => 'Twitter URL', 'instagram_url' => 'Instagram URL');
    foreach ($socials as $id => $label) {
        $wp_customize->add_setting($id, array(
            'default'           => '#',
            'sanitize_callback' => 'esc_url_raw',
        ));
        $wp_customize->add_control($id, array(
            'label'    => __($label, 'emirates-logistics'),
            'section'  => 'emirates_social_section',
            'type'     => 'url',
        ));
    }
}
add_action('customize_register', 'emirates_logistics_customize_register');

/**
 * Render customizer preview script
 */
function emirates_logistics_customize_preview_init() {
    wp_enqueue_script('emirates-customizer-preview', EMIRATES_LOGISTICS_ASSETS . '/js/customizer.js', array('customize-preview'), EMIRATES_LOGISTICS_VERSION, true);
}
add_action('customize_preview_init', 'emirates_logistics_customize_preview_init');
