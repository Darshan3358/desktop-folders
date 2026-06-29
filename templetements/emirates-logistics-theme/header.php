<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Mobile Landscape Warning -->
<div id="portrait-warning" class="alert-warnning" style="display: none">
    <p>For an optimal experience please rotate your device</p>
</div>

<!-- Loader -->
<div class="loader-first">
    <div class="inner-wrapper">
        <img src="https://emirateslogistics.com/wp-content/themes/emirates/assets/svg/full-loader.svg" alt="Loading...">
    </div>
    <div class="blue-patch"></div>
</div>

<header class="header">
    <div class="container">
        <div class="header__wrapper">
            <div class="brand-logo">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand-logo__anchor">
                    <img src="https://emirateslogistics.com/wp-content/uploads/2025/02/logo.svg" alt="<?php bloginfo( 'name' ); ?>" width="275" height="75">
                </a>
            </div>
            
            <div class="navigation-wrapper">
                <div class="upper-menu">
                    <ul class="menu">
                        <li class="menu__menuitem">
                            <a href="#" target="_self" title="E-Book Login" class="menu__menuitem--menulink">E-Book Login</a>
                        </li>
                    </ul>
                </div>
                
                <div class="bottom-menu">
                    <nav class="navigation">
                        <?php
                        wp_nav_menu(
                            array(
                                'theme_location' => 'menu-primary',
                                'menu_id'        => 'menu-menu',
                                'container'      => false,
                                'menu_class'     => 'menu',
                                'fallback_cb'    => 'emirates_logistics_default_menu',
                            )
                        );
                        
                        // Default menu structure fallback if no menu is set up in WordPress admin
                        function emirates_logistics_default_menu() {
                            ?>
                            <ul id="menu-menu" class="menu">
                                <li class="menu__menuitem"><a href="#" class="menu__menuitem--menulink">Discover Us</a></li>
                                <li class="menu__menuitem has-child">
                                    <a href="#" class="menu__menuitem--menulink">Solutions & Products</a>
                                    <span class="mobileToggle"></span>
                                    <div class="mega-menu">
                                        <div class="left-menu">
                                            <h4 class="h4">Solutions & Products</h4>
                                            <p class="p">Streamline your logistics operations with our innovative products solutions.</p>
                                        </div>
                                        <div class="right-menu">
                                            <ul>
                                                <li><a href="#">Air & Ocean<span class="icon"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></li>
                                                <li><a href="#">Supply Chain Solutions<span class="icon"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></li>
                                                <li><a href="#">Road<span class="icon"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></li>
                                                <li><a href="#">Relocations<span class="icon"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                                <li class="menu__menuitem"><a href="#" class="menu__menuitem--menulink">Industry Verticals</a></li>
                                <li class="menu__menuitem"><a href="#" class="menu__menuitem--menulink">Corporate Sustainability</a></li>
                            </ul>
                            <?php
                        }
                        ?>
                        
                        <div class="btn-wrapper">
                            <a href="#" target="_self" title="Contact Us" class="primary-btn">
                                <div class="content"><span class="title1">Contact Us</span></div>
                                <div class="icon">
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </svg>
                                </div>
                            </a>
                        </div>
                    </nav>
                    
                    <div class="language-serachWrapper">
                        <div class="search-wrapper">
                            <svg width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M26.1349 23.8081L21.3148 19.0233C23.1858 16.6887 24.0919 13.7253 23.8467 10.7426C23.6016 7.75994 22.2238 4.98461 19.9968 2.9873C17.7697 0.989992 14.8626 -0.0774791 11.8732 0.00438298C8.88384 0.086245 6.03942 1.31122 3.92482 3.42742C1.81022 5.54362 0.58618 8.39021 0.50438 11.3818C0.42258 14.3735 1.48924 17.2828 3.48503 19.5116C5.48083 21.7403 8.25405 23.1191 11.2345 23.3645C14.2149 23.6098 17.176 22.703 19.5089 20.8306L24.29 25.6154C24.4108 25.7373 24.5545 25.834 24.7128 25.9C24.8711 25.966 25.041 26 25.2125 26C25.384 26 25.5538 25.966 25.7121 25.9C25.8705 25.834 26.0141 25.7373 26.1349 25.6154C26.3691 25.373 26.5 25.0489 26.5 24.7118C26.5 24.3746 26.3691 24.0505 26.1349 23.8081ZM12.2202 20.8306C10.4215 20.8306 8.66312 20.2968 7.16752 19.2967C5.67192 18.2966 4.50624 16.8752 3.81789 15.2121C3.12955 13.549 2.94944 11.719 3.30036 9.95349C3.65128 8.18797 4.51745 6.56624 5.78935 5.29337C7.06126 4.02051 8.68176 3.15367 10.4459 2.80249C12.2101 2.4513 14.0387 2.63154 15.7006 3.32041C17.3624 4.00929 18.7828 5.17585 19.7821 6.67258C20.7814 8.16932 21.3148 9.929 21.3148 11.7291C21.3148 14.143 20.3566 16.458 18.6511 18.1648C16.9455 19.8717 14.6322 20.8306 12.2202 20.8306Z" fill="#1C1C1C"/>
                            </svg>
                        </div>
                        
                        <div class="search-popup">
                            <form role="search" method="get" id="searchform" class="searchform" action="<?php echo esc_url( home_url( '/' ) ); ?>">
                                <h3 class="h3">SEARCH the site</h3>
                                <div class="form-group">
                                    <input name="s" id="s" type="text" class="form-control" placeholder="Enter what are you looking for...">
                                </div>
                                <p class="p">Hit Enter to search or ESC to close</p>
                                <div class="cross-icon">
                                    <img src="https://emirateslogistics.com/wp-content/themes/emirates/assets/svg/cross-icon.svg" width="21" height="21" alt="Close">
                                </div>
                            </form>
                        </div>
                        
                        <a href="#" target="_self" class="primary-btn visible-xs-btn">
                            <div class="content"><span class="title1">Contact Us</span></div>
                            <div class="icon">
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
                                </svg>
                            </div>
                        </a>
                        
                        <div class="header__language">
                            <a href="#" class="arabic-lang">عربي</a>
                        </div>
                    </div>
                </div>
                
                <div id="toggle" class="nav-button"></div>
            </div>
        </div>
    </div>
</header>

<main>
