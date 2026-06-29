<?php
/**
 * Global Footprint Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_Global_Footprint_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_global_footprint';
    }

    public function get_title() {
        return esc_html__( 'Emirates Global Footprint', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-maps';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_map',
            array(
                'label' => esc_html__( 'Network Map', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $this->add_control(
            'subtitle',
            array(
                'label'   => esc_html__( 'Subtitle', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Global Footprint', 'emirates-logistics' ),
            )
        );

        $this->add_control(
            'title',
            array(
                'label'   => esc_html__( 'Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Our Direct Presence', 'emirates-logistics' ),
            )
        );

        $this->add_control(
            'map_image',
            array(
                'label'   => esc_html__( 'Map Image', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::MEDIA,
                'default' => array(
                    'url' => get_template_directory_uri() . '/assets/images/global-map.png',
                ),
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        ?>
        <section class="global-footprint section">
            <div class="container">
                <div class="sub-title">
                    <p class="p sm-font bullet-title"><?php echo esc_html( $settings['subtitle'] ); ?></p>
                    <h2 class="h2" style="color: var(--color-primary); margin-top: 0.8rem; margin-bottom: 2rem;"><?php echo esc_html( $settings['title'] ); ?></h2>
                </div>
                
                <div class="custom-row">
                    <div class="col_12 col_sm_3">
                        <div class="direct-presence">
                            <ul>
                                <li id="algerie"><?php _e('Algeria', 'emirates-logistics'); ?></li>
                                <li id="bahrain"><?php _e('Bahrain', 'emirates-logistics'); ?></li>
                                <li id="bangladesh"><?php _e('Bangladesh', 'emirates-logistics'); ?></li>
                                <li id="egypt"><?php _e('Egypt', 'emirates-logistics'); ?></li>
                                <li id="india"><?php _e('India', 'emirates-logistics'); ?></li>
                                <li id="ivory-coast"><?php _e('Ivory Coast', 'emirates-logistics'); ?></li>
                                <li id="kenya"><?php _e('Kenya', 'emirates-logistics'); ?></li>
                                <li id="ksa"><?php _e('KSA', 'emirates-logistics'); ?></li>
                                <li id="kuwait"><?php _e('Kuwait', 'emirates-logistics'); ?></li>
                                <li id="malaysia"><?php _e('Malaysia', 'emirates-logistics'); ?></li>
                                <li id="morocco"><?php _e('Morocco', 'emirates-logistics'); ?></li>
                                <li id="oman"><?php _e('Oman', 'emirates-logistics'); ?></li>
                                <li id="pakistan"><?php _e('Pakistan', 'emirates-logistics'); ?></li>
                                <li id="south-africa"><?php _e('South Africa', 'emirates-logistics'); ?></li>
                                <li id="dubai-uae"><?php _e('UAE', 'emirates-logistics'); ?></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col_12 col_sm_9">
                        <div class="direct-presenceMap">
                            <div class="map-img">
                                <a href="<?php echo esc_url(home_url('/contact-us/')); ?>">
                                    <img src="<?php echo esc_url( $settings['map_image']['url'] ); ?>" alt="Global Network Map">
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
