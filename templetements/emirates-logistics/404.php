<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */

get_header();
?>

<div class="container" style="padding: 150px 15px; text-align: center;">
    <h1 class="h1" style="font-size: 80px; color: #000D55; margin-bottom: 20px;">404</h1>
    <h2 class="h3" style="margin-bottom: 30px;"><?php esc_html_e( 'Page Not Found', 'emirates-logistics' ); ?></h2>
    <p class="p" style="max-width: 600px; margin: 0 auto 40px;">
        <?php esc_html_e( 'It looks like nothing was found at this location. Maybe try a search?', 'emirates-logistics' ); ?>
    </p>
    
    <div style="max-width: 400px; margin: 0 auto 50px;">
        <?php get_search_form(); ?>
    </div>
    
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="primary-btn" style="display: inline-flex;">
        <div class="content">
            <span class="title1"><?php esc_html_e( 'Back to Homepage', 'emirates-logistics' ); ?></span>
        </div>
        <div class="icon">
            <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/primary-right.svg" class="svg-convert" alt="arrow">
        </div>
    </a>
</div>

<?php
get_footer();
