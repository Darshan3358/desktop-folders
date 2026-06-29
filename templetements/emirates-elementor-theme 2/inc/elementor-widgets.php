<?php
/**
 * Custom Elementor Widgets Registration
 *
 * @package Emirates_Logistics
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Register Custom Widgets with Elementor
 */
function register_emirates_elementor_widgets( $widgets_manager ) {

	// Add Custom Widget Category
	\Elementor\Plugin::$instance->elements_manager->add_category(
		'emirates-category',
		array(
			'title' => esc_html__( 'Emirates Widgets', 'emirates-elementor' ),
			'icon'  => 'fa fa-plug',
		)
	);

	// Define Hero Slider Widget
	class Emirates_Hero_Slider_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_hero_slider'; }
		public function get_title() { return esc_html__( 'Emirates Hero Slider', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-slides'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_slides',
				array(
					'label' => esc_html__( 'Slides', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$repeater = new \Elementor\Repeater();

			$repeater->add_control(
				'slide_image',
				array(
					'label'   => esc_html__( 'Choose Slide Image', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::MEDIA,
					'default' => array(
						'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/AR9W2220-scaled.jpg',
					),
				)
			);

			$repeater->add_control(
				'slide_subtitle',
				array(
					'label'       => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'        => \Elementor\Controls_Manager::TEXT,
					'default'     => esc_html__( 'Supply chain', 'emirates-elementor' ),
					'label_block' => true,
				)
			);

			$repeater->add_control(
				'slide_title',
				array(
					'label'       => esc_html__( 'Main Title Accent', 'emirates-elementor' ),
					'type'        => \Elementor\Controls_Manager::TEXT,
					'default'     => esc_html__( 'Excellence', 'emirates-elementor' ),
					'label_block' => true,
				)
			);

			$repeater->add_control(
				'slide_inner_title',
				array(
					'label'       => esc_html__( 'Inner Header Text', 'emirates-elementor' ),
					'type'        => \Elementor\Controls_Manager::TEXT,
					'default'     => esc_html__( 'connecting you to the world', 'emirates-elementor' ),
					'label_block' => true,
				)
			);

			$repeater->add_control(
				'slide_desc',
				array(
					'label'   => esc_html__( 'Description', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXTAREA,
					'default' => esc_html__( 'For over two decades, we have been delivering world-class integrated supply chain and long-term sustainable logistics solutions to our clients across the globe.', 'emirates-elementor' ),
				)
			);

			$repeater->add_control(
				'slide_btn_text',
				array(
					'label'   => esc_html__( 'Button Text', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Learn More', 'emirates-elementor' ),
				)
			);

			$repeater->add_control(
				'slide_btn_link',
				array(
					'label'   => esc_html__( 'Button Link', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array(
						'url' => '#',
					),
				)
			);

			$this->add_control(
				'slides',
				array(
					'label'       => esc_html__( 'Slides List', 'emirates-elementor' ),
					'type'        => \Elementor\Controls_Manager::REPEATER,
					'fields'      => $repeater->get_controls(),
					'default'     => array(
						array(
							'slide_subtitle'    => esc_html__( 'Supply chain', 'emirates-elementor' ),
							'slide_title'       => esc_html__( 'Excellence', 'emirates-elementor' ),
							'slide_inner_title' => esc_html__( 'connecting you to the world', 'emirates-elementor' ),
							'slide_image'       => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/AR9W2220-scaled.jpg' ),
						),
						array(
							'slide_subtitle'    => esc_html__( 'Sustainable', 'emirates-elementor' ),
							'slide_title'       => esc_html__( 'Logistics', 'emirates-elementor' ),
							'slide_inner_title' => esc_html__( 'for a greener tomorrow', 'emirates-elementor' ),
							'slide_image'       => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/greener-tomorrow-scaled.jpg' ),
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
												<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
												</svg>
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

	// Define About Section Widget
	class Emirates_About_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_about'; }
		public function get_title() { return esc_html__( 'Emirates About Section', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-image-box'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_about_left',
				array(
					'label' => esc_html__( 'Left Content', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$this->add_control(
				'subtitle',
				array(
					'label'   => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'About Emirates Logistics', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'title',
				array(
					'label'       => esc_html__( 'Main Title', 'emirates-elementor' ),
					'type'        => \Elementor\Controls_Manager::TEXT,
					'default'     => esc_html__( 'Strategic Partner for Reliable Logistics and Freight Solutions', 'emirates-elementor' ),
					'label_block' => true,
				)
			);

			$this->add_control(
				'desc',
				array(
					'label'   => esc_html__( 'Main Description', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXTAREA,
					'default' => esc_html__( 'At Emirates Logistics, we offer excellence to large-scale organizations worldwide by providing end-to-end logistics with a constant update in our processes to exceed modern market demands and create effective supply chain process solutions according to customer\'s specific business needs.', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'btn_text',
				array(
					'label'   => esc_html__( 'Button Text', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Learn More', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'btn_link',
				array(
					'label'   => esc_html__( 'Button Link', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#' ),
				)
			);

			$this->add_control(
				'mission_title',
				array(
					'label'   => esc_html__( 'Mission Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Our Mission', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'mission_desc',
				array(
					'label'   => esc_html__( 'Mission Description', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXTAREA,
					'default' => esc_html__( 'Our goal is to deliver integrated logistics and supply chain solutions worldwide, combining standardized processes with flexibility, optimized capabilities, and long-term sustainable strategies.', 'emirates-elementor' ),
				)
			);

			$this->end_controls_section();

			$this->start_controls_section(
				'section_about_right',
				array(
					'label' => esc_html__( 'Right Content & Stats', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$repeater_imgs = new \Elementor\Repeater();
			$repeater_imgs->add_control(
				'gallery_image',
				array(
					'label' => esc_html__( 'Gallery Image', 'emirates-elementor' ),
					'type'  => \Elementor\Controls_Manager::MEDIA,
				)
			);

			$this->add_control(
				'gallery_slides',
				array(
					'label'   => esc_html__( 'Gallery Slides', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::REPEATER,
					'fields'  => $repeater_imgs->get_controls(),
					'default' => array(
						array( 'gallery_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/03/AR9W2191-scaled.jpg' ) ),
						array( 'gallery_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/03/AR9W3008-scaled.jpg' ) ),
						array( 'gallery_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/03/15-scaled.jpg' ) ),
					),
				)
			);

			$this->add_control(
				'stat1_num',
				array(
					'label'   => esc_html__( 'Stat 1 Number', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => '15',
				)
			);

			$this->add_control(
				'stat1_label',
				array(
					'label'   => esc_html__( 'Stat 1 Label', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'Countries',
				)
			);

			$this->add_control(
				'stat2_num',
				array(
					'label'   => esc_html__( 'Stat 2 Number', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => '24',
				)
			);

			$this->add_control(
				'stat2_label',
				array(
					'label'   => esc_html__( 'Stat 2 Label', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'Years of Expertise',
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			?>
			<div class="container">
				<div class="custom-row">
					<div class="about-text-col">
						<div class="sub-title">
							<p class="p sm-font bullet-title"><?php echo esc_html( $settings['subtitle'] ); ?></p>
							<h2 class="h2"><?php echo esc_html( $settings['title'] ); ?></h2>
						</div>
						<p class="p"><?php echo esc_html( $settings['desc'] ); ?></p>
						
						<?php if ( ! empty( $settings['btn_text'] ) ) : ?>
							<a href="<?php echo esc_url( $settings['btn_link']['url'] ); ?>" class="primary-btn">
								<div class="content"><span class="title1"><?php echo esc_html( $settings['btn_text'] ); ?></span></div>
								<div class="icon">
									<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
									</svg>
								</div>
							</a>
						<?php endif; ?>
						
						<div class="double-lines">
							<img src="https://emirateslogistics.com/wp-content/themes/emirates/assets/svg/double-lines.svg" width="113" height="78" alt="Decorative Lines">
						</div>
						
						<h6 class="h6"><?php echo esc_html( $settings['mission_title'] ); ?></h6>
						<p class="p"><?php echo esc_html( $settings['mission_desc'] ); ?></p>
					</div>
					
					<div class="about-slider-col">
						<?php if ( ! empty( $settings['gallery_slides'] ) ) : ?>
							<div class="about-slider swiper">
								<div class="swiper-wrapper">
									<?php foreach ( $settings['gallery_slides'] as $slide ) : ?>
										<div class="swiper-slide">
											<div class="img-wrapper">
												<img src="<?php echo esc_url( $slide['gallery_image']['url'] ); ?>" alt="Gallery Image">
											</div>
										</div>
									<?php endforeach; ?>
								</div>
								<div class="swiper-pagination generic-pagination"></div>
							</div>
						<?php endif; ?>
						
						<div class="countries-years">
							<div class="single-counter">
								<h3><span><?php echo esc_html( $settings['stat1_num'] ); ?></span>+</h3>
								<p><?php echo esc_html( $settings['stat1_label'] ); ?></p>
							</div>
							<div class="single-counter">
								<h3><span><?php echo esc_html( $settings['stat2_num'] ); ?></span></h3>
								<p><?php echo esc_html( $settings['stat2_label'] ); ?></p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<?php
		}
	}

	// Define Solutions Widget
	class Emirates_Solutions_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_solutions'; }
		public function get_title() { return esc_html__( 'Emirates Solutions', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-tabs'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_solutions',
				array(
					'label' => esc_html__( 'Solutions Products', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$repeater = new \Elementor\Repeater();
			$repeater->add_control(
				'product_tab_title',
				array(
					'label'   => esc_html__( 'Tab Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => '1. Air & Ocean',
				)
			);

			$repeater->add_control(
				'product_title',
				array(
					'label'   => esc_html__( 'Content Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'Guiding & Moving Freight Across The Globe',
				)
			);

			$repeater->add_control(
				'product_desc',
				array(
					'label'   => esc_html__( 'Content Description', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXTAREA,
					'default' => 'With an extensive global presence, we provide fast, reliable, and seamless freight movements...',
				)
			);

			$repeater->add_control(
				'product_link',
				array(
					'label'   => esc_html__( 'Link', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#' ),
				)
			);

			$repeater->add_control(
				'product_image',
				array(
					'label' => esc_html__( 'Slide Image', 'emirates-elementor' ),
					'type'  => \Elementor\Controls_Manager::MEDIA,
				)
			);

			$this->add_control(
				'products',
				array(
					'label'   => esc_html__( 'Products List', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::REPEATER,
					'fields'  => $repeater->get_controls(),
					'default' => array(
						array(
							'product_tab_title' => '1. Air & Ocean',
							'product_title'     => 'Guiding & Moving Freight Across The Globe',
							'product_image'     => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/shutterstock_364617296-scaled.jpg' ),
						),
						array(
							'product_tab_title' => '2. Supply Chain',
							'product_title'     => 'Tailored Supply Chain and Fulfillment Solutions',
							'product_image'     => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/AR9W2138-scaled.jpg' ),
						),
						array(
							'product_tab_title' => '3. Road',
							'product_title'     => 'Cross-Border Road Logistics Across Regions',
							'product_image'     => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/shutterstock_2340669945-scaled.jpg' ),
						),
					),
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			if ( empty( $settings['products'] ) ) return;
			?>
			<div class="container">
				<div class="main-wrapper">
					<div class="top-content">
						<div class="sub-title">
							<p class="p sm-font bullet-title" style="color: var(--color-white); border-color: var(--color-white);">Solutions & Products</p>
						</div>
						
						<div class="solution-contentSlider swiper">
							<div class="swiper-wrapper">
								<?php foreach ( $settings['products'] as $product ) : ?>
									<div class="swiper-slide">
										<h2><?php echo esc_html( $product['product_title'] ); ?></h2>
										<p><?php echo esc_html( $product['product_desc'] ); ?></p>
										<a href="<?php echo esc_url( $product['product_link']['url'] ); ?>" class="primary-btn">
											<div class="content"><span class="title1">Learn More</span></div>
											<div class="icon">
												<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
												</svg>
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
			</div>
			
			<div class="background-before">
				<?php foreach ( $settings['products'] as $idx => $product ) : ?>
					<div class="before-color <?php echo ( $idx === 0 ) ? 'active' : ''; ?>"></div>
				<?php endforeach; ?>
			</div>
			<?php
		}
	}

	// Define Sustainability Widget
	class Emirates_Sustainability_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_sustainability'; }
		public function get_title() { return esc_html__( 'Emirates Sustainability', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-inner-section'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_sustainability',
				array(
					'label' => esc_html__( 'Sustainability Content', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$this->add_control(
				'subtitle',
				array(
					'label'   => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Corporate Sustainability', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'title',
				array(
					'label'   => esc_html__( 'Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Striving Today for a Sustainable Tomorrow', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'desc',
				array(
					'label'   => esc_html__( 'Description', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXTAREA,
					'default' => esc_html__( 'Sustainability is at the core of our strategy. We have been implementing holistic processes that drive long-term environmental, organizational, and social sustainability.', 'emirates-elementor' ),
				)
			);

			$repeater = new \Elementor\Repeater();
			$repeater->add_control(
				'card_title',
				array(
					'label'   => esc_html__( 'Card Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'HSE Commitment',
				)
			);

			$repeater->add_control(
				'card_style',
				array(
					'label'   => esc_html__( 'Card Style', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::SELECT,
					'options' => array(
						'default' => esc_html__( 'Primary Dark Blue', 'emirates-elementor' ),
						'orange'  => esc_html__( 'Accent Orange', 'emirates-elementor' ),
					),
					'default' => 'default',
				)
			);

			$this->add_control(
				'cards',
				array(
					'label'   => esc_html__( 'Cards', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::REPEATER,
					'fields'  => $repeater->get_controls(),
					'default' => array(
						array( 'card_title' => 'HSE Commitment', 'card_style' => 'default' ),
						array( 'card_title' => 'Operational Excellence', 'card_style' => 'default' ),
						array( 'card_title' => 'Our Group Impact', 'card_style' => 'orange' ),
						array( 'card_title' => 'Our Commitment', 'card_style' => 'orange' ),
						array( 'card_title' => 'Corporate Social Responsibility', 'card_style' => 'default' ),
						array( 'card_title' => 'Our Success Stories', 'card_style' => 'default' ),
					),
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			?>
			<div class="container">
				<div class="sub-title">
					<div>
						<p class="p sm-font bullet-title"><?php echo esc_html( $settings['subtitle'] ); ?></p>
						<h2 class="h2"><?php echo esc_html( $settings['title'] ); ?></h2>
					</div>
					<p class="p"><?php echo esc_html( $settings['desc'] ); ?></p>
				</div>
				
				<?php if ( ! empty( $settings['cards'] ) ) : ?>
					<div class="containers-wrapper">
						<?php foreach ( $settings['cards'] as $card ) : ?>
							<div class="container-box <?php echo ( $card['card_style'] === 'orange' ) ? 'orange' : ''; ?>">
								<h5><?php echo esc_html( $card['card_title'] ); ?></h5>
							</div>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>
			</div>
			<?php
		}
	}

	// Define Tech Widget
	class Emirates_Tech_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_tech'; }
		public function get_title() { return esc_html__( 'Emirates Tech Logistics', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-gallery-grid'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_tech',
				array(
					'label' => esc_html__( 'Tech Cards', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$this->add_control(
				'subtitle',
				array(
					'label'   => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Tech Enabled Logistics', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'title',
				array(
					'label'   => esc_html__( 'Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Technologies Transforming Logistics & Supply Chain', 'emirates-elementor' ),
				)
			);

			$repeater = new \Elementor\Repeater();
			$repeater->add_control(
				'card_title',
				array(
					'label'   => esc_html__( 'Card Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'Smart Warehouse Management',
				)
			);

			$repeater->add_control(
				'card_image',
				array(
					'label' => esc_html__( 'Card Image', 'emirates-elementor' ),
					'type'  => \Elementor\Controls_Manager::MEDIA,
				)
			);

			$repeater->add_control(
				'card_link',
				array(
					'label'   => esc_html__( 'Card Link', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#' ),
				)
			);

			$this->add_control(
				'cards',
				array(
					'label'   => esc_html__( 'Cards', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::REPEATER,
					'fields'  => $repeater->get_controls(),
					'default' => array(
						array(
							'card_title' => 'Smart Warehouse Management',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/04/shutterstock_2477764695-1.jpg' )
						),
						array(
							'card_title' => 'Seamless Integration',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/03/shutterstock_1911897895-scaled.jpg' )
						),
						array(
							'card_title' => 'Digital Freight Forwarding Solutions',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/04/shutterstock_2449946319-scaled.jpg' )
						),
					),
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			?>
			<div class="container">
				<div class="sub-title">
					<p class="p sm-font bullet-title" style="color: var(--color-white); border-color: var(--color-white);"><?php echo esc_html( $settings['subtitle'] ); ?></p>
					<h2 class="h2"><?php echo esc_html( $settings['title'] ); ?></h2>
				</div>
				
				<?php if ( ! empty( $settings['cards'] ) ) : ?>
					<div class="logistics-slider swiper">
						<div class="swiper-wrapper">
							<?php foreach ( $settings['cards'] as $card ) : ?>
								<div class="swiper-slide">
									<div class="tech-logisticsCard">
										<div class="img-wrapper">
											<img src="<?php echo esc_url( $card['card_image']['url'] ); ?>" alt="<?php echo esc_attr( $card['card_title'] ); ?>">
										</div>
										<div class="content-wrapper">
											<h5><?php echo esc_html( $card['card_title'] ); ?></h5>
										</div>
									</div>
								</div>
							<?php endforeach; ?>
						</div>
					</div>
				<?php endif; ?>
				
				<div class="pagination-arrows">
					<div class="swiper-button-prev">
						<svg width="20" height="20" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(180deg);">
							<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
						</svg>
					</div>
					<div class="swiper-button-next">
						<svg width="20" height="20" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
						</svg>
					</div>
				</div>
			</div>
			<?php
		}
	}

	// Define News Widget
	class Emirates_News_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_news'; }
		public function get_title() { return esc_html__( 'Emirates News Stories', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-posts-carousel'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_news',
				array(
					'label' => esc_html__( 'News Stories', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$this->add_control(
				'subtitle',
				array(
					'label'   => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'News & Stories', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'title',
				array(
					'label'   => esc_html__( 'Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Latest News Updates', 'emirates-elementor' ),
				)
			);

			$repeater = new \Elementor\Repeater();
			$repeater->add_control(
				'card_title',
				array(
					'label'   => esc_html__( 'Card Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'EV Fleet for Luxury Deliveries',
				)
			);

			$repeater->add_control(
				'card_date',
				array(
					'label'   => esc_html__( 'Date text', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => '12 May 2026',
				)
			);

			$repeater->add_control(
				'card_image',
				array(
					'label' => esc_html__( 'Card Image', 'emirates-elementor' ),
					'type'  => \Elementor\Controls_Manager::MEDIA,
				)
			);

			$repeater->add_control(
				'card_link',
				array(
					'label'   => esc_html__( 'Link', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#' ),
				)
			);

			$this->add_control(
				'cards',
				array(
					'label'   => esc_html__( 'News Cards', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::REPEATER,
					'fields'  => $repeater->get_controls(),
					'default' => array(
						array(
							'card_title' => 'EV Fleet for Luxury Deliveries',
							'card_date'  => '12 May 2026',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2026/05/EV-fleet-scaled.png' )
						),
						array(
							'card_title' => 'WCA Best Partner Middle East 2025',
							'card_date'  => '12 May 2026',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2026/05/Award-2026-07-scaled.jpg' )
						),
						array(
							'card_title' => 'Greener Miles Ahead',
							'card_date'  => '28 April 2025',
							'card_image' => array( 'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/04/EV-News-2-scaled.jpg' )
						),
					),
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			?>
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
												<div class="content"><span class="title1">Read More</span></div>
												<div class="icon">
													<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
														<path d="M1.96954 1.03046L8.53553 1.53553M8.53553 1.53553L9.04061 8.10153M8.53553 1.53553L1.46447 8.6066" stroke="#FF9400" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
													</svg>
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
			<?php
		}
	}

	// Define Map Widget
	class Emirates_Map_Widget extends \Elementor\Widget_Base {
		public function get_name() { return 'emirates_map'; }
		public function get_title() { return esc_html__( 'Emirates Network Map', 'emirates-elementor' ); }
		public function get_icon() { return 'eicon-maps'; }
		public function get_categories() { return [ 'emirates-category' ]; }

		protected function register_controls() {
			$this->start_controls_section(
				'section_map',
				array(
					'label' => esc_html__( 'Network Map', 'emirates-elementor' ),
					'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
				)
			);

			$this->add_control(
				'subtitle',
				array(
					'label'   => esc_html__( 'Subtitle', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Our Footprint', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'title',
				array(
					'label'   => esc_html__( 'Title', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => esc_html__( 'Global Logistics Network', 'emirates-elementor' ),
				)
			);

			$this->add_control(
				'map_image',
				array(
					'label'   => esc_html__( 'Map Image', 'emirates-elementor' ),
					'type'    => \Elementor\Controls_Manager::MEDIA,
					'default' => array(
						'url' => 'https://emirateslogistics.com/wp-content/uploads/2025/02/Property-1UAE.png',
					),
				)
			);

			$this->end_controls_section();
		}

		protected function render() {
			$settings = $this->get_settings_for_display();
			?>
			<div class="container">
				<div class="sub-title">
					<p class="p sm-font bullet-title"><?php echo esc_html( $settings['subtitle'] ); ?></p>
					<h2 class="h2" style="color: var(--color-primary); margin-top: 0.8rem; margin-bottom: 2rem;"><?php echo esc_html( $settings['title'] ); ?></h2>
				</div>
				
				<div class="map-wrapper">
					<img src="<?php echo esc_url( $settings['map_image']['url'] ); ?>" alt="Global Network Map">
				</div>
			</div>
			<?php
		}
	}

	// Register the defined widgets
	$widgets_manager->register( new Emirates_Hero_Slider_Widget() );
	$widgets_manager->register( new Emirates_About_Widget() );
	$widgets_manager->register( new Emirates_Solutions_Widget() );
	$widgets_manager->register( new Emirates_Sustainability_Widget() );
	$widgets_manager->register( new Emirates_Tech_Widget() );
	$widgets_manager->register( new Emirates_News_Widget() );
	$widgets_manager->register( new Emirates_Map_Widget() );
}
add_action( 'elementor/widgets/register', 'register_emirates_elementor_widgets' );
