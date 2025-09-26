<?php
/**
 * Planooo Theme functions and definitions - EXACT React app styling
 */

if (!defined('_S_VERSION')) {
    define('_S_VERSION', '1.0.0');
}

/**
 * Sets up theme defaults and registers support for various WordPress features.
 */
function planooo_setup() {
    add_theme_support('automatic-feed-links');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
    add_theme_support('custom-logo', [
        'height'      => 250,
        'width'       => 250,
        'flex-width'  => true,
        'flex-height' => true,
    ]);
    add_theme_support('align-wide');
    add_theme_support('custom-background', [
        'default-color' => 'ffffff',
        'default-image' => '',
    ]);
    add_theme_support('custom-header', [
        'default-image'      => '',
        'default-text-color' => '000000',
        'width'              => 1000,
        'height'             => 250,
        'flex-width'         => true,
        'flex-height'        => true,
    ]);
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
    add_theme_support('customize-selective-refresh-widgets');
}
add_action('after_setup_theme', 'planooo_setup');

/**
 * Enqueue scripts and styles - EXACT from React app
 */
function planooo_scripts() {
    wp_enqueue_style('planooo-style', get_stylesheet_uri(), [], _S_VERSION);
    wp_enqueue_style('tailwindcss', 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css', [], '2.2.19');
    wp_enqueue_script('planooo-theme', get_template_directory_uri() . '/js/theme.js', [], _S_VERSION, true);
}
add_action('wp_enqueue_scripts', 'planooo_scripts');

/**
 * Track post views for popularity sorting
 */
function planooo_set_post_views($post_id) {
    $count_key = 'post_views_count';
    $count = get_post_meta($post_id, $count_key, true);
    if ($count == '') {
        $count = 0;
        delete_post_meta($post_id, $count_key);
        add_post_meta($post_id, $count_key, '0');
    } else {
        $count++;
        update_post_meta($post_id, $count_key, $count);
    }
}

function planooo_get_post_views($post_id) {
    $count_key = 'post_views_count';
    $count = get_post_meta($post_id, $count_key, true);
    if ($count == '') {
        delete_post_meta($post_id, $count_key);
        add_post_meta($post_id, $count_key, '0');
        return "0";
    }
    return $count;
}

/**
 * Get popular categories based on post views
 */
function planooo_get_popular_categories($limit = 10) {
    $categories = get_categories([
        'orderby' => 'count',
        'order' => 'DESC',
        'number' => $limit,
        'hide_empty' => true
    ]);
    
    // Sort by average post views
    $category_views = [];
    foreach ($categories as $category) {
        $posts = get_posts([
            'category' => $category->term_id,
            'numberposts' => -1,
            'post_status' => 'publish'
        ]);
        
        $total_views = 0;
        $post_count = count($posts);
        
        foreach ($posts as $post) {
            $total_views += (int)planooo_get_post_views($post->ID);
        }
        
        if ($post_count > 0) {
            $avg_views = $total_views / $post_count;
            $category_views[$category->term_id] = [
                'category' => $category,
                'avg_views' => $avg_views
            ];
        }
    }
    
    // Sort by average views
    uasort($category_views, function($a, $b) {
        return $b['avg_views'] <=> $a['avg_views'];
    });
    
    return array_slice($category_views, 0, $limit);
}

/**
 * Create sample articles on theme activation
 */
function planooo_create_sample_articles() {
    // Check if sample articles already exist
    $sample_posts = get_posts([
        'post_type' => 'post',
        'meta_key' => '_is_sample_article',
        'meta_value' => '1',
        'numberposts' => 1
    ]);
    
    if (!empty($sample_posts)) {
        return; // Sample articles already exist
    }
    
    $sample_articles = [
        [
            'title' => 'راهنمای کامل مدیریت پروژه با Planooo',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'مدیریت پروژه',
            'views' => 1250
        ],
        [
            'title' => 'بهترین شیوه‌های کار تیمی در محیط دیجیتال',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'کار تیمی',
            'views' => 980
        ],
        [
            'title' => 'نحوه استفاده از قالب‌های آماده برای افزایش بهره‌وری',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'قالب‌ها',
            'views' => 756
        ],
        [
            'title' => 'راهنمای شروع کار با داشبورد Planooo',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'آموزش',
            'views' => 2100
        ],
        [
            'title' => 'نکات کلیدی برای مدیریت زمان در پروژه‌های نرم‌افزاری',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'مدیریت زمان',
            'views' => 890
        ],
        [
            'title' => 'چگونه گزارش‌های تحلیلی دقیق تهیه کنیم',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'گزارش‌گیری',
            'views' => 650
        ],
        [
            'title' => 'راهنمای امنیت داده‌ها در پلتفرم‌های مدیریت پروژه',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'امنیت',
            'views' => 445
        ],
        [
            'title' => 'بهترین شیوه‌های ارتباط با مشتری در پروژه‌های بزرگ',
            'content' => 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
            'category' => 'ارتباط با مشتری',
            'views' => 1120
        ]
    ];
    
    foreach ($sample_articles as $article) {
        // Create category if it doesn't exist
        $category_id = wp_create_category($article['category']);
        
        // Create post
        $post_data = [
            'post_title' => $article['title'],
            'post_content' => $article['content'],
            'post_status' => 'publish',
            'post_author' => 1,
            'post_category' => [$category_id],
            'meta_input' => [
                '_is_sample_article' => '1',
                'post_views_count' => $article['views']
            ]
        ];
        
        $post_id = wp_insert_post($post_data);
        
        if ($post_id) {
            // Set initial view count
            update_post_meta($post_id, 'post_views_count', $article['views']);
        }
    }
}

// Create sample articles on theme activation
add_action('after_switch_theme', 'planooo_create_sample_articles');

/**
 * Track post views when single post is viewed
 */
function planooo_track_post_views() {
    if (is_single()) {
        planooo_set_post_views(get_the_ID());
    }
}
add_action('wp_head', 'planooo_track_post_views');

// Custom REST API endpoint for popular posts by views
function planooo_register_popular_posts_endpoint() {
    register_rest_route('planooo/v1', '/popular-posts', array(
        'methods' => 'GET',
        'callback' => 'planooo_get_popular_posts_api',
        'permission_callback' => '__return_true',
        'args' => array(
            'limit' => array(
                'default' => 6,
                'sanitize_callback' => 'absint',
                'validate_callback' => function($param) {
                    return is_numeric($param) && $param > 0 && $param <= 50;
                }
            ),
            'category' => array(
                'default' => null,
                'sanitize_callback' => 'absint',
                'validate_callback' => function($param) {
                    return is_numeric($param) && $param > 0;
                }
            )
        )
    ));
}
add_action('rest_api_init', 'planooo_register_popular_posts_endpoint');

function planooo_get_popular_posts_api($request) {
    $limit = $request->get_param('limit');
    $category = $request->get_param('category');
    
    $args = array(
        'post_type' => 'post',
        'post_status' => 'publish',
        'posts_per_page' => $limit,
        'meta_key' => 'post_views_count',
        'orderby' => 'meta_value_num',
        'order' => 'DESC',
        'meta_query' => array(
            array(
                'key' => 'post_views_count',
                'value' => '0',
                'compare' => '>',
                'type' => 'NUMERIC'
            )
        )
    );
    
    if ($category) {
        $args['cat'] = $category;
    }
    
    $query = new WP_Query($args);
    $posts = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $post_id = get_the_ID();
            
            $posts[] = array(
                'id' => $post_id,
                'title' => get_the_title(),
                'excerpt' => get_the_excerpt(),
                'content' => get_the_content(),
                'author' => get_the_author(),
                'author_id' => get_the_author_meta('ID'),
                'date' => get_the_date('c'),
                'formatted_date' => get_the_date('j F Y'),
                'slug' => get_post_field('post_name', $post_id),
                'link' => get_permalink(),
                'views' => planooo_get_post_views($post_id),
                'category' => get_the_category($post_id)[0]->name ?? 'عمومی',
                'category_id' => get_the_category($post_id)[0]->term_id ?? 0,
                'featured_image' => get_the_post_thumbnail_url($post_id, 'medium') ?: '',
                'read_time' => planooo_calculate_read_time(get_the_content())
            );
        }
        wp_reset_postdata();
    }
    
    return new WP_REST_Response($posts, 200);
}

// Calculate read time for posts
function planooo_calculate_read_time($content) {
    $words_per_minute = 200;
    $words = str_word_count(strip_tags($content));
    $minutes = ceil($words / $words_per_minute);
    return $minutes . ' دقیقه';
}

// Enable CORS for WordPress REST API
function planooo_enable_cors() {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        status_header(200);
        exit();
    }
}
add_action('init', 'planooo_enable_cors');
