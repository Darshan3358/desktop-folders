<?php
/**
 * The template for displaying search forms
 *
 * @package Emirates_Logistics
 * @since 1.0.0
 */
?>
<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
    <div class="search-form__wrapper" style="position: relative; display: flex; align-items: center; width: 100%;">
        <label style="width: 100%;">
            <span class="screen-reader-text"><?php echo _x( 'Search for:', 'label', 'emirates-logistics' ); ?></span>
            <input type="search" class="search-field p" 
                   placeholder="<?php echo esc_attr_x( 'Search &hellip;', 'placeholder', 'emirates-logistics' ); ?>" 
                   value="<?php echo get_search_query(); ?>" name="s" 
                   style="width: 100%; padding: 15px 50px 15px 20px; border: 1px solid #ccc; border-radius: 4px; outline: none; font-size: 16px;" />
        </label>
        <button type="submit" class="search-submit" style="position: absolute; right: 15px; background: none; border: none; cursor: pointer; padding: 0;">
            <img src="<?php echo EMIRATES_LOGISTICS_ASSETS; ?>/svg/search.svg" class="svg-convert" alt="<?php echo esc_attr_x( 'Search', 'submit button', 'emirates-logistics' ); ?>" style="width: 20px; height: 20px;">
        </button>
    </div>
</form>
