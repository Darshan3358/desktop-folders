<?php
/**
 * The template for displaying all single posts
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();
?>

<div class="container" style="padding: 120px 15px;">
    <div class="custom-row">
        <div class="col_12 col_lg_8">
            <?php
            while ( have_posts() ) :
                the_post();
                ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                    <header class="entry-header" style="margin-bottom: 30px;">
                        <h1 class="entry-title h2"><?php the_title(); ?></h1>
                        <div class="entry-meta p sm-font" style="color: #666; margin-top: 10px;">
                            <?php echo get_the_date(); ?> | <?php _e('By', 'emirates-logistics'); ?> <?php the_author(); ?>
                        </div>
                    </header>

                    <?php if ( has_post_thumbnail() ) : ?>
                        <div class="post-thumbnail" style="margin-bottom: 30px; border-radius: 8px; overflow: hidden;">
                            <?php the_post_thumbnail('full'); ?>
                        </div>
                    <?php endif; ?>

                    <div class="entry-content p" style="line-height: 1.8;">
                        <?php
                        the_content();
                        ?>
                    </div>
                </article>
                
                <?php
                the_post_navigation( array(
                    'prev_text' => '<span class="nav-subtitle">' . esc_html__( 'Previous:', 'emirates-logistics' ) . '</span> <span class="nav-title">%title</span>',
                    'next_text' => '<span class="nav-subtitle">' . esc_html__( 'Next:', 'emirates-logistics' ) . '</span> <span class="nav-title">%title</span>',
                ) );

                if ( comments_open() || get_comments_number() ) :
                    comments_template();
                endif;
            endwhile;
            ?>
        </div>
        
        <div class="col_12 col_lg_4">
            <?php get_sidebar(); ?>
        </div>
    </div>
</div>

<?php
get_footer();
