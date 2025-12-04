<?php
/**
 * Planooo Project Management Theme Functions
 */

// Theme Setup
function planooo_theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('منوی اصلی', 'planooo'),
        'footer' => __('منوی فوتر', 'planooo'),
    ));
}
add_action('after_setup_theme', 'planooo_theme_setup');

// Enqueue styles and scripts
function planooo_enqueue_assets() {
    // Main theme stylesheet
    wp_enqueue_style('planooo-style', get_stylesheet_uri(), array(), '2.0.0');
    
    // Custom JavaScript
    wp_enqueue_script('planooo-script', get_template_directory_uri() . '/js/theme.js', array(), '2.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('planooo-script', 'planooo_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('planooo_nonce'),
    ));
}
add_action('wp_enqueue_scripts', 'planooo_enqueue_assets');

// Create sample projects on theme activation
function planooo_create_sample_projects() {
    // Check if projects already exist
    $existing_projects = get_posts(array(
        'post_type' => 'project',
        'numberposts' => 1,
    ));
    
    if (!empty($existing_projects)) {
        return; // Projects already exist
    }
    
    // Sample projects data
    $projects = array(
        array(
            'title' => 'طراحی وب‌سایت جدید',
            'content' => 'طراحی و توسعه وب‌سایت شرکتی با فناوری‌های مدرن و رابط کاربری زیبا',
            'status' => 'active',
            'progress' => 75,
            'deadline' => '2024-03-15',
            'team' => array('علی احمدی', 'سارا محمدی', 'محمد رضایی'),
        ),
        array(
            'title' => 'اپلیکیشن موبایل',
            'content' => 'توسعه اپلیکیشن iOS و Android برای مدیریت پروژه با قابلیت‌های پیشرفته',
            'status' => 'pending',
            'progress' => 30,
            'deadline' => '2024-04-30',
            'team' => array('رضا نوری', 'نازنین کریمی'),
        ),
        array(
            'title' => 'سیستم CRM',
            'content' => 'پیاده‌سازی سیستم مدیریت ارتباط با مشتری با قابلیت‌های تحلیلی',
            'status' => 'completed',
            'progress' => 100,
            'deadline' => '2024-01-20',
            'team' => array('فاطمه حسینی', 'حسن مرادی'),
        ),
    );
    
    foreach ($projects as $project_data) {
        $post_id = wp_insert_post(array(
            'post_title' => $project_data['title'],
            'post_content' => $project_data['content'],
            'post_status' => 'publish',
            'post_type' => 'project',
        ));
        
        if ($post_id) {
            // Add custom fields
            update_post_meta($post_id, 'project_status', $project_data['status']);
            update_post_meta($post_id, 'project_progress', $project_data['progress']);
            update_post_meta($post_id, 'project_deadline', $project_data['deadline']);
            update_post_meta($post_id, 'project_team', $project_data['team']);
        }
    }
}
add_action('after_switch_theme', 'planooo_create_sample_projects');

// Register custom post type for projects
function planooo_register_project_post_type() {
    $labels = array(
        'name' => 'پروژه‌ها',
        'singular_name' => 'پروژه',
        'menu_name' => 'پروژه‌ها',
        'add_new' => 'افزودن پروژه جدید',
        'add_new_item' => 'افزودن پروژه جدید',
        'edit_item' => 'ویرایش پروژه',
        'new_item' => 'پروژه جدید',
        'view_item' => 'مشاهده پروژه',
        'search_items' => 'جستجوی پروژه‌ها',
        'not_found' => 'پروژه‌ای یافت نشد',
        'not_found_in_trash' => 'پروژه‌ای در سطل زباله یافت نشد',
    );
    
    $args = array(
        'labels' => $labels,
        'public' => true,
        'publicly_queryable' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'query_var' => true,
        'rewrite' => array('slug' => 'project'),
        'capability_type' => 'post',
        'has_archive' => true,
        'hierarchical' => false,
        'menu_position' => 5,
        'menu_icon' => 'dashicons-portfolio',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest' => true,
    );
    
    register_post_type('project', $args);
}
add_action('init', 'planooo_register_project_post_type');

// Register custom post type for tasks
function planooo_register_task_post_type() {
    $labels = array(
        'name' => 'وظایف',
        'singular_name' => 'وظیفه',
        'menu_name' => 'وظایف',
        'add_new' => 'افزودن وظیفه جدید',
        'add_new_item' => 'افزودن وظیفه جدید',
        'edit_item' => 'ویرایش وظیفه',
        'new_item' => 'وظیفه جدید',
        'view_item' => 'مشاهده وظیفه',
        'search_items' => 'جستجوی وظایف',
        'not_found' => 'وظیفه‌ای یافت نشد',
        'not_found_in_trash' => 'وظیفه‌ای در سطل زباله یافت نشد',
    );
    
    $args = array(
        'labels' => $labels,
        'public' => true,
        'publicly_queryable' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'query_var' => true,
        'rewrite' => array('slug' => 'task'),
        'capability_type' => 'post',
        'has_archive' => true,
        'hierarchical' => false,
        'menu_position' => 6,
        'menu_icon' => 'dashicons-yes-alt',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest' => true,
    );
    
    register_post_type('task', $args);
}
add_action('init', 'planooo_register_task_post_type');

// Add custom meta boxes for projects
function planooo_add_project_meta_boxes() {
    add_meta_box(
        'project_details',
        'جزئیات پروژه',
        'planooo_project_meta_box_callback',
        'project',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'planooo_add_project_meta_boxes');

function planooo_project_meta_box_callback($post) {
    wp_nonce_field('planooo_project_meta_box', 'planooo_project_meta_box_nonce');
    
    $status = get_post_meta($post->ID, 'project_status', true);
    $progress = get_post_meta($post->ID, 'project_progress', true);
    $deadline = get_post_meta($post->ID, 'project_deadline', true);
    $team = get_post_meta($post->ID, 'project_team', true);
    
    ?>
    <table class="form-table">
        <tr>
            <th><label for="project_status">وضعیت پروژه</label></th>
            <td>
                <select name="project_status" id="project_status">
                    <option value="pending" <?php selected($status, 'pending'); ?>>در انتظار</option>
                    <option value="active" <?php selected($status, 'active'); ?>>در حال انجام</option>
                    <option value="completed" <?php selected($status, 'completed'); ?>>تکمیل شده</option>
                    <option value="cancelled" <?php selected($status, 'cancelled'); ?>>لغو شده</option>
                </select>
            </td>
        </tr>
        <tr>
            <th><label for="project_progress">درصد پیشرفت</label></th>
            <td>
                <input type="number" name="project_progress" id="project_progress" value="<?php echo esc_attr($progress); ?>" min="0" max="100" />
                <span>%</span>
            </td>
        </tr>
        <tr>
            <th><label for="project_deadline">مهلت تحویل</label></th>
            <td>
                <input type="date" name="project_deadline" id="project_deadline" value="<?php echo esc_attr($deadline); ?>" />
            </td>
        </tr>
        <tr>
            <th><label for="project_team">اعضای تیم</label></th>
            <td>
                <textarea name="project_team" id="project_team" rows="3" cols="50"><?php echo esc_textarea(implode("\n", (array)$team)); ?></textarea>
                <p class="description">هر نام را در یک خط جداگانه وارد کنید</p>
            </td>
        </tr>
    </table>
    <?php
}

// Save project meta box data
function planooo_save_project_meta_box($post_id) {
    if (!isset($_POST['planooo_project_meta_box_nonce'])) {
        return;
    }
    
    if (!wp_verify_nonce($_POST['planooo_project_meta_box_nonce'], 'planooo_project_meta_box')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (isset($_POST['post_type']) && 'project' == $_POST['post_type']) {
        if (!current_user_can('edit_page', $post_id)) {
            return;
        }
    } else {
        if (!current_user_can('edit_post', $post_id)) {
            return;
        }
    }
    
    if (isset($_POST['project_status'])) {
        update_post_meta($post_id, 'project_status', sanitize_text_field($_POST['project_status']));
    }
    
    if (isset($_POST['project_progress'])) {
        update_post_meta($post_id, 'project_progress', intval($_POST['project_progress']));
    }
    
    if (isset($_POST['project_deadline'])) {
        update_post_meta($post_id, 'project_deadline', sanitize_text_field($_POST['project_deadline']));
    }
    
    if (isset($_POST['project_team'])) {
        $team = array_filter(array_map('trim', explode("\n", $_POST['project_team'])));
        update_post_meta($post_id, 'project_team', $team);
    }
}
add_action('save_post', 'planooo_save_project_meta_box');

// Custom dashboard widget
function planooo_dashboard_widget() {
    wp_add_dashboard_widget(
        'planooo_dashboard_widget',
        'وضعیت پروژه‌ها',
        'planooo_dashboard_widget_callback'
    );
}
add_action('wp_dashboard_setup', 'planooo_dashboard_widget');

function planooo_dashboard_widget_callback() {
    $projects = get_posts(array(
        'post_type' => 'project',
        'numberposts' => 5,
        'post_status' => 'publish',
    ));
    
    if (empty($projects)) {
        echo '<p>هیچ پروژه‌ای یافت نشد.</p>';
        return;
    }
    
    echo '<div class="planooo-dashboard-widget">';
    foreach ($projects as $project) {
        $status = get_post_meta($project->ID, 'project_status', true);
        $progress = get_post_meta($project->ID, 'project_progress', true);
        
        echo '<div class="project-item" style="margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">';
        echo '<h4><a href="' . get_edit_post_link($project->ID) . '">' . esc_html($project->post_title) . '</a></h4>';
        echo '<p>وضعیت: ' . esc_html($status) . '</p>';
        echo '<p>پیشرفت: ' . esc_html($progress) . '%</p>';
        echo '</div>';
    }
    echo '</div>';
}

// AJAX handler for project updates
function planooo_ajax_update_project() {
    check_ajax_referer('planooo_nonce', 'nonce');
    
    $post_id = intval($_POST['post_id']);
    $field = sanitize_text_field($_POST['field']);
    $value = sanitize_text_field($_POST['value']);
    
    if (update_post_meta($post_id, $field, $value)) {
        wp_send_json_success('به‌روزرسانی موفق');
    } else {
        wp_send_json_error('خطا در به‌روزرسانی');
    }
}
add_action('wp_ajax_update_project', 'planooo_ajax_update_project');

// Add custom CSS for admin
function planooo_admin_styles() {
    echo '<style>
        .planooo-dashboard-widget .project-item {
            background: #f9f9f9;
            border-left: 4px solid #0073aa;
        }
        .planooo-dashboard-widget .project-item h4 {
            margin: 0 0 5px 0;
        }
        .planooo-dashboard-widget .project-item p {
            margin: 0;
            font-size: 12px;
            color: #666;
        }
    </style>';
}
add_action('admin_head', 'planooo_admin_styles');

// Create pages automatically on theme activation
function planooo_create_pages() {
    // Check if pages already exist
    $pages_created = get_option('planooo_pages_created', false);
    
    if ($pages_created) {
        return; // Pages already created
    }
    
    $pages = array(
        array(
            'title' => 'محصول',
            'slug' => 'product',
            'template' => 'page-product.php',
            'content' => ''
        ),
        array(
            'title' => 'قیمت‌گذاری',
            'slug' => 'pricing',
            'template' => 'page-pricing.php',
            'content' => ''
        ),
        array(
            'title' => 'راه‌حل‌ها',
            'slug' => 'solutions',
            'template' => 'page-solutions.php',
            'content' => ''
        ),
        array(
            'title' => 'تماس با فروش',
            'slug' => 'contact-sales',
            'template' => 'page-contact-sales.php',
            'content' => ''
        ),
        array(
            'title' => 'یکپارچه‌سازی‌ها',
            'slug' => 'integrations',
            'template' => 'page.php',
            'content' => 'صفحه یکپارچه‌سازی‌ها'
        ),
        array(
            'title' => 'منابع',
            'slug' => 'resources',
            'template' => 'page.php',
            'content' => 'صفحه منابع'
        ),
        array(
            'title' => 'سازمانی',
            'slug' => 'enterprise',
            'template' => 'page.php',
            'content' => 'صفحه سازمانی'
        )
    );
    
    foreach ($pages as $page_data) {
        // Check if page already exists
        $page_exists = get_page_by_path($page_data['slug']);
        
        if (!$page_exists) {
            $page_id = wp_insert_post(array(
                'post_title' => $page_data['title'],
                'post_name' => $page_data['slug'],
                'post_content' => $page_data['content'],
                'post_status' => 'publish',
                'post_type' => 'page',
                'post_author' => 1,
                'comment_status' => 'closed',
                'ping_status' => 'closed'
            ));
            
            if ($page_id && !is_wp_error($page_id)) {
                // Set page template
                update_post_meta($page_id, '_wp_page_template', $page_data['template']);
            }
        }
    }
    
    // Mark pages as created
    update_option('planooo_pages_created', true);
    
    // Update permalink structure
    global $wp_rewrite;
    $wp_rewrite->set_permalink_structure('/%postname%/');
    flush_rewrite_rules();
}
add_action('after_switch_theme', 'planooo_create_pages');

// Add admin notice to manually trigger page creation
function planooo_admin_notice() {
    $pages_created = get_option('planooo_pages_created', false);
    
    if (!$pages_created && isset($_GET['planooo_create_pages'])) {
        planooo_create_pages();
        echo '<div class="notice notice-success is-dismissible"><p>صفحات با موفقیت ایجاد شدند!</p></div>';
    }
    
    if (!$pages_created && current_user_can('manage_options')) {
        $url = add_query_arg('planooo_create_pages', '1', admin_url());
        echo '<div class="notice notice-info"><p>برای ایجاد خودکار صفحات، <a href="' . esc_url($url) . '">اینجا کلیک کنید</a></p></div>';
    }
}
add_action('admin_notices', 'planooo_admin_notice');
?>