<?php
/**
 * Plugin Name: WorkersCompensation.com Conference Companion
 * Description: A mobile-first, text-only conference workspace for session notes, contacts, exhibitors and follow-ups.
 * Version: 0.3.0
 * Author: WorkersCompensation.com
 * Text Domain: wc-conference-companion
 */

if (!defined('ABSPATH')) { exit; }

final class WC_Conference_Companion {
    const VERSION = '0.3.0';
    const POST_TYPE = 'wc_cc_item';
    const REST_NS = 'wc-conference/v1';

    public function __construct() {
        add_action('wp_enqueue_scripts', array($this, 'register_assets'));
        add_shortcode('conference_companion', array($this, 'render_shortcode'));
    }

    public function register_assets() {
        $base = plugin_dir_url(__FILE__);
        wp_register_style('wc-conference-companion', $base . 'assets/conference-companion.css', array(), self::VERSION);
        wp_register_script('wc-conference-companion', $base . 'assets/conference-companion.js', array(), self::VERSION, true);
    }

    public function render_shortcode() {
        wp_enqueue_style('wc-conference-companion');
        wp_enqueue_script('wc-conference-companion');
        return '<div id="wc-conference-companion" class="wccc-app"><div class="wccc-loading">Opening your Conference Companion…</div></div>';
    }
}

new WC_Conference_Companion();
