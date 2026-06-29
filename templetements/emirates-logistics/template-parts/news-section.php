<!-- News & Stories -->
<section class="news-stories section">
    <div class="container">
        <div class="sub-title">
            <p class="p sm-font bullet-title"><?php _e('News & Stories', 'emirates-logistics'); ?></p>
        </div>
    </div>
    <div class="main-wrapper if-not-newsWrapper">
        <div class="latest-update">
            <h2 class="h2"><?php _e('Latest News Updates', 'emirates-logistics'); ?></h2>
            <div class="latest-slider swiper">
                <div class="swiper-wrapper">

                    <?php
                    $news_query = new WP_Query(array(
                        'post_type'      => array('post', 'news'),
                        'posts_per_page' => 5,
                    ));

                    if ($news_query->have_posts()) :
                        while ($news_query->have_posts()) : $news_query->the_post();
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
                        endwhile;
                        wp_reset_postdata();
                    else :
                        // Static Mockup Fallbacks
                        for ($i = 1; $i <= 3; $i++) :
                            ?>
                            <div class="swiper-slide">
                                <div class="latest-updateCard">
                                    <div class="img-wrapper">
                                        <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" width="420" height="360" alt="Latest">
                                    </div>
                                    <div class="content-wrapper">
                                        <h6 class="h6 line-clamp-2"><?php echo $i === 1 ? __('EV Fleet for Luxury Deliveries', 'emirates-logistics') : ($i === 2 ? __('WCA Best Partner Middle East 2025', 'emirates-logistics') : __('Greener Miles Ahead', 'emirates-logistics')); ?></h6>
                                        <p class="p sm-font"><?php echo date('d M Y'); ?></p>
                                        <a href="#" class="primary-btn">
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
                        endfor;
                    endif;
                    ?>

                </div>
            </div>
            <div class="pagination-arrows primary">
                <div class="swiper-button-next"></div>
                <div class="swiper-button-prev"></div>
                <div class="swiper-scrollbar"></div>
            </div>
        </div>
    </div>
</section>
