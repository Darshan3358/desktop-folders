<?php
/**
 * AJAX Handlers for asynchronous requests
 *
 * @package Emirates_Logistics
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Load more news handler
 */
function emirates_logistics_load_more_news() {
    check_ajax_referer('emirates_nonce', 'nonce');
    
    $paged = isset($_POST['page']) ? intval($_POST['page']) : 1;
    
    $query = new WP_Query(array(
        'post_type'      => 'news',
        'posts_per_page' => 3,
        'paged'          => $paged,
        'post_status'    => 'publish'
    ));
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            ?>
            <div class="swiper-slide">
                <div class="latest-updateCard">
                    <div class="img-wrapper">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('news-thumb'); ?>
                        <?php else : ?>
                            <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" width="420" height="360" alt="Latest">
                        <?php endif; ?>
                    </div>
                    <div class="content-wrapper">
                        <h6 class="h6 line-clamp-2"><?php the_title(); ?></h6>
                        <p class="p sm-font"><?php echo get_the_date(); ?></p>
                        <a href="<?php the_permalink(); ?>" class="primary-btn">
                            <div class="content">
                                <span class="title1"><?php _e('Read more', 'emirates-logistics'); ?></span>
                            </div>
                            <div class="icon">
                                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" class="svg-convert" alt="arrow">
                            </div>
                        </a>
                    </div>
                </div>
            </div>
            <?php
        }
        wp_reset_postdata();
    }
    
    wp_die();
}
add_action('wp_ajax_load_more_news', 'emirates_logistics_load_more_news');
add_action('wp_ajax_nopriv_load_more_news', 'emirates_logistics_load_more_news');
