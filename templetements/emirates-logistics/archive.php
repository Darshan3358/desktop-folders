<?php
/**
 * The template for displaying archive pages
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();
?>

<div class="container" style="padding: 120px 15px;">
    <header class="page-header" style="margin-bottom: 50px;">
        <?php
        the_archive_title( '<h1 class="page-title h2">', '</h1>' );
        the_archive_description( '<div class="archive-description p">', '</div>' );
        ?>
    </header>

    <div class="custom-row">
        <div class="col_12 col_lg_8">
            <?php if ( have_posts() ) : ?>
                <div class="blog-grid" style="display: grid; grid-template-columns: 1fr; gap: 30px;">
                    <?php
                    while ( have_posts() ) :
                        the_post();
                        ?>
                        <article id="post-<?php the_ID(); ?>" <?php post_class('archive-item'); ?>>
                            <?php if ( has_post_thumbnail() ) : ?>
                                <div class="post-thumbnail" style="margin-bottom: 15px; border-radius: 8px; overflow: hidden;">
                                    <a href="<?php the_permalink(); ?>">
                                        <?php the_post_thumbnail('tech-thumb'); ?>
                                    </a>
                                </div>
                            <?php endif; ?>
                            <h3 class="h4"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                            <div class="entry-meta p sm-font" style="color: #666; margin: 10px 0;">
                                <?php echo get_the_date(); ?>
                            </div>
                            <div class="entry-excerpt p">
                                <?php the_excerpt(); ?>
                            </div>
                        </article>
                        <?php
                    endwhile;
                    ?>
                </div>

                <?php
                the_posts_navigation( array(
                    'prev_text' => __( '← Older posts', 'emirates-logistics' ),
                    'next_text' => __( 'Newer posts →', 'emirates-logistics' ),
                ) );
                ?>
            <?php else : ?>
                <?php get_template_part( 'template-parts/content', 'none' ); ?>
            <?php endif; ?>
        </div>
        
        <div class="col_12 col_lg_4">
            <?php get_sidebar(); ?>
        </div>
    </div>
</div>

<?php
get_footer();
