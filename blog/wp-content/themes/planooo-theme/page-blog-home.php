<?php
/**
 * Template Name: Blog Homepage
 * 
 * This is a custom template for the main blog homepage inspired by ClickUp blog
 */

get_header(); ?>

<main class="min-h-screen bg-background">
    <!-- Hero Section -->
    <section class="hero-section bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
        <div class="container mx-auto px-4 py-16">
            <div class="text-center max-w-4xl mx-auto">
                <h1 class="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                    نکات مدیریت پروژه و روندها
                </h1>
                <p class="text-xl text-muted-foreground mb-8 leading-relaxed">
                    به خبرنامه WriteClick بپیوندید و نکات بهره‌وری را از متخصصان سراسر جهان دریافت کنید
                </p>
                
                <!-- Newsletter Signup -->
                <div class="newsletter-signup max-w-md mx-auto">
                    <div class="flex flex-col sm:flex-row gap-3">
                        <input type="email" 
                               placeholder="آدرس ایمیل" 
                               class="flex-1 px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                        <button class="btn btn-hero px-8 py-3 whitespace-nowrap">
                            اشتراک
                        </button>
                    </div>
                    <p class="text-sm text-muted-foreground mt-3">رایگان و بدون اسپم</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Featured Article -->
    <section class="featured-article py-16">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div class="featured-content">
                    <div class="mb-4">
                        <span class="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                            مدیریت پروژه
                        </span>
                    </div>
                    <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                        از آشفتگی تا وضوح: راهنمای مدیر پروژه برای اجرای مبتنی بر هوش مصنوعی
                    </h2>
                    <p class="text-lg text-muted-foreground mb-6 leading-relaxed">
                        کشف کنید که چگونه هوش مصنوعی می‌تواند مدیریت پروژه شما را متحول کند و تیم شما را به سطوح جدیدی از بهره‌وری برساند.
                    </p>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="flex items-center gap-2">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                                 alt="Jacqui Tripoli" 
                                 class="w-10 h-10 rounded-full">
                            <span class="text-sm text-muted-foreground">Jacqui Tripoli</span>
                        </div>
                        <span class="text-sm text-muted-foreground">•</span>
                        <span class="text-sm text-muted-foreground">7 دقیقه مطالعه</span>
                    </div>
                    <a href="#" class="btn btn-hero inline-flex items-center gap-2">
                        مطالعه مقاله
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </a>
                </div>
                <div class="featured-image">
                    <div class="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center">
                        <svg class="w-32 h-32 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Topics Section -->
    <section class="topics-section py-16 bg-card/50">
        <div class="container mx-auto px-4">
            <h2 class="text-3xl font-bold text-foreground text-center mb-12">موضوعات</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">هوش مصنوعی</h3>
                    </div>
                </a>
                
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">Agile</h3>
                    </div>
                </a>
                
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">مدیریت پروژه</h3>
                    </div>
                </a>
                
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">مدیریت زمان</h3>
                    </div>
                </a>
                
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">بهره‌وری</h3>
                    </div>
                </a>
                
                <a href="#" class="topic-card group">
                    <div class="bg-background border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300">
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-semibold text-foreground group-hover:text-primary transition-colors">کار از راه دور</h3>
                    </div>
                </a>
            </div>
        </div>
    </section>

    <!-- Recent Articles -->
    <section class="recent-articles py-16">
        <div class="container mx-auto px-4">
            <div class="flex items-center justify-between mb-12">
                <h2 class="text-3xl font-bold text-foreground">آخرین مقالات</h2>
                <a href="<?php echo esc_url(home_url('/blog')); ?>" class="text-primary hover:text-primary-foreground font-medium transition-colors">
                    مشاهده همه مقالات
                </a>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <?php
                // Get recent posts
                $recent_posts = get_posts([
                    'post_type' => 'post',
                    'post_status' => 'publish',
                    'numberposts' => 6,
                    'orderby' => 'date',
                    'order' => 'DESC'
                ]);
                
                foreach ($recent_posts as $post) :
                    setup_postdata($post);
                    ?>
                    <article class="article-card bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                        <div class="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                            <?php if (has_post_thumbnail()) : ?>
                                <?php the_post_thumbnail('medium', ['class' => 'w-full h-full object-cover']); ?>
                            <?php else : ?>
                                <svg class="w-16 h-16 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                                </svg>
                            <?php endif; ?>
                        </div>
                        
                        <div class="p-6">
                            <div class="flex items-center gap-2 mb-3">
                                <?php
                                $categories = get_the_category();
                                if ($categories) :
                                    $category = $categories[0];
                                    ?>
                                    <span class="inline-block px-2 py-1 text-xs font-medium text-primary bg-primary/10 rounded-md">
                                        <?php echo esc_html($category->name); ?>
                                    </span>
                                <?php endif; ?>
                                <span class="text-sm text-muted-foreground">•</span>
                                <span class="text-sm text-muted-foreground"><?php echo get_the_date('j F Y'); ?></span>
                            </div>
                            
                            <h3 class="text-xl font-semibold text-foreground mb-3 line-clamp-2">
                                <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                    <?php the_title(); ?>
                                </a>
                            </h3>
                            
                            <p class="text-muted-foreground text-sm mb-4 line-clamp-3">
                                <?php echo wp_trim_words(get_the_excerpt(), 20, '...'); ?>
                            </p>
                            
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
                                         alt="Author" 
                                         class="w-8 h-8 rounded-full">
                                    <span class="text-sm text-muted-foreground"><?php the_author(); ?></span>
                                </div>
                                <a href="<?php the_permalink(); ?>" class="text-primary hover:text-primary-foreground font-medium transition-colors">
                                    مطالعه
                                </a>
                            </div>
                        </div>
                    </article>
                    <?php
                endforeach;
                wp_reset_postdata();
                ?>
            </div>
        </div>
    </section>

    <!-- Popular Articles -->
    <section class="popular-articles py-16 bg-card/50">
        <div class="container mx-auto px-4">
            <h2 class="text-3xl font-bold text-foreground text-center mb-12">مقالات محبوب</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <?php
                // Get popular posts based on views
                $popular_posts = get_posts([
                    'post_type' => 'post',
                    'post_status' => 'publish',
                    'numberposts' => 3,
                    'meta_key' => 'post_views_count',
                    'orderby' => 'meta_value_num',
                    'order' => 'DESC'
                ]);
                
                foreach ($popular_posts as $post) :
                    setup_postdata($post);
                    ?>
                    <article class="popular-article bg-background border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="flex-shrink-0">
                                <div class="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                                    <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    </svg>
                                </div>
                            </div>
                            <div class="flex-1 min-w-0">
                                <h3 class="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                                    <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                        <?php the_title(); ?>
                                    </a>
                                </h3>
                                <p class="text-muted-foreground text-sm mb-3 line-clamp-2">
                                    <?php echo wp_trim_words(get_the_excerpt(), 15, '...'); ?>
                                </p>
                                <div class="flex items-center justify-between text-sm">
                                    <span class="text-muted-foreground"><?php echo number_format(planooo_get_post_views(get_the_ID())); ?> بازدید</span>
                                    <a href="<?php the_permalink(); ?>" class="text-primary hover:text-primary-foreground font-medium transition-colors">
                                        مطالعه
                                    </a>
                                </div>
                            </div>
                        </div>
                    </article>
                    <?php
                endforeach;
                wp_reset_postdata();
                ?>
            </div>
        </div>
    </section>

    <!-- Newsletter CTA -->
    <section class="newsletter-cta py-16">
        <div class="container mx-auto px-4">
            <div class="bg-gradient-to-r from-primary/10 to-secondary/10 border border-border rounded-2xl p-12 text-center">
                <h2 class="text-3xl font-bold text-foreground mb-4">در خبرنامه ما مشترک شوید</h2>
                <p class="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    آخرین مقالات و نکات بهره‌وری را مستقیماً در ایمیل خود دریافت کنید
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                    <input type="email" 
                           placeholder="آدرس ایمیل" 
                           class="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <button class="btn btn-hero px-8 py-3 whitespace-nowrap">
                        اشتراک
                    </button>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
