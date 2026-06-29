<?php
/**
 * Template part for displaying a message that posts cannot be found
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */
?>

<section class="no-results not-found" style="padding: 40px 0; text-align: center;">
    <header class="page-header">
        <h2 class="page-title h3" style="margin-bottom: 20px;"><?php esc_html_e( 'Nothing Found', 'emirates-logistics' ); ?></h2>
    </header>

    <div class="page-content p">
        <?php if ( is_home() && current_user_can( 'publish_posts' ) ) : ?>
            <p>
                <?php
                printf(
                    wp_kses(
                        /* translators: %s: Link to post editor */
                        __( 'Ready to publish your first post? <a href="%1$s">Get started here</a>.', 'emirates-logistics' ),
                        array(
                            'a' => array(
                                'href' => array(),
                            ),
                        )
                    ),
                    esc_url( admin_url( 'post-new.php' ) )
                );
                ?>
            </p>
        <?php elseif ( is_search() ) : ?>
            <p><?php esc_html_e( 'Sorry, but nothing matched your search terms. Please try again with some different keywords.', 'emirates-logistics' ); ?></p>
            <div style="max-width: 400px; margin: 20px auto 0;">
                <?php get_search_form(); ?>
            </div>
        <?php else : ?>
            <p><?php esc_html_e( 'It seems we can&rsquo;t find what you&rsquo;re looking for. Perhaps searching can help.', 'emirates-logistics' ); ?></p>
            <div style="max-width: 400px; margin: 20px auto 0;">
                <?php get_search_form(); ?>
            </div>
        <?php endif; ?>
    </div>
</section>
