<?php
/**
 * News Stories Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_News_Stories_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_news_stories';
    }

    public function get_title() {
        return esc_html__( 'Emirates News Stories', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-posts-carousel';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_news',
            array(
                'label' => esc_html__( 'News Stories', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $this->add_control(
            'subtitle',
            array(
                'label'   => esc_html__( 'Subtitle', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'News & Stories', 'emirates-logistics' ),
            )
        );

        $this->add_control(
            'title',
            array(
                'label'   => esc_html__( 'Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Latest News Updates', 'emirates-logistics' ),
            )
        );

        $repeater = new \Elementor\Repeater();
        
        $repeater->add_control(
            'card_title',
            array(
                'label'   => esc_html__( 'Card Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => 'EV Fleet for Luxury Deliveries',
            )
        );

        $repeater->add_control(
            'card_date',
            array(
                'label'   => esc_html__( 'Date text', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => '12 May 2026',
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
                'label'   => esc_html__( 'Link', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::URL,
                'default' => array( 'url' => '#' ),
            )
        );

        $this->add_control(
            'cards',
            array(
                'label'   => esc_html__( 'News Cards', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::REPEATER,
                'fields'  => $repeater->get_controls(),
                'default' => array(
                    array(
                        'card_title' => 'EV Fleet for Luxury Deliveries',
                        'card_date'  => '12 May 2026',
                    ),
                    array(
                        'card_title' => 'WCA Best Partner Middle East 2025',
                        'card_date'  => '12 May 2026',
                    ),
                    array(
                        'card_title' => 'Greener Miles Ahead',
                        'card_date'  => '28 April 2025',
                    ),
                ),
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        ?>
        <section class="news-stories section">
            <div class="container">
                <div class="sub-title">
                    <p class="p sm-font bullet-title"><?php echo esc_html( $settings['subtitle'] ); ?></p>
                    <h2 class="h2" style="color: var(--color-primary); margin-top: 0.8rem;"><?php echo esc_html( $settings['title'] ); ?></h2>
                </div>
                
                <?php if ( ! empty( $settings['cards'] ) ) : ?>
                    <div class="latest-slider swiper">
                        <div class="swiper-wrapper">
                            <?php foreach ( $settings['cards'] as $card ) : ?>
                                <div class="swiper-slide">
                                    <div class="latest-updateCard">
                                        <div class="img-wrapper">
                                            <img src="<?php echo esc_url( $card['card_image']['url'] ); ?>" alt="<?php echo esc_attr( $card['card_title'] ); ?>">
                                        </div>
                                        <div class="content-wrapper">
                                            <h6><?php echo esc_html( $card['card_title'] ); ?></h6>
                                            <p><?php echo esc_html( $card['card_date'] ); ?></p>
                                            <a href="<?php echo esc_url( $card['card_link']['url'] ); ?>" class="primary-btn">
                                                <div class="content"><span class="title1"><?php _e('Read More', 'emirates-logistics'); ?></span></div>
                                                <div class="icon">
                                                    <img src="<?php echo get_template_directory_uri(); ?>/assets/svg/primary-right.svg" class="svg-convert" alt="arrow">
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            <?php endforeach; ?>
                        </div>
                        <div class="swiper-pagination generic-pagination" style="margin-top: 3rem; text-align: center; position: relative;"></div>
                    </div>
                <?php endif; ?>
            </div>
        </section>
        <?php
    }
}
