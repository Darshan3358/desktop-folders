<?php
/**
 * Solutions Products Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_Solutions_Products_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_solutions_products';
    }

    public function get_title() {
        return esc_html__( 'Emirates Solutions Products', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-tabs';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_solutions',
            array(
                'label' => esc_html__( 'Solutions Products', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $repeater = new \Elementor\Repeater();
        
        $repeater->add_control(
            'product_tab_title',
            array(
                'label'   => esc_html__( 'Tab Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => '1. Air & Ocean',
            )
        );

        $repeater->add_control(
            'product_title',
            array(
                'label'   => esc_html__( 'Content Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => 'Guiding & Moving Freight Across The Globe',
            )
        );

        $repeater->add_control(
            'product_desc',
            array(
                'label'   => esc_html__( 'Content Description', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXTAREA,
                'default' => 'With an extensive global presence, we provide fast, reliable, and seamless freight movements...',
            )
        );

        $repeater->add_control(
            'product_link',
            array(
                'label'   => esc_html__( 'Link', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::URL,
                'default' => array( 'url' => '#' ),
            )
        );

        $repeater->add_control(
            'product_image',
            array(
                'label'   => esc_html__( 'Slide Image', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::MEDIA,
                'default' => array(
                    'url' => \Elementor\Utils::get_placeholder_image_src(),
                ),
            )
        );

        $this->add_control(
            'products',
            array(
                'label'   => esc_html__( 'Products List', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::REPEATER,
                'fields'  => $repeater->get_controls(),
                'default' => array(
                    array(
                        'product_tab_title' => '1. Air & Ocean',
                        'product_title'     => 'Guiding & Moving Freight Across The Globe',
                        'product_desc'      => 'With an extensive global presence, we provide fast, reliable, and seamless freight movements across major trade routes, ensuring on-time cargo delivery in a time-sensitive market.',
                    ),
                    array(
                        'product_tab_title' => '2. Supply Chain',
                        'product_title'     => 'Tailored Supply Chain and Fulfillment Solutions',
                        'product_desc'      => 'Committed to setting new standards in reliability and service excellence, we provide tailored supply chain solutions, from warehousing, fulfillment and e-commerce to last mile distribution.',
                    ),
                    array(
                        'product_tab_title' => '3. Road',
                        'product_title'     => 'Cross-Border Road Logistics Across Regions',
                        'product_desc'      => 'Our road transport services across the Middle East, Asia, and Africa ensure secure, timely, and cost-effective deliveries, keeping your goods moving smoothly across borders.',
                    ),
                ),
                'title_field' => '{{{ product_tab_title }}}',
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        if ( empty( $settings['products'] ) ) return;
        ?>
        <section class="solutions-products section">
            <div class="main-wrapper">
                <div class="top-content">
                    <div class="container">
                        <div class="sub-title white-col">
                            <p class="p sm-font bullet-title" style="color: var(--color-white); border-color: var(--color-white);"><?php _e('Solutions & Products', 'emirates-logistics'); ?></p>
                        </div>
                        
                        <div class="solution-contentSlider swiper">
                            <div class="swiper-wrapper">
                                <?php foreach ( $settings['products'] as $product ) : ?>
                                    <div class="swiper-slide">
                                        <h2><?php echo esc_html( $product['product_title'] ); ?></h2>
                                        <p><?php echo esc_html( $product['product_desc'] ); ?></p>
                                        <a href="<?php echo esc_url( $product['product_link']['url'] ); ?>" class="primary-btn">
                                            <div class="content"><span class="title1"><?php _e('Learn More', 'emirates-logistics'); ?></span></div>
                                            <div class="icon">
                                                <img src="<?php echo get_template_directory_uri(); ?>/assets/svg/primary-right.svg" class="svg-convert" alt="arrow">
                                            </div>
                                        </a>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                        
                        <div class="bottom-content">
                            <div class="solution-thumbSlider swiper">
                                <div class="swiper-wrapper">
                                    <?php foreach ( $settings['products'] as $product ) : ?>
                                        <div class="swiper-slide">
                                            <h6><?php echo esc_html( $product['product_tab_title'] ); ?></h6>
                                        </div>
                                    <?php endforeach; ?>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="slider-wrapper">
                    <div class="flip-images">
                        <?php foreach ( $settings['products'] as $idx => $product ) : ?>
                            <div class="single-image <?php echo ( $idx === 0 ) ? 'active' : ''; ?>">
                                <img src="<?php echo esc_url( $product['product_image']['url'] ); ?>" alt="<?php echo esc_attr( $product['product_title'] ); ?>">
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
            
            <div class="background-before">
                <?php foreach ( $settings['products'] as $idx => $product ) : ?>
                    <div class="before-color <?php echo ( $idx === 0 ) ? 'active' : ''; ?>"></div>
                <?php endforeach; ?>
            </div>
        </section>
        <?php
    }
}
