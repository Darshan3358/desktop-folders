<?php
/**
 * Hero Slider Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_Hero_Slider_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_hero_slider';
    }

    public function get_title() {
        return esc_html__( 'Emirates Hero Slider', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-slides';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_slides',
            array(
                'label' => esc_html__( 'Slides', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $repeater = new \Elementor\Repeater();

        $repeater->add_control(
            'slide_image',
            array(
                'label'   => esc_html__( 'Choose Slide Image', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::MEDIA,
                'default' => array(
                    'url' => \Elementor\Utils::get_placeholder_image_src(),
                ),
            )
        );

        $repeater->add_control(
            'slide_subtitle',
            array(
                'label'       => esc_html__( 'Subtitle', 'emirates-logistics' ),
                'type'        => \Elementor\Controls_Manager::TEXT,
                'default'     => esc_html__( 'Supply chain', 'emirates-logistics' ),
                'label_block' => true,
            )
        );

        $repeater->add_control(
            'slide_title',
            array(
                'label'       => esc_html__( 'Main Title Accent', 'emirates-logistics' ),
                'type'        => \Elementor\Controls_Manager::TEXT,
                'default'     => esc_html__( 'Excellence', 'emirates-logistics' ),
                'label_block' => true,
            )
        );

        $repeater->add_control(
            'slide_inner_title',
            array(
                'label'       => esc_html__( 'Inner Header Text', 'emirates-logistics' ),
                'type'        => \Elementor\Controls_Manager::TEXT,
                'default'     => esc_html__( 'connecting you to the world', 'emirates-logistics' ),
                'label_block' => true,
            )
        );

        $repeater->add_control(
            'slide_desc',
            array(
                'label'   => esc_html__( 'Description', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXTAREA,
                'default' => esc_html__( 'For over two decades, we have been delivering world-class integrated supply chain and long-term sustainable logistics solutions to our clients across the globe.', 'emirates-logistics' ),
            )
        );

        $repeater->add_control(
            'slide_btn_text',
            array(
                'label'   => esc_html__( 'Button Text', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Learn More', 'emirates-logistics' ),
            )
        );

        $repeater->add_control(
            'slide_btn_link',
            array(
                'label'   => esc_html__( 'Button Link', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::URL,
                'default' => array(
                    'url' => '#',
                ),
            )
        );

        $this->add_control(
            'slides',
            array(
                'label'       => esc_html__( 'Slides List', 'emirates-logistics' ),
                'type'        => \Elementor\Controls_Manager::REPEATER,
                'fields'      => $repeater->get_controls(),
                'default'     => array(
                    array(
                        'slide_subtitle'    => esc_html__( 'Supply chain', 'emirates-logistics' ),
                        'slide_title'       => esc_html__( 'Excellence', 'emirates-logistics' ),
                        'slide_inner_title' => esc_html__( 'connecting you to the world', 'emirates-logistics' ),
                    ),
                    array(
                        'slide_subtitle'    => esc_html__( 'Sustainable', 'emirates-logistics' ),
                        'slide_title'       => esc_html__( 'Logistics', 'emirates-logistics' ),
                        'slide_inner_title' => esc_html__( 'for a greener tomorrow', 'emirates-logistics' ),
                    ),
                ),
                'title_field' => '{{{ slide_subtitle }}} {{{ slide_title }}}',
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        if ( empty( $settings['slides'] ) ) return;
        ?>
        <div class="home-hero__heroSlider swiper">
            <div class="swiper-wrapper">
                <?php foreach ( $settings['slides'] as $slide ) : ?>
                    <div class="swiper-slide">
                        <div class="home-hero__heroImage">
                            <img src="<?php echo esc_url( $slide['slide_image']['url'] ); ?>" alt="<?php echo esc_attr( $slide['slide_title'] ); ?>">
                        </div>
                        <div class="home-hero__contentWrapper">
                            <h3 class="h3"><?php echo esc_html( $slide['slide_subtitle'] ); ?></h3>
                            <h1 class="h1 xl-font">
                                <span class="line-clamp-1"><?php echo esc_html( $slide['slide_title'] ); ?></span>
                            </h1>
                            <div class="inner-content">
                                <h3><?php echo esc_html( $slide['slide_inner_title'] ); ?></h3>
                                <p class="p"><?php echo esc_html( $slide['slide_desc'] ); ?></p>
                                <?php if ( ! empty( $slide['slide_btn_text'] ) ) : ?>
                                    <a href="<?php echo esc_url( $slide['slide_btn_link']['url'] ); ?>" class="primary-btn">
                                        <div class="content"><span class="title1"><?php echo esc_html( $slide['slide_btn_text'] ); ?></span></div>
                                        <div class="icon">
                                            <img src="<?php echo get_template_directory_uri(); ?>/assets/svg/primary-right.svg" class="svg-convert" alt="arrow">
                                        </div>
                                    </a>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <div class="swiper-pagination generic-pagination"></div>
        </div>
        <?php
    }
}
