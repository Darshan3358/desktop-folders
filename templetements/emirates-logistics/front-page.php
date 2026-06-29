<?php
/**
 * The front page template file
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();

if ( did_action( 'elementor/loaded' ) ) {
    while ( have_posts() ) : the_post();
        the_content();
    endwhile;
} else {
    // Static Fallback sections
    get_template_part('template-parts/hero-section');
    get_template_part('template-parts/about-section');
    get_template_part('template-parts/solutions-section');
    get_template_part('template-parts/sustainability-section');
    get_template_part('template-parts/tech-section');
    get_template_part('template-parts/news-section');
    get_template_part('template-parts/global-footprint');
}

get_footer();
