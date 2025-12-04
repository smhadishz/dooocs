<?php
/**
 * Setup script to create pages automatically
 * Run this file once by visiting: http://localhost:8080/setup-pages.php
 */

// Load WordPress
require_once(__DIR__ . '/wp-load.php');

// Check if user is admin (optional security check)
if (!current_user_can('manage_options')) {
    die('Access denied. Please login as admin first.');
}

echo '<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>راه‌اندازی صفحات Planooo</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            border-bottom: 3px solid #0073aa;
            padding-bottom: 10px;
        }
        .success {
            background: #d4edda;
            border: 1px solid #c3e6cb;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        .error {
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            color: #721c24;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        .info {
            background: #d1ecf1;
            border: 1px solid #bee5eb;
            color: #0c5460;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        ul {
            list-style: none;
            padding: 0;
        }
        li {
            padding: 8px;
            margin: 5px 0;
            background: #f8f9fa;
            border-radius: 4px;
        }
        a {
            color: #0073aa;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 راه‌اندازی صفحات Planooo</h1>';

// Define pages to create
$pages = array(
    array(
        'title' => 'محصول',
        'slug' => 'product',
        'template' => 'page-product.php'
    ),
    array(
        'title' => 'قیمت‌گذاری',
        'slug' => 'pricing',
        'template' => 'page-pricing.php'
    ),
    array(
        'title' => 'راه‌حل‌ها',
        'slug' => 'solutions',
        'template' => 'page-solutions.php'
    ),
    array(
        'title' => 'تماس با فروش',
        'slug' => 'contact-sales',
        'template' => 'page-contact-sales.php'
    ),
    array(
        'title' => 'یکپارچه‌سازی‌ها',
        'slug' => 'integrations',
        'template' => 'page.php'
    ),
    array(
        'title' => 'منابع',
        'slug' => 'resources',
        'template' => 'page.php'
    ),
    array(
        'title' => 'سازمانی',
        'slug' => 'enterprise',
        'template' => 'page.php'
    )
);

$created = array();
$skipped = array();
$errors = array();

// Create pages
foreach ($pages as $page_data) {
    // Check if page already exists
    $page_exists = get_page_by_path($page_data['slug']);
    
    if ($page_exists) {
        $skipped[] = $page_data['title'] . ' (قبلاً ایجاد شده)';
        continue;
    }
    
    $page_id = wp_insert_post(array(
        'post_title' => $page_data['title'],
        'post_name' => $page_data['slug'],
        'post_content' => '',
        'post_status' => 'publish',
        'post_type' => 'page',
        'post_author' => 1,
        'comment_status' => 'closed',
        'ping_status' => 'closed'
    ));
    
    if ($page_id && !is_wp_error($page_id)) {
        // Set page template
        update_post_meta($page_id, '_wp_page_template', $page_data['template']);
        $created[] = $page_data['title'] . ' - <a href="' . get_permalink($page_id) . '" target="_blank">مشاهده</a>';
    } else {
        $errors[] = 'خطا در ایجاد: ' . $page_data['title'];
    }
}

// Update permalink structure
global $wp_rewrite;
$wp_rewrite->set_permalink_structure('/%postname%/');
flush_rewrite_rules();

// Display results
if (!empty($created)) {
    echo '<div class="success">';
    echo '<h2>✅ صفحات ایجاد شده:</h2>';
    echo '<ul>';
    foreach ($created as $page) {
        echo '<li>' . $page . '</li>';
    }
    echo '</ul>';
    echo '</div>';
}

if (!empty($skipped)) {
    echo '<div class="info">';
    echo '<h2>ℹ️ صفحات موجود:</h2>';
    echo '<ul>';
    foreach ($skipped as $page) {
        echo '<li>' . $page . '</li>';
    }
    echo '</ul>';
    echo '</div>';
}

if (!empty($errors)) {
    echo '<div class="error">';
    echo '<h2>❌ خطاها:</h2>';
    echo '<ul>';
    foreach ($errors as $error) {
        echo '<li>' . $error . '</li>';
    }
    echo '</ul>';
    echo '</div>';
}

echo '<div class="info">';
echo '<h2>🔗 لینک‌های مفید:</h2>';
echo '<ul>';
echo '<li><a href="' . home_url() . '" target="_blank">مشاهده سایت</a></li>';
echo '<li><a href="' . admin_url() . '" target="_blank">پنل مدیریت</a></li>';
echo '<li><a href="' . admin_url('edit.php?post_type=page') . '" target="_blank">مدیریت صفحات</a></li>';
echo '</ul>';
echo '</div>';

echo '<div class="success">';
echo '<p><strong>تبریک! راه‌اندازی با موفقیت انجام شد.</strong></p>';
echo '<p>حالا می‌توانید این فایل (setup-pages.php) را حذف کنید.</p>';
echo '</div>';

echo '
    </div>
</body>
</html>';
?>

