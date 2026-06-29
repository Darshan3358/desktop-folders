<?php
/**
 * Mega Menu Walker Class
 *
 * @package Emirates_Logistics
 */

class Mega_Menu_Walker extends Walker_Nav_Menu {
    
    /**
     * Starts the element output.
     */
    public function start_el(&$output, $item, $depth = 0, $args = array(), $id = 0) {
        $indent = ($depth) ? str_repeat("\t", $depth) : '';
        
        $classes = empty($item->classes) ? array() : (array) $item->classes;
        $classes[] = 'menu__menuitem';
        $classes[] = 'menu-item-' . $item->ID;
        
        // Check if item has children for mega menu
        if ($args->walker->has_children) {
            $classes[] = 'has-child';
        }
        
        $class_names = join(' ', apply_filters('nav_menu_css_class', array_filter($classes), $item, $args));
        $class_names = $class_names ? ' class="' . esc_attr($class_names) . '"' : '';
        
        $output .= $indent . '<li' . $class_names . '>';
        
        $atts = array();
        $atts['title']  = !empty($item->attr_title) ? $item->attr_title : '';
        $atts['target'] = !empty($item->target) ? $item->target : '';
        $atts['rel']    = !empty($item->xfn) ? $item->xfn : '';
        $atts['href']   = !empty($item->url) ? $item->url : '';
        $atts['class']  = 'menu__menuitem--menulink';
        
        $atts = apply_filters('nav_menu_link_attributes', $atts, $item, $args, $depth);
        
        $attributes = '';
        foreach ($atts as $attr => $value) {
            if (!empty($value)) {
                $value = ('href' === $attr) ? esc_url($value) : esc_attr($value);
                $attributes .= ' ' . $attr . '="' . $value . '"';
            }
        }
        
        $title = apply_filters('the_title', $item->title, $item->ID);
        $title = apply_filters('nav_menu_item_title', $title, $item, $args, $depth);
        
        $item_output = $args->before;
        $item_output .= '<a' . $attributes . '>';
        $item_output .= $args->link_before . $title . $args->link_after;
        $item_output .= '</a>';
        $item_output .= $args->after;
        
        // Add mobile toggle for items with children
        if ($args->walker->has_children) {
            $item_output .= '<span class="mobileToggle"></span>';
        }
        
        // Add mega menu for Solutions & Products
        if ($depth == 0 && in_array('mega-menu', $classes)) {
            $item_output .= $this->build_mega_menu($item->ID);
        }
        
        $output .= apply_filters('walker_nav_menu_start_el', $item_output, $item, $depth, $args);
    }
    
    /**
     * Build mega menu HTML
     */
    private function build_mega_menu($parent_id) {
        $locations = get_nav_menu_locations();
        $menu_id = isset($locations['primary']) ? $locations['primary'] : 0;
        $submenu_items = array();
        
        if ($menu_id) {
            $menu_items = wp_get_nav_menu_items($menu_id);
            if ($menu_items) {
                foreach ($menu_items as $item) {
                    if ($item->menu_item_parent == $parent_id) {
                        $submenu_items[] = $item;
                    }
                }
            }
        }
        
        if (empty($submenu_items)) {
            // Fallback default solutions if menu is not configured
            return '
            <div class="mega-menu">
                <div class="left-menu">
                    <h4 class="h4">' . __('Solutions & Products', 'emirates-logistics') . '</h4>
                    <p class="p">' . __('Streamline your logistics operations with our innovative products solutions.', 'emirates-logistics') . '</p>
                </div>
                <div class="right-menu">
                    <ul>
                        <li><a href="' . esc_url(home_url('/solution-product/air-ocean/')) . '">' . __('Air & Ocean', 'emirates-logistics') . '<span class="icon"><img src="' . EMIRATES_LOGISTICS_ASSETS . '/svg/primary-right.svg" alt="" class="svg-convert"></span></a></li>
                        <li><a href="' . esc_url(home_url('/solution-product/supply-chain-solutions/')) . '">' . __('Supply Chain Solutions', 'emirates-logistics') . '<span class="icon"><img src="' . EMIRATES_LOGISTICS_ASSETS . '/svg/primary-right.svg" alt="" class="svg-convert"></span></a></li>
                        <li><a href="' . esc_url(home_url('/solution-product/road/')) . '">' . __('Road', 'emirates-logistics') . '<span class="icon"><img src="' . EMIRATES_LOGISTICS_ASSETS . '/svg/primary-right.svg" alt="" class="svg-convert"></span></a></li>
                        <li><a href="' . esc_url(home_url('/solution-product/relocations/')) . '">' . __('Relocations', 'emirates-logistics') . '<span class="icon"><img src="' . EMIRATES_LOGISTICS_ASSETS . '/svg/primary-right.svg" alt="" class="svg-convert"></span></a></li>
                    </ul>
                </div>
            </div>';
        }
        
        $output = '<div class="mega-menu">';
        $output .= '<div class="left-menu">';
        $output .= '<h4 class="h4">' . __('Solutions & Products', 'emirates-logistics') . '</h4>';
        $output .= '<p class="p">' . __('Streamline your logistics operations with our innovative products solutions.', 'emirates-logistics') . '</p>';
        $output .= '</div>';
        $output .= '<div class="right-menu">';
        $output .= '<ul>';
        
        foreach ($submenu_items as $item) {
            $output .= '<li>';
            $output .= '<a href="' . esc_url($item->url) . '">';
            $output .= esc_html($item->title);
            $output .= '<span class="icon">';
            $output .= '<img src="' . EMIRATES_LOGISTICS_ASSETS . '/svg/primary-right.svg" alt="" class="svg-convert">';
            $output .= '</span>';
            $output .= '</a>';
            $output .= '</li>';
        }
        
        $output .= '</ul>';
        $output .= '</div>';
        $output .= '</div>';
        
        return $output;
    }
    
    /**
     * Start level
     */
    public function start_lvl(&$output, $depth = 0, $args = array()) {
        $indent = str_repeat("\t", $depth);
        $output .= "\n$indent<ul class=\"sub-menu\">\n";
    }
    
    /**
     * End level
     */
    public function end_lvl(&$output, $depth = 0, $args = array()) {
        $indent = str_repeat("\t", $depth);
        $output .= "$indent</ul>\n";
    }
}
