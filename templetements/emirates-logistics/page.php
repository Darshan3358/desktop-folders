<?php
/**
 * The template for displaying all pages
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();

$is_elementor = false;
if ( did_action( 'elementor/loaded' ) ) {
    $is_elementor = \Elementor\Plugin::$instance->db->is_built_with_elementor( get_the_ID() );
}

if ( $is_elementor ) {
    while ( have_posts() ) :
        the_post();
        the_content();
    endwhile;
} else {
    ?>
    <div class="container" style="padding: 120px 15px;">
        <div class="custom-row">
            <div class="col_12">
                <?php
                while ( have_posts() ) :
                    the_post();
                    ?>
                    <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                        <header class="entry-header">
                            <h1 class="entry-title h1" style="margin-bottom: 30px;"><?php the_title(); ?></h1>
                        </header>

                        <div class="entry-content p" style="line-height: 1.8;">
                            <?php
                            the_content();

                            wp_link_pages( array(
                                'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'emirates-logistics' ),
                                'after'  => '</div>',
                            ) );
                            ?>
                        </div>
                    </article>
                    <?php
                    if ( comments_open() || get_comments_number() ) :
                        comments_template();
                    endif;
                endwhile;
                ?>
            </div>
        </div>
    </div>
    <?php
}

get_footer();
