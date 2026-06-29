<?php
/**
 * Tech Logistics Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_Tech_Logistics_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_tech_logistics';
    }

    public function get_title() {
        return esc_html__( 'Emirates Tech Logistics', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-gallery-grid';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_tech',
            array(
                'label' => esc_html__( 'Tech Cards', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $this->add_control(
            'subtitle',
            array(
                'label'   => esc_html__( 'Subtitle', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Tech Enabled Logistics', 'emirates-logistics' ),
            )
        );

        $this->add_control(
            'title',
            array(
                'label'   => esc_html__( 'Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Technologies Transforming Logistics & Supply Chain', 'emirates-logistics' ),
            )
        );

        $repeater = new \Elementor\Repeater();
        
        $repeater->add_control(
            'card_title',
            array(
                'label'   => esc_html__( 'Card Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => 'Smart Warehouse Management',
            )
        );

        $repeater->add_control(
            'card_image',
            array(
                'label'   => esc_html__( 'Card Image', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::MEDIA,
                'default' => array(
                    'url' => \Elementor\Utils::get_placeholder_image_src(),
                ),
            )
        );

        $repeater->add_control(
            'card_link',
            array(
                'label'   => esc_html__( 'Card Link', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::URL,
                'default' => array( 'url' => '#' ),
            )
        );

        $this->add_control(
            'cards',
            array(
                'label'   => esc_html__( 'Cards', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::REPEATER,
                'fields'  => $repeater->get_controls(),
                'default' => array(
                    array(
                        'card_title' => 'Smart Warehouse Management',
                    ),
                    array(
                        'card_title' => 'Seamless Integration',
                    ),
                    array(
                        'card_title' => 'Digital Freight Forwarding Solutions',
                    ),
                ),
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        ?>
        <section class="tech-logistics section">
            <div class="container">
                <div class="sub-title white-col">
                    <p class="p sm-font bullet-title" style="color: var(--color-white); border-color: var(--color-white);"><?php echo esc_html( $settings['subtitle'] ); ?></p>
                    <h2 class="h2"><?php echo esc_html( $settings['title'] ); ?></h2>
                </div>
                
                <?php if ( ! empty( $settings['cards'] ) ) : ?>
                    <div class="logistics-slider swiper">
                        <div class="swiper-wrapper">
                            <?php foreach ( $settings['cards'] as $card ) : ?>
                                <div class="swiper-slide">
                                    <a href="<?php echo esc_url( $card['card_link']['url'] ); ?>">
                                        <div class="tech-logisticsCard">
                                            <div class="img-wrapper">
                                                <img src="<?php echo esc_url( $card['card_image']['url'] ); ?>" alt="<?php echo esc_attr( $card['card_title'] ); ?>">
                                            </div>
                                            <div class="content-wrapper">
                                                <h5><?php echo esc_html( $card['card_title'] ); ?></h5>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>
                
                <div class="pagination-arrows">
                    <div class="swiper-button-prev"></div>
                    <div class="swiper-button-next"></div>
                    <div class="swiper-scrollbar"></div>
                </div>
            </div>
        </section>
        <?php
    }
}
