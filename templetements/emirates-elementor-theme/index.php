<?php
/**
 * The main template file fallback
 *
 * @package Emirates_Logistics
 */

get_header();
?>

<div class="container section">
    <div class="main-content-loop" style="padding-block: 4rem;">
        <?php
        if ( have_posts() ) :
            while ( have_posts() ) :
                the_post();
                ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class(); ?> style="margin-bottom: 3rem;">
                    <header class="entry-header">
                        <?php the_title( '<h2 class="entry-title h3"><a href="' . esc_url( get_permalink() ) . '" rel="bookmark">', '</a></h2>' ); ?>
                    </header>

                    <div class="entry-content p" style="margin-top: 1.5rem; color: #555; line-height: 1.7;">
                        <?php the_content(); ?>
                    </div>
                </article>
                <?php
            endwhile;
            the_posts_navigation();
        else :
            ?>
            <section class="no-results not-found">
                <header class="page-header">
                    <h1 class="page-title h2">Nothing Found</h1>
                </header>
                <div class="page-content p" style="margin-top: 1.5rem;">
                    <p>It seems we can't find what you're looking for. Perhaps searching can help.</p>
                    <?php get_search_form(); ?>
                </div>
            </section>
            <?php
        endif;
        ?>
    </div>
</div>

<?php
get_footer();
