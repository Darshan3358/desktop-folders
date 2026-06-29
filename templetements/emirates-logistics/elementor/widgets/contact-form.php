<?php
/**
 * Contact Form Elementor Widget
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Emirates_Contact_Form_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'emirates_contact_form';
    }

    public function get_title() {
        return esc_html__( 'Emirates Contact Form', 'emirates-logistics' );
    }

    public function get_icon() {
        return 'eicon-form';
    }

    public function get_categories() {
        return [ 'emirates-widgets' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_form',
            array(
                'label' => esc_html__( 'Contact Form Settings', 'emirates-logistics' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            )
        );

        $this->add_control(
            'form_title',
            array(
                'label'   => esc_html__( 'Form Section Title', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => esc_html__( 'Connect With Us', 'emirates-logistics' ),
            )
        );

        $this->add_control(
            'form_shortcode',
            array(
                'label'   => esc_html__( 'Contact Form 7 Shortcode', 'emirates-logistics' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => '[contact-form-7 id="123" title="Contact form 1"]',
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        ?>
        <div class="container" style="padding: 50px 15px; max-width: 800px; margin: 0 auto;">
            <h3 class="h3" style="text-align: center; margin-bottom: 30px; color: var(--color-primary);"><?php echo esc_html( $settings['form_title'] ); ?></h3>
            
            <?php if ( ! empty( $settings['form_shortcode'] ) ) : ?>
                <div class="emirates-contact-form-wrapper">
                    <?php echo do_shortcode( $settings['form_shortcode'] ); ?>
                </div>
            <?php else : ?>
                <div class="alert-info" style="text-align: center; padding: 20px; background: #f0f0f0;">
                    <?php _e('Please configure a contact form shortcode in the widget settings.', 'emirates-logistics'); ?>
                </div>
            <?php endif; ?>
        </div>
        <?php
    }
}
