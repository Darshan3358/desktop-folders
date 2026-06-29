<?php
/**
 * The footer for Emirates Logistics theme
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */
?>
        </main><!-- #main -->
    </div><!-- #primary -->
</div><!-- #content -->

<footer class="footer" id="colophon" role="contentinfo">
    <div class="container">
        <!-- Footer Logo -->
        <div class="logo-wrapper">
            <a href="<?php echo esc_url(home_url('/')); ?>" class="footer-logo">
                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/logo.svg" 
                     alt="<?php bloginfo('name'); ?>" 
                     width="275" 
                     height="75">
            </a>
        </div>
        
        <!-- Sharaf Brand -->
        <div class="sharaf-brand">
            <h5 class="h5"><?php _e('Member of Sharaf Group', 'emirates-logistics'); ?></h5>
        </div>
        
        <!-- Footer Widgets -->
        <div class="fItems-wrapper">
            <?php if (is_active_sidebar('footer-1')): ?>
                <?php dynamic_sidebar('footer-1'); ?>
            <?php else: ?>
                <!-- Default Footer Column 1: About Us -->
                <div class="fItem">
                    <h6 class="h6 toggle-btn"><?php _e('About Us', 'emirates-logistics'); ?></h6>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'footer',
                        'menu_class'     => 'fLinkWrapper',
                        'container'      => false,
                        'depth'          => 1,
                        'fallback_cb'    => function() {
                            ?>
                            <ul class="fLinkWrapper">
                                <li><a href="<?php echo esc_url(home_url('/discover-us/')); ?>" class="w-uline"><?php _e('Discover Us', 'emirates-logistics'); ?></a></li>
                                <li><a href="<?php echo esc_url(home_url('/discover-us/#global-footprints')); ?>" class="w-uline"><?php _e('Global Footprint', 'emirates-logistics'); ?></a></li>
                                <li><a href="<?php echo esc_url(home_url('/industry-verticals/')); ?>" class="w-uline"><?php _e('Industry Verticals', 'emirates-logistics'); ?></a></li>
                                <li><a href="<?php echo esc_url(home_url('/tech-enabled-logistics/')); ?>" class="w-uline"><?php _e('Tech-Enabled Logistics', 'emirates-logistics'); ?></a></li>
                            </ul>
                            <?php
                        },
                    ));
                    ?>
                </div>
                
                <!-- Default Footer Column 2: Solutions -->
                <div class="fItem">
                    <h6 class="h6 toggle-btn"><?php _e('Solution & Products', 'emirates-logistics'); ?></h6>
                    <ul class="fLinkWrapper">
                        <li><a href="<?php echo esc_url(home_url('/solution-product/air-ocean/')); ?>" class="w-uline"><?php _e('Air & Ocean', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/solution-product/supply-chain-solutions/')); ?>" class="w-uline"><?php _e('Supply Chain Solutions', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/solution-product/road/')); ?>" class="w-uline"><?php _e('Road', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/solution-product/relocations/')); ?>" class="w-uline"><?php _e('Relocations', 'emirates-logistics'); ?></a></li>
                    </ul>
                </div>
                
                <!-- Default Footer Column 3: Sustainability -->
                <div class="fItem">
                    <h6 class="h6 toggle-btn"><?php _e('Corporate Sustainability', 'emirates-logistics'); ?></h6>
                    <ul class="fLinkWrapper">
                        <li><a href="<?php echo esc_url(home_url('/corporate-sustainability/#impact')); ?>" class="w-uline"><?php _e('Our Group Impact', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/corporate-sustainability/#performance')); ?>" class="w-uline"><?php _e('HSE Performance & Commitments', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/corporate-sustainability/#stories')); ?>" class="w-uline"><?php _e('Our Success Stories', 'emirates-logistics'); ?></a></li>
                        <li><a href="<?php echo esc_url(home_url('/corporate-sustainability/#commitment')); ?>" class="w-uline"><?php _e('Our Commitment', 'emirates-logistics'); ?></a></li>
                    </ul>
                </div>
                
                <!-- Default Footer Column 4: Quick Links -->
                <div class="fItem">
                    <h6 class="h6 toggle-btn"><?php _e('Quick Links', 'emirates-logistics'); ?></h6>
                    <ul class="fLinkWrapper">
                        <li><a href="#" target="_blank" class="w-uline"><?php _e('Work With Us', 'emirates-logistics'); ?></a></li>
                        <li><a href="#" class="w-uline"><?php _e('E-book Login', 'emirates-logistics'); ?></a></li>
                    </ul>
                </div>
                
                <!-- Default Footer Column 5: Contact -->
                <div class="fItem">
                    <h6 class="h6 toggle-btn"><?php _e('Contact Details', 'emirates-logistics'); ?></h6>
                    <ul class="fLinkWrapper">
                        <li><a href="tel:+97143377177" class="w-uline">+971 4 337 7177</a></li>
                        <li><a href="mailto:info@emirateslogistics.com" class="w-uline">info@emirateslogistics.com</a></li>
                        <li>
                            <a href="https://maps.app.goo.gl/zoVWxkjgmvkjb8rX6" target="_blank" class="w-uline">
                                <?php _e('2nd Floor, New Sharaf Building Next to Burjuman Metro Station - Khalid Bin Al Waleed Rd - Umm Hurair 1 - Dubai - United Arab Emirates', 'emirates-logistics'); ?>
                            </a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/company/emirates-logistics-l-l-c-uae/" target="_blank">
                                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/linkedin-btn.svg" 
                                     width="255" 
                                     height="57" 
                                     alt="LinkedIn">
                            </a>
                        </li>
                    </ul>
                </div>
            <?php endif; ?>
        </div>
        
        <!-- Social Links -->
        <div class="sharaf-detail">
            <div class="content">
                <h6 class="h6"><?php _e('Connect With Sharaf Group', 'emirates-logistics'); ?></h6>
                <ul class="theme-social transparent">
                    <?php
                    $social_links = array(
                        'facebook' => get_theme_mod('facebook_url', '#'),
                        'linkedin' => get_theme_mod('linkedin_url', '#'),
                        'twitter' => get_theme_mod('twitter_url', '#'),
                        'instagram' => get_theme_mod('instagram_url', '#'),
                    );
                    
                    foreach ($social_links as $platform => $url):
                        if ($url && $url != '#'):
                    ?>
                        <li class="theme-social__item">
                            <a href="<?php echo esc_url($url); ?>" class="theme-social__link" target="_blank" rel="noopener noreferrer">
                                <img class="svg-convert" 
                                     src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/<?php echo $platform; ?>.svg" 
                                     width="14" 
                                     height="14" 
                                     alt="<?php echo ucfirst($platform); ?>">
                            </a>
                        </li>
                    <?php 
                        endif;
                    endforeach; 
                    ?>
                </ul>
            </div>
        </div>
        
        <!-- Footer Bottom -->
        <div class="footer-bottom">
            <div class="left-wrapper">
                <p class="p sm-font">
                    &copy; <?php echo date('Y'); ?> 
                    <a class="w-uline" href="<?php echo esc_url(home_url('/')); ?>"><?php bloginfo('name'); ?></a>, 
                    <?php _e('Dubai Website by', 'emirates-logistics'); ?> 
                    <a href="https://digitalgravity.ae/" target="_blank">Digital Gravity</a>
                </p>
            </div>
            
            <div class="right-wrapper">
                <?php if (has_nav_menu('footer-bottom')): ?>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'footer-bottom',
                        'menu_class'     => 'footer-links',
                        'container'      => false,
                        'depth'          => 1,
                        'fallback_cb'    => false,
                    ));
                    ?>
                <?php endif; ?>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>

</body>
</html>
