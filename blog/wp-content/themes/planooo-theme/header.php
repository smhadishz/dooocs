<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <header class="site-header">
        <div class="container">
            <div class="header-content">
                <div class="flex items-center">
                    <div class="site-title flex items-center gap-2">
                        <a href="<?php echo esc_url(home_url('/')); ?>" rel="home" aria-label="خانه" class="flex items-center">
                            <svg width="28" height="28" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                                <rect x="4" y="4" width="56" height="56" rx="16" fill="#4169E1" />
                                <path d="M18 36.5l8.5 8.5L46 25.5" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <span class="sr-only"><?php bloginfo('name'); ?></span>
                        </a>
                    </div>
                    
                    <!-- Dark Mode Toggle next to logo -->
                    <div class="ml-3">
                        <button id="dark-mode-toggle" 
                                class="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                style="margin-right: 10px;"
                                aria-label="تغییر حالت تاریک/روشن"
                                aria-checked="false"
                                role="switch"
                                title="تغییر حالت تاریک/روشن">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                
                <div class="main-navigation">
                    <div class="ml-10 flex items-baseline space-x-8">
                        <a href="/templates" class="text-muted-foreground hover:text-foreground transition-colors">
                            قالب‌ها
                        </a>
                        <a href="/blog" class="text-muted-foreground hover:text-foreground transition-colors">
                            بلاگ
                        </a>
                        <a href="/docs" class="text-muted-foreground hover:text-foreground transition-colors">
                            مستندات
                        </a>
                        
                        <!-- Dynamic Categories Menu -->
                        <div class="relative group">
                            <button class="text-muted-foreground hover:text-foreground transition-colors flex items-center">
                                دسته‌بندی‌ها
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </button>
                            <div class="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                <div class="p-4 space-y-2">
                                    <?php
                                    $popular_categories = planooo_get_popular_categories(8);
                                    foreach ($popular_categories as $cat_data) {
                                        $category = $cat_data['category'];
                                        $avg_views = round($cat_data['avg_views']);
                                        ?>
                                        <a href="<?php echo esc_url(get_category_link($category->term_id)); ?>" 
                                           class="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors">
                                            <div class="flex justify-between items-center">
                                                <span><?php echo esc_html($category->name); ?></span>
                                                <span class="text-xs text-muted-foreground"><?php echo number_format($avg_views); ?> بازدید</span>
                                            </div>
                                        </a>
                                        <?php
                                    }
                                    ?>
                                    <div class="border-t border-border pt-2 mt-2">
                                        <a href="<?php echo esc_url(home_url('/blog')); ?>" 
                                           class="block px-3 py-2 text-sm text-primary hover:text-primary-foreground hover:bg-primary rounded-md transition-colors">
                                            مشاهده همه دسته‌بندی‌ها
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="hidden md:flex items-center space-x-4">
                    <a href="https://app.planooo.com/login" class="btn btn-ghost">ورود</a>
                    <a href="https://app.planooo.com/signup" class="btn btn-ghost">شروع رایگان</a>
                </div>
                
                <div class="md:hidden">
                    <button class="btn btn-ghost" onclick="toggleMobileMenu()">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="md:hidden hidden">
                <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
                    <a href="/templates" class="block px-3 py-2 text-muted-foreground hover:text-foreground">
                        قالب‌ها
                    </a>
                    <a href="/blog" class="block px-3 py-2 text-muted-foreground hover:text-foreground">
                        بلاگ
                    </a>
                    <a href="/docs" class="block px-3 py-2 text-muted-foreground hover:text-foreground">
                        مستندات
                    </a>
                    
                    <!-- Mobile Categories -->
                    <div class="px-3 py-2">
                        <div class="text-sm font-medium text-muted-foreground mb-2">دسته‌بندی‌ها</div>
                        <?php
                        $mobile_categories = planooo_get_popular_categories(6);
                        foreach ($mobile_categories as $cat_data) {
                            $category = $cat_data['category'];
                            ?>
                            <a href="<?php echo esc_url(get_category_link($category->term_id)); ?>" 
                               class="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground">
                                <?php echo esc_html($category->name); ?>
                            </a>
                            <?php
                        }
                        ?>
                    </div>
                    
                    <div class="px-3 py-2 space-y-2">
                        <!-- Mobile Dark Mode Toggle -->
                        <button id="mobile-dark-mode-toggle" 
                                class="btn btn-ghost w-full justify-start"
                                aria-label="تغییر حالت تاریک/روشن">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                            </svg>
                            حالت تاریک
                        </button>
                        
                        <a href="https://app.planooo.com/login" class="btn btn-ghost w-full">ورود</a>
                        <a href="https://app.planooo.com/signup" class="btn btn-ghost w-full">شروع رایگان</a>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <div id="content" class="site-content">
