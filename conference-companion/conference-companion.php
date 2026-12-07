<?php
/**
 * Plugin Name: WorkersCompensation.com Conference Companion
 * Description: A mobile-first conference workspace for session notes, slide photos, contacts, exhibitors and follow-ups.
 * Version: 0.1.0
 * Author: WorkersCompensation.com
 * Text Domain: wc-conference-companion
 */

if (!defined('ABSPATH')) { exit; }

final class WC_Conference_Companion {
    const VERSION = '0.1.0';
    const POST_TYPE = 'wc_cc_item';
    const REST_NS = 'wc-conference/v1';

    public function __construct() {
        add_action('init', array($this, 'register_post_type'));
        add_action('wp_enqueue_scripts', array($this, 'register_assets'));
        add_shortcode('conference_companion', array($this, 'render_shortcode'));
        add_action('rest_api_init', array($this, 'register_routes'));
    }

    public function register_post_type() {
        register_post_type(self::POST_TYPE, array(
            'labels' => array('name' => 'Conference Companion Records', 'singular_name' => 'Conference Companion Record'),
            'public' => false,
            'show_ui' => false,
            'show_in_rest' => false,
            'supports' => array('title', 'author'),
            'capability_type' => 'post',
            'map_meta_cap' => true,
        ));
    }

    public function register_assets() {
        $base = plugin_dir_url(__FILE__);
        wp_register_style('wc-conference-companion', $base . 'assets/conference-companion.css', array(), self::VERSION);
        wp_register_script('wc-conference-companion', $base . 'assets/conference-companion.js', array(), self::VERSION, true);
    }

    public function render_shortcode() {
        if (!is_user_logged_in()) {
            $login_url = wp_login_url(get_permalink());
            return '<section class="wccc-login"><h2>Conference Companion</h2><p>Sign in to create your free, private conference workspace. Your notes and contacts are saved to your account.</p><a class="wccc-button" href="' . esc_url($login_url) . '">Sign in / Create an account</a></section>';
        }

        wp_enqueue_style('wc-conference-companion');
        wp_enqueue_script('wc-conference-companion');
        wp_localize_script('wc-conference-companion', 'WCCC_CONFIG', array(
            'apiRoot' => esc_url_raw(rest_url(self::REST_NS . '/records')),
            'mediaRoot' => esc_url_raw(rest_url('wp/v2/media')),
            'nonce' => wp_create_nonce('wp_rest'),
            'userName' => wp_get_current_user()->display_name,
            'siteName' => get_bloginfo('name'),
            'maxUpload' => wp_max_upload_size(),
        ));

        return '<div id="wc-conference-companion" class="wccc-app"><div class="wccc-loading">Loading your Conference Companion…</div></div>';
    }

    public function register_routes() {
        register_rest_route(self::REST_NS, '/records', array(
            array(
                'methods' => WP_REST_Server::READABLE,
                'callback' => array($this, 'get_records'),
                'permission_callback' => function() { return is_user_logged_in(); },
            ),
            array(
                'methods' => WP_REST_Server::CREATABLE,
                'callback' => array($this, 'save_record'),
                'permission_callback' => function() { return is_user_logged_in(); },
            ),
        ));
        register_rest_route(self::REST_NS, '/records/(?P<id>\d+)', array(
            array(
                'methods' => WP_REST_Server::DELETABLE,
                'callback' => array($this, 'delete_record'),
                'permission_callback' => function() { return is_user_logged_in(); },
            ),
        ));
    }

    public function get_records() {
        $items = get_posts(array(
            'post_type' => self::POST_TYPE,
            'post_status' => 'private',
            'author' => get_current_user_id(),
            'numberposts' => 500,
            'orderby' => 'date',
            'order' => 'DESC',
        ));
        $result = array();
        foreach ($items as $item) {
            $data = json_decode($item->post_content, true);
            $result[] = array(
                'id' => $item->ID,
                'kind' => get_post_meta($item->ID, '_wccc_kind', true),
                'title' => $item->post_title,
                'data' => is_array($data) ? $data : array(),
                'created' => get_post_time('c', true, $item),
            );
        }
        return rest_ensure_response($result);
    }

    public function save_record(WP_REST_Request $request) {
        $body = $request->get_json_params();
        if (!is_array($body)) {
            return new WP_Error('wccc_invalid_data', 'Please provide a valid record.', array('status' => 400));
        }
        $allowed = array('conference', 'session', 'contact', 'exhibitor', 'task', 'idea');
        $kind = isset($body['kind']) ? sanitize_key($body['kind']) : '';
        if (!in_array($kind, $allowed, true)) {
            return new WP_Error('wccc_invalid_kind', 'That record type is not supported.', array('status' => 400));
        }
        $title = isset($body['title']) ? sanitize_text_field($body['title']) : '';
        if ($title === '') {
            return new WP_Error('wccc_missing_title', 'Please add a title or name.', array('status' => 400));
        }
        $data = isset($body['data']) && is_array($body['data']) ? $this->clean_data($body['data']) : array();
        $id = isset($body['id']) ? absint($body['id']) : 0;
        $postarr = array(
            'post_type' => self::POST_TYPE,
            'post_status' => 'private',
            'post_title' => $title,
            'post_content' => wp_json_encode($data),
            'post_author' => get_current_user_id(),
        );
        if ($id) {
            $existing = get_post($id);
            if (!$existing || $existing->post_type !== self::POST_TYPE || (int) $existing->post_author !== get_current_user_id()) {
                return new WP_Error('wccc_not_found', 'Record not found.', array('status' => 404));
            }
            $postarr['ID'] = $id;
            $saved_id = wp_update_post($postarr, true);
        } else {
            $saved_id = wp_insert_post($postarr, true);
        }
        if (is_wp_error($saved_id)) { return $saved_id; }
        update_post_meta($saved_id, '_wccc_kind', $kind);
        return rest_ensure_response(array('id' => $saved_id, 'kind' => $kind, 'title' => $title, 'data' => $data));
    }

    private function clean_data($value) {
        $clean = array();
        foreach ($value as $key => $item) {
            $key = sanitize_key($key);
            if (is_array($item)) {
                $clean[$key] = $this->clean_data($item);
            } elseif (is_bool($item) || is_numeric($item) || $item === null) {
                $clean[$key] = $item;
            } else {
                $clean[$key] = sanitize_textarea_field((string) $item);
            }
        }
        return $clean;
    }

    public function delete_record(WP_REST_Request $request) {
        $id = absint($request['id']);
        $item = get_post($id);
        if (!$item || $item->post_type !== self::POST_TYPE || (int) $item->post_author !== get_current_user_id()) {
            return new WP_Error('wccc_not_found', 'Record not found.', array('status' => 404));
        }
        wp_delete_post($id, true);
        return rest_ensure_response(array('deleted' => true));
    }
}

new WC_Conference_Companion();
