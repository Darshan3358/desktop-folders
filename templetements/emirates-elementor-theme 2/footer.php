<?php
/**
 * The template for displaying the footer
 *
 * Contains the closing of the main container and all content after.
 *
 * @package Emirates_Logistics
 */
?>

</main>

<footer class="footer">
    <div class="container">
        <div class="logo-wrapper">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="footer-logo">
                <img src="https://emirateslogistics.com/wp-content/uploads/2025/02/logo.svg" alt="<?php bloginfo( 'name' ); ?>" width="275" height="75">
            </a>
        </div>
        
        <div class="sharaf-brand">
            <h5 class="h5">Member of Sharaf Group</h5>
        </div>
        
        <div class="fItems-wrapper">
            <div class="fItem">
                <h6 class="h6 toggle-btn">About Us</h6>
                <ul class="fLinkWrapper">
                    <li><a href="#" class="w-uline">Discover Us</a></li>
                    <li><a href="#" class="w-uline">Global Footprint</a></li>
                    <li><a href="#" class="w-uline">Industry Verticals</a></li>
                    <li><a href="#" class="w-uline">Tech-Enabled Logistics</a></li>
                </ul>
            </div>
            
            <div class="fItem">
                <h6 class="h6 toggle-btn">Solution & Products</h6>
                <ul class="fLinkWrapper">
                    <li><a href="#" class="w-uline">Air & Ocean</a></li>
                    <li><a href="#" class="w-uline">Supply Chain Solutions</a></li>
                    <li><a href="#" class="w-uline">Road</a></li>
                    <li><a href="#" class="w-uline">Relocations</a></li>
                </ul>
            </div>
            
            <div class="fItem">
                <h6 class="h6 toggle-btn">Corporate Sustainability</h6>
                <ul class="fLinkWrapper">
                    <li><a href="#" class="w-uline">Our Group Impact</a></li>
                    <li><a href="#" class="w-uline">HSE Performance & Commitments</a></li>
                    <li><a href="#" class="w-uline">Our Success Stories</a></li>
                    <li><a href="#" class="w-uline">Our Commitment</a></li>
                </ul>
            </div>
            
            <div class="fItem">
                <h6 class="h6 toggle-btn">Quick Links</h6>
                <ul class="fLinkWrapper">
                    <li><a href="#" target="_blank" class="w-uline">Work With Us</a></li>
                    <li><a href="#" class="w-uline">E-book Login</a></li>
                </ul>
            </div>
            
            <div class="fItem">
                <h6 class="h6 toggle-btn">Contact Details</h6>
                <ul class="fLinkWrapper">
                    <li><a href="tel:+97143377177" class="w-uline">+971 4 337 7177</a></li>
                    <li><a href="mailto:info@emirateslogistics.com" class="w-uline">info@emirateslogistics.com</a></li>
                    <li><span style="font-size: 0.9rem; color: rgba(255, 255, 255, 0.7); line-height: 1.4; display: block;">2nd Floor, New Sharaf Building Next to Burjuman Metro Station - Khalid Bin Al Waleed Rd - Umm Hurair 1 - Dubai - United Arab Emirates</span></li>
                    <li>
                        <a href="#" target="_blank">
                            <img src="https://emirateslogistics.com/wp-content/themes/emirates/assets/svg/linkedin-btn.svg" width="255" height="57" alt="Linkedin">
                        </a>
                    </li>
                </ul>
            </div>
        </div>
        
        <div class="sharaf-detail">
            <div class="content">
                <h6 class="h6">Connect With Sharaf Group</h6>
            </div>
            <ul class="theme-social">
                <li class="theme-social__item">
                    <a href="#" class="theme-social__link" target="_blank">
                        <img src="https://emirateslogistics.com/wp-content/uploads/2025/05/facebook.svg" width="14" height="14" alt="Facebook">
                    </a>
                </li>
                <li class="theme-social__item">
                    <a href="#" class="theme-social__link" target="_blank">
                        <img src="https://emirateslogistics.com/wp-content/uploads/2025/05/linked.svg" width="14" height="14" alt="LinkedIn">
                    </a>
                </li>
            </ul>
        </div>
        
        <div class="footer-bottom">
            <div class="left-wrapper">
                <p class="p sm-font">© <?php echo date('Y'); ?> <a class="w-uline" href="<?php echo esc_url( home_url( '/' ) ); ?>">Emirates Logistics</a>, Dubai. Elementor-ready layout.</p>
            </div>
            <div class="right-wrapper">
                <p class="p sm-font">Member of Sharaf Group</p>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
