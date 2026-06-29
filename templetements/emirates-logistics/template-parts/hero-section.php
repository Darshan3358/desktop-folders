<!-- Home Hero -->
<section class="home-hero">
    <div class="home-hero__heroSlider">
        <div class="swiper-wrapper">

            <!-- Slide 1 -->
            <div class="swiper-slide">
                <div class="home-hero__heroImage">
                    <picture>
                        <source media="(min-width:576px)" srcset="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" class="lazy-img" width="1920" height="886">
                        <img data-src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" class="lazy-img" width="480" height="550" alt="hero-img">
                    </picture>
                </div>
                <div class="home-hero__contentWrapper">
                    <h3 class="h3"><?php _e('Supply chain', 'emirates-logistics'); ?></h3>
                    <h1 class="h1 xl-font">
                        <span class="line-clamp-1"><?php _e('Excellence', 'emirates-logistics'); ?></span>
                    </h1>
                    <div class="inner-content">
                        <h3 class="h3"><?php _e('connecting you to the world', 'emirates-logistics'); ?></h3>
                        <p class="p"><?php _e('For over two decades, we have been delivering world-class integrated supply chain and long-term sustainable logistics solutions to our clients across the globe.', 'emirates-logistics'); ?></p>
                        <a href="<?php echo esc_url(home_url('/discover-us/')); ?>" target="_self" class="primary-btn">
                            <div class="content">
                                <span class="title1"><?php _e('Learn More', 'emirates-logistics'); ?></span>
                            </div>
                            <div class="icon">
                                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" class="svg-convert" alt="arrow">
                            </div>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Slide 2 -->
            <div class="swiper-slide">
                <div class="home-hero__heroImage">
                    <picture>
                        <source media="(min-width:576px)" srcset="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" class="lazy-img" width="1920" height="886">
                        <img data-src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/default-hero.jpg" class="lazy-img" width="480" height="550" alt="hero-img">
                    </picture>
                </div>
                <div class="home-hero__contentWrapper">
                    <h3 class="h3"><?php _e('Sustainable', 'emirates-logistics'); ?></h3>
                    <h1 class="h1 xl-font">
                        <span class="line-clamp-1"><?php _e('Logistics', 'emirates-logistics'); ?></span>
                    </h1>
                    <div class="inner-content">
                        <h3 class="h3"><?php _e('for a greener tomorrow', 'emirates-logistics'); ?></h3>
                        <p class="p"><?php _e('For over two decades, we have been delivering world-class integrated supply chain and long-term sustainable logistics solutions to our clients across the globe.', 'emirates-logistics'); ?></p>
                        <a href="<?php echo esc_url(home_url('/discover-us/')); ?>" target="_self" class="primary-btn">
                            <div class="content">
                                <span class="title1"><?php _e('Learn More', 'emirates-logistics'); ?></span>
                            </div>
                            <div class="icon">
                                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" class="svg-convert" alt="arrow">
                            </div>
                        </a>
                    </div>
                </div>
            </div>

        </div>
        <div class="swiper-pagination generic-pagination"></div>
    </div>
</section>
