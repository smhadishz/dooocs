<?php get_header(); ?>

<main class="site-content">
    <!-- Enhanced Project Management Hero Section -->
    <section class="hero-section relative overflow-hidden">
        <div class="hero-content">
            <div class="text-center space-y-8 animate-fade-in">
                <!-- Animated Logo -->
                <div class="animate-float">
                    <svg width="80" height="80" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="mx-auto mb-6">
                        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#gradient)" />
                        <path d="M18 36.5l8.5 8.5L46 25.5" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:hsl(var(--primary));stop-opacity:1" />
                                <stop offset="100%" style="stop-color:hsl(var(--primary-glow));stop-opacity:1" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                
                <h1 class="hero-title animate-slide-in-up animate-delay-200">
                    <span class="gradient-text">بلاگ</span> پلنو
                </h1>
                <p class="hero-description animate-slide-in-up animate-delay-300">
                    از آخرین مقالات، اخبار و نکات مفید در زمینه مدیریت پروژه و بهره‌وری مطلع شوید
                </p>
                
                <!-- Enhanced Search Box with Animation -->
                <div class="max-w-2xl mx-auto animate-scale-in animate-delay-400">
                    <div class="relative group">
                        <input 
                            type="text" 
                            placeholder="جستجو در مقالات..." 
                            class="w-full px-6 py-4 pl-12 bg-white/90 backdrop-blur-sm border border-border rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg transition-all duration-300 group-hover:shadow-xl"
                        >
                        <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-muted-foreground transition-colors group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>
                
                <!-- Quick Action Buttons -->
                <div class="flex flex-wrap justify-center gap-4 animate-slide-in-up animate-delay-500">
                    <a href="#dashboard" class="btn btn-hero">
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                        مشاهده داشبورد
                    </a>
                    <a href="#articles" class="btn btn-glass">
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                        </svg>
                        مقالات جدید
                    </a>
                </div>
            </div>
        </div>
        
        <!-- Animated Background Elements -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
            <div class="absolute top-40 right-20 w-16 h-16 bg-primary/5 rounded-full animate-float animate-delay-200"></div>
            <div class="absolute bottom-20 left-1/4 w-12 h-12 bg-primary/15 rounded-full animate-float animate-delay-400"></div>
        </div>
    </section>

    <!-- Project Management Dashboard -->
    <section id="dashboard" class="py-16 bg-background">
        <div class="container">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold mb-4">داشبورد مدیریت پروژه</h2>
                <p class="text-muted-foreground text-lg">آمار و اطلاعات کلیدی در یک نگاه</p>
            </div>
            
            <!-- Metrics Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div class="metric-card">
                    <div class="metric-value"><?php echo wp_count_posts()->publish; ?></div>
                    <div class="metric-label">مقالات منتشر شده</div>
                    <div class="mt-2">
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="85"></div>
                        </div>
                    </div>
                </div>
                
                <div class="metric-card">
                    <div class="metric-value"><?php echo count(get_categories()); ?></div>
                    <div class="metric-label">دسته‌بندی‌ها</div>
                    <div class="mt-2">
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="92"></div>
                        </div>
                    </div>
                </div>
                
                <div class="metric-card">
                    <div class="metric-value"><?php echo wp_count_posts()->publish * 150; ?></div>
                    <div class="metric-label">بازدید کل</div>
                    <div class="mt-2">
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="78"></div>
                        </div>
                    </div>
                </div>
                
                <div class="metric-card">
                    <div class="metric-value">98%</div>
                    <div class="metric-label">رضایت کاربران</div>
                    <div class="mt-2">
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="98"></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Project Status Overview -->
            <div class="project-dashboard mb-12">
                <h3 class="text-2xl font-bold mb-6">وضعیت پروژه‌ها</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="project-card">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-lg font-semibold">مقالات در حال نگارش</h4>
                            <span class="project-status pending">
                                <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                در حال انجام
                            </span>
                        </div>
                        <p class="text-muted-foreground mb-4">۵ مقاله در حال نگارش و ویرایش</p>
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="65"></div>
                        </div>
                        <div class="flex justify-between text-sm text-muted-foreground mt-2">
                            <span>۶۵% تکمیل شده</span>
                            <span>مهلت: ۱۵ روز</span>
                        </div>
                    </div>
                    
                    <div class="project-card">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-lg font-semibold">قالب‌های جدید</h4>
                            <span class="project-status active">
                                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                فعال
                            </span>
                        </div>
                        <p class="text-muted-foreground mb-4">۳ قالب جدید در حال توسعه</p>
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="40"></div>
                        </div>
                        <div class="flex justify-between text-sm text-muted-foreground mt-2">
                            <span>۴۰% تکمیل شده</span>
                            <span>مهلت: ۳۰ روز</span>
                        </div>
                    </div>
                    
                    <div class="project-card">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-lg font-semibold">بهینه‌سازی SEO</h4>
                            <span class="project-status completed">
                                <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                تکمیل شده
                            </span>
                        </div>
                        <p class="text-muted-foreground mb-4">بهینه‌سازی کامل انجام شده</p>
                        <div class="project-progress">
                            <div class="project-progress-bar" data-progress="100"></div>
                        </div>
                        <div class="flex justify-between text-sm text-muted-foreground mt-2">
                            <span>۱۰۰% تکمیل شده</span>
                            <span>تکمیل شده</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Trending Searches -->
    <section class="py-12 bg-secondary">
        <div class="container">
            <h2 class="text-2xl font-bold mb-6 text-center">جستجوهای پرطرفدار</h2>
            <div class="flex flex-wrap justify-center gap-3">
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    مدیریت پروژه
                </span>
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    بهره‌وری تیمی
                </span>
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    ابزارهای همکاری
                </span>
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    مدیریت زمان
                </span>
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    هوش مصنوعی
                </span>
                <span class="px-4 py-2 bg-primary-soft text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-105">
                    اتوماسیون
                </span>
            </div>
        </div>
    </section>

    <!-- Kanban Style Categories -->
    <section class="py-16">
        <div class="container">
            <h2 class="text-3xl font-bold mb-12 text-center">دسته‌بندی مقالات</h2>
            
            <!-- Kanban Board -->
            <div class="kanban-board">
                <div class="kanban-column">
                    <div class="kanban-header">
                        <h3 class="kanban-title">مقالات جدید</h3>
                        <span class="kanban-count"><?php echo wp_count_posts()->publish; ?></span>
                    </div>
                    <?php
                    $recent_posts = new WP_Query([
                        'posts_per_page' => 4,
                        'post_status' => 'publish',
                        'orderby' => 'date',
                        'order' => 'DESC'
                    ]);
                    
                    if ($recent_posts->have_posts()) :
                        while ($recent_posts->have_posts()) : $recent_posts->the_post();
                    ?>
                    <div class="kanban-item" id="post-<?php the_ID(); ?>">
                        <div class="flex items-center justify-between mb-2">
                            <span class="priority-badge high">جدید</span>
                            <span class="text-xs text-muted-foreground"><?php echo get_the_date('j M'); ?></span>
                        </div>
                        <h4 class="font-semibold text-sm mb-2 line-clamp-2">
                            <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                <?php the_title(); ?>
                            </a>
                        </h4>
                        <p class="text-xs text-muted-foreground line-clamp-2">
                            <?php echo wp_trim_words(get_the_excerpt(), 15); ?>
                        </p>
                        <div class="flex items-center justify-between mt-3">
                            <div class="flex items-center space-x-2 space-x-reverse">
                                <div class="team-avatar bg-primary text-white text-xs flex items-center justify-center">
                                    <?php echo substr(get_the_author(), 0, 1); ?>
                                </div>
                                <span class="text-xs text-muted-foreground"><?php the_author(); ?></span>
                            </div>
                            <div class="flex items-center text-xs text-muted-foreground">
                                <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                                <?php echo rand(50, 500); ?>
                            </div>
                        </div>
                    </div>
                    <?php 
                        endwhile;
                        wp_reset_postdata();
                    endif;
                    ?>
                </div>
                
                <div class="kanban-column">
                    <div class="kanban-header">
                        <h3 class="kanban-title">محبوب‌ترین</h3>
                        <span class="kanban-count"><?php echo wp_count_posts()->publish; ?></span>
                    </div>
                    <?php
                    $popular_posts = new WP_Query([
                        'posts_per_page' => 4,
                        'post_status' => 'publish',
                        'meta_key' => 'post_views_count',
                        'orderby' => 'meta_value_num',
                        'order' => 'DESC'
                    ]);
                    
                    if ($popular_posts->have_posts()) :
                        while ($popular_posts->have_posts()) : $popular_posts->the_post();
                    ?>
                    <div class="kanban-item" id="popular-<?php the_ID(); ?>">
                        <div class="flex items-center justify-between mb-2">
                            <span class="priority-badge medium">محبوب</span>
                            <span class="text-xs text-muted-foreground"><?php echo get_the_date('j M'); ?></span>
                        </div>
                        <h4 class="font-semibold text-sm mb-2 line-clamp-2">
                            <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                <?php the_title(); ?>
                            </a>
                        </h4>
                        <p class="text-xs text-muted-foreground line-clamp-2">
                            <?php echo wp_trim_words(get_the_excerpt(), 15); ?>
                        </p>
                        <div class="flex items-center justify-between mt-3">
                            <div class="flex items-center space-x-2 space-x-reverse">
                                <div class="team-avatar bg-green-500 text-white text-xs flex items-center justify-center">
                                    <?php echo substr(get_the_author(), 0, 1); ?>
                                </div>
                                <span class="text-xs text-muted-foreground"><?php the_author(); ?></span>
                            </div>
                            <div class="flex items-center text-xs text-muted-foreground">
                                <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                <?php echo rand(100, 1000); ?>
                            </div>
                        </div>
                    </div>
                    <?php 
                        endwhile;
                        wp_reset_postdata();
                    endif;
                    ?>
                </div>
                
                <div class="kanban-column">
                    <div class="kanban-header">
                        <h3 class="kanban-title">در حال بررسی</h3>
                        <span class="kanban-count"><?php echo wp_count_posts()->draft; ?></span>
                    </div>
                    <?php
                    $draft_posts = new WP_Query([
                        'posts_per_page' => 4,
                        'post_status' => 'draft',
                        'orderby' => 'date',
                        'order' => 'DESC'
                    ]);
                    
                    if ($draft_posts->have_posts()) :
                        while ($draft_posts->have_posts()) : $draft_posts->the_post();
                    ?>
                    <div class="kanban-item" id="draft-<?php the_ID(); ?>">
                        <div class="flex items-center justify-between mb-2">
                            <span class="priority-badge low">پیش‌نویس</span>
                            <span class="text-xs text-muted-foreground"><?php echo get_the_date('j M'); ?></span>
                        </div>
                        <h4 class="font-semibold text-sm mb-2 line-clamp-2">
                            <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                <?php the_title(); ?>
                            </a>
                        </h4>
                        <p class="text-xs text-muted-foreground line-clamp-2">
                            <?php echo wp_trim_words(get_the_excerpt(), 15); ?>
                        </p>
                        <div class="flex items-center justify-between mt-3">
                            <div class="flex items-center space-x-2 space-x-reverse">
                                <div class="team-avatar bg-yellow-500 text-white text-xs flex items-center justify-center">
                                    <?php echo substr(get_the_author(), 0, 1); ?>
                                </div>
                                <span class="text-xs text-muted-foreground"><?php the_author(); ?></span>
                            </div>
                            <div class="deadline-indicator warning">
                                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                در انتظار
                            </div>
                        </div>
                    </div>
                    <?php 
                        endwhile;
                        wp_reset_postdata();
                    else:
                    ?>
                    <div class="kanban-item">
                        <div class="text-center py-8">
                            <svg class="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            <p class="text-sm text-muted-foreground">هیچ پیش‌نویسی وجود ندارد</p>
                        </div>
                    </div>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- Timeline View for Latest Blog Posts -->
    <section id="articles" class="py-16 bg-background">
        <div class="container">
            <div class="flex justify-between items-center mb-12">
                <h2 class="text-3xl font-bold">آخرین مقالات</h2>
                <a href="/blog" class="btn btn-glass">مشاهده همه</a>
            </div>
            
            <!-- Timeline Layout -->
            <div class="timeline">
                <?php 
                $latest_posts = new WP_Query([
                    'posts_per_page' => 6,
                    'post_status' => 'publish',
                    'orderby' => 'date',
                    'order' => 'DESC'
                ]);
                
                if ($latest_posts->have_posts()) :
                    $post_count = 0;
                    while ($latest_posts->have_posts()) : $latest_posts->the_post(); 
                        $post_count++;
                        $is_even = $post_count % 2 === 0;
                ?>
                    <div class="timeline-item <?php echo $is_even ? 'timeline-item-right' : 'timeline-item-left'; ?>">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center space-x-2 space-x-reverse">
                                    <div class="team-avatar bg-primary text-white text-sm flex items-center justify-center">
                                        <?php echo substr(get_the_author(), 0, 1); ?>
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium"><?php the_author(); ?></p>
                                        <p class="text-xs text-muted-foreground"><?php echo get_the_date('j F Y'); ?></p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-2 space-x-reverse">
                                    <?php
                                    $categories = get_the_category();
                                    if ($categories) {
                                        $category = $categories[0];
                                    ?>
                                    <span class="priority-badge medium"><?php echo esc_html($category->name); ?></span>
                                    <?php } ?>
                                    <div class="flex items-center text-xs text-muted-foreground">
                                        <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                        <?php echo rand(100, 999); ?>
                                    </div>
                                </div>
                            </div>
                            
                            <h3 class="text-xl font-semibold mb-3">
                                <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                    <?php the_title(); ?>
                                </a>
                            </h3>
                            
                            <p class="text-muted-foreground mb-4 line-clamp-3">
                                <?php echo wp_trim_words(get_the_excerpt(), 25); ?>
                            </p>
                            
                            <div class="flex items-center justify-between">
                                <a href="<?php the_permalink(); ?>" class="btn btn-hero">
                                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                    </svg>
                                    مطالعه مقاله
                                </a>
                                
                                <div class="flex items-center space-x-4 space-x-reverse text-sm text-muted-foreground">
                                    <div class="flex items-center">
                                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <?php echo planooo_calculate_read_time(get_the_content()); ?>
                                    </div>
                                    <div class="flex items-center">
                                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                        </svg>
                                        <?php echo rand(10, 99); ?>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                <?php 
                    endwhile;
                    wp_reset_postdata();
                else : ?>
                    <div class="timeline-item">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content text-center py-12">
                            <svg class="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            <h3 class="text-xl font-semibold mb-4">هنوز مقاله‌ای منتشر نشده</h3>
                            <p class="text-muted-foreground">به زودی مقالات جدیدی اضافه خواهند شد.</p>
                        </div>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <!-- Enhanced Newsletter Section -->
    <section class="py-16 bg-gradient-to-br from-primary/5 via-primary-soft to-primary/10 relative overflow-hidden">
        <div class="container text-center relative z-10">
            <div class="max-w-3xl mx-auto">
                <h2 class="text-3xl font-bold mb-4 animate-fade-in">از آخرین مقالات مطلع شوید</h2>
                <p class="text-muted-foreground text-lg mb-8 animate-fade-in animate-delay-200">
                    در خبرنامه ما عضو شوید و مقالات جدید را در ایمیل خود دریافت کنید
                </p>
                
                <div class="max-w-md mx-auto animate-scale-in animate-delay-300">
                    <div class="relative group">
                        <input 
                            type="email" 
                            placeholder="ایمیل خود را وارد کنید" 
                            class="w-full px-6 py-4 pl-12 bg-white/90 backdrop-blur-sm border border-border rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg transition-all duration-300 group-hover:shadow-xl"
                        >
                        <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-muted-foreground transition-colors group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <button class="btn btn-hero mt-4 w-full animate-bounce animate-delay-400">
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                        </svg>
                        عضویت در خبرنامه
                    </button>
                </div>
                
                <div class="mt-8 flex justify-center items-center space-x-6 space-x-reverse text-sm text-muted-foreground animate-fade-in animate-delay-500">
                    <div class="flex items-center">
                        <svg class="w-4 h-4 ml-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        بدون اسپم
                    </div>
                    <div class="flex items-center">
                        <svg class="w-4 h-4 ml-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        لغو عضویت آسان
                    </div>
                    <div class="flex items-center">
                        <svg class="w-4 h-4 ml-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        هفتگی
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Animated Background Elements -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-10 right-10 w-32 h-32 bg-primary/5 rounded-full animate-float"></div>
            <div class="absolute bottom-10 left-10 w-24 h-24 bg-primary/10 rounded-full animate-float animate-delay-300"></div>
            <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full animate-float animate-delay-600"></div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
