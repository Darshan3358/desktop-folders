<?php
/**
 * The main template file
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();
?>

<div class="container">
    <div class="custom-row">
        <div class="col_12 <?php echo is_active_sidebar('sidebar-1') ? 'col_lg_8' : ''; ?>">
            <?php if (have_posts()): ?>
                <div class="blog-grid">
                    <?php
                    while (have_posts()):
                        the_post();
                        get_template_part('template-parts/content', get_post_type());
                    endwhile;
                    ?>
                </div>
                
                <?php
                the_posts_navigation(array(
                    'prev_text' => __('← Older Posts', 'emirates-logistics'),
                    'next_text' => __('Newer Posts →', 'emirates-logistics'),
                ));
                ?>
            <?php else: ?>
                <?php get_template_part('template-parts/content', 'none'); ?>
            <?php endif; ?>
        </div>
        
        <?php if (is_active_sidebar('sidebar-1')): ?>
            <div class="col_12 col_lg_4">
                <?php get_sidebar(); ?>
            </div>
        <?php endif; ?>
    </div>
</div>

<?php
get_footer();
