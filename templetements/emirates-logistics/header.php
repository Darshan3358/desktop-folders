<?php
/**
 * The header for Emirates Logistics theme
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?> class="homepage">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=2">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="format-detection" content="telephone=no">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    
    <?php wp_head(); ?>
    <script>window.$ = window.jQuery || window.$;</script>
    
    <style>
        .alert-warnning {
            position: fixed;
            top: 0;
            left: 0;
            z-index: 999999;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            font-size: 20px;
            text-transform: uppercase;
            text-align: center;
            line-height: 1.5em;
            font-weight: 500;
            color: #fff;
            background: #000;
            overflow: hidden;
        }
        .alert-warnning p {
            position: absolute;
            left: 50%;
            top: 50%;
            font-size: 18px;
            transform: translate(-50%, -50%);
            color: #fff;
        }
    </style>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Mobile Landscape Warning -->
<div id="portrait-warning" class="alert-warnning" style="display: none">
    <p><?php _e('For an optimal experience please', 'emirates-logistics'); ?><br></p>
</div>

<header class="header" id="masthead" role="banner">
    <div class="container">
        <div class="header__wrapper">
            <!-- Logo -->
            <div class="brand-logo">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="brand-logo__anchor" rel="home">
                    <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/images/logo.svg" 
                         alt="<?php bloginfo('name'); ?>" 
                         width="275" 
                         height="75">
                </a>
            </div>
            
            <!-- Navigation -->
            <div class="navigation-wrapper">
                <!-- Upper Menu -->
                <div class="upper-menu">
                    <?php if (has_nav_menu('upper')): ?>
                        <?php
                        wp_nav_menu(array(
                            'theme_location' => 'upper',
                            'menu_class'     => 'menu',
                            'container'      => false,
                            'depth'          => 1,
                            'fallback_cb'    => false,
                        ));
                        ?>
                    <?php else: ?>
                        <ul class="menu">
                            <li class="menu__menuitem">
                                <a href="#" target="_self" class="menu__menuitem--menulink">E-Book Login</a>
                            </li>
                        </ul>
                    <?php endif; ?>
                </div>
                
                <!-- Bottom Menu -->
                <div class="bottom-menu">
                    <nav class="navigation" id="site-navigation" role="navigation">
                        <?php if (has_nav_menu('primary')): ?>
                            <?php
                            wp_nav_menu(array(
                                'theme_location' => 'primary',
                                'menu_id'        => 'menu-menu',
                                'menu_class'     => 'menu',
                                'container'      => false,
                                'walker'         => new Mega_Menu_Walker(),
                                'fallback_cb'    => false,
                            ));
                            ?>
                        <?php endif; ?>
                        
                        <div class="btn-wrapper">
                            <a href="<?php echo esc_url(home_url('/contact-us/')); ?>" 
                               target="_self" 
                               title="<?php _e('Contact Us', 'emirates-logistics'); ?>" 
                               class="primary-btn">
                                <div class="content">
                                    <span class="title1"><?php _e('Contact Us', 'emirates-logistics'); ?></span>
                                </div>
                                <div class="icon">
                                    <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" 
                                         class="svg-convert" 
                                         alt="arrow">
                                </div>
                            </a>
                        </div>
                    </nav>
                    
                    <!-- Language & Search -->
                    <div class="language-serachWrapper">
                        <!-- Search -->
                        <div class="search-wrapper">
                            <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/search.svg" 
                                 class="svg-convert" 
                                 alt="<?php _e('Search', 'emirates-logistics'); ?>">
                        </div>
                        
                        <div class="search-popup">
                            <?php get_search_form(); ?>
                        </div>
                        
                        <!-- Contact Button (Mobile) -->
                        <a href="<?php echo esc_url(home_url('/contact-us/')); ?>" class="primary-btn">
                            <div class="content">
                                <span class="title1"><?php _e('Contact Us', 'emirates-logistics'); ?></span>
                            </div>
                            <div class="icon">
                                <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" 
                                     class="svg-convert" 
                                     alt="arrow">
                            </div>
                        </a>
                        
                        <!-- Language Switcher -->
                        <div class="header__language">
                            <?php if (function_exists('wpml_add_language_selector')): ?>
                                <?php do_action('wpml_add_language_selector'); ?>
                            <?php else: ?>
                                <a href="<?php echo esc_url(home_url('/ar/')); ?>" class="arabic-lang">عربي</a>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
                
                <!-- Mobile Toggle -->
                <div id="toggle" class="nav-button">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Mobile Menu -->
    <div class="mobile-menu">
        <?php if (has_nav_menu('mobile')): ?>
            <?php
            wp_nav_menu(array(
                'theme_location' => 'mobile',
                'menu_class'     => 'mobile-nav',
                'container'      => false,
                'fallback_cb'    => false,
            ));
            ?>
        <?php endif; ?>
    </div>
</header>

<!-- Main Content Wrapper -->
<div id="content" class="site-content">
    <div id="primary" class="content-area">
        <main id="main" class="site-main" role="main">
