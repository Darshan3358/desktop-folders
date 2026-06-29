<?php
/**
 * The template for displaying the front page
 *
 * This file renders the homepage content. Since the theme is fully 
 * integrated with Elementor, we call the standard loop and content 
 * function so that the Elementor layout can load natively.
 *
 * @package Emirates_Logistics
 */

get_header();
?>

<div class="homepage-elementor-content">
    <?php
    while ( have_posts() ) :
        the_post();

        the_content();

    endwhile; // End of the loop.
    ?>
</div>

<?php
get_footer();
