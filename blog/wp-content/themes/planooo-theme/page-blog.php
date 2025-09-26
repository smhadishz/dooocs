<?php
/**
 * Template Name: Blog
 * 
 * This is a custom template for displaying all blog posts
 */

get_header(); ?>

<main class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
        <!-- Hero Section (React-like) -->
        <div class="text-center mb-12 pt-24">
            <h1 class="text-5xl lg:text-6xl font-bold mb-8">بلاگ پلنو</h1>
            <p class="text-xl text-muted-foreground mb-8">آخرین اخبار، راهنماها و نکات برای بهبود بهره‌وری</p>
            <form method="get" action="<?php echo esc_url(get_permalink()); ?>" class="max-w-md mx-auto">
                <div class="relative">
                    <input type="search" name="q" value="<?php echo esc_attr($_GET['q'] ?? ''); ?>" placeholder="جستجو در مقالات..." class="w-full pr-10 px-4 py-2 rounded-md border border-border bg-card text-foreground" />
                    <?php if (!empty($_GET['q'])) : ?>
                        <a href="<?php echo esc_url(get_permalink()); ?>" class="absolute left-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 text-muted-foreground">✕</a>
                    <?php endif; ?>
                </div>
            </form>
            <?php if (!empty($_GET['q'])) : ?>
                <div class="mt-4 text-sm text-muted-foreground">
                    نتایج جستجو برای: <span class="font-medium"><?php echo esc_html($_GET['q']); ?></span>
                    <a class="mr-2 text-primary" href="<?php echo esc_url(get_permalink()); ?>">پاک کردن جستجو</a>
                </div>
            <?php endif; ?>
        </div>

        <!-- Sorting and Filtering Controls -->
        <div class="flex flex-col lg:flex-row gap-6 mb-8">
            <!-- Sorting Buttons -->
            <div class="flex flex-wrap gap-3">
                <button data-sort="recent" 
                        class="sort-btn active px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors">
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    جدیدترین
                </button>
                <button data-sort="popular" 
                        class="sort-btn px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors">
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    محبوب‌ترین
                </button>
            </div>

            <!-- Category Filter -->
            <div class="category-filter flex flex-wrap gap-2">
                <a href="<?php echo esc_url(home_url('/blog')); ?>" 
                   data-category="all"
                   class="category-link active px-3 py-2 rounded-lg border border-border bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                    همه
                </a>
                <?php
                $categories = get_categories(['hide_empty' => true]);
                foreach ($categories as $category) {
                    ?>
                    <a href="<?php echo esc_url(get_category_link($category->term_id)); ?>" 
                       data-category="<?php echo esc_attr($category->slug); ?>"
                       class="category-link px-3 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors">
                        <?php echo esc_html($category->name); ?>
                    </a>
                    <?php
                }
                ?>
            </div>
        </div>

        <!-- Featured Post -->
        <?php
        $featured_query = new WP_Query([
            'post_type' => 'post',
            'post_status' => 'publish',
            'posts_per_page' => 1,
            'ignore_sticky_posts' => false,
        ]);
        if ($featured_query->have_posts()) : $featured_query->the_post(); ?>
            <section class="py-20">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 class="text-3xl font-bold mb-8 text-center">مقاله ویژه</h2>
                    <div class="border rounded-lg overflow-hidden">
                        <div class="grid lg:grid-cols-2 gap-0">
                            <div class="aspect-video lg:aspect-auto bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 flex items-center justify-center overflow-hidden">
                                <a href="<?php the_permalink(); ?>">
                                    <?php if (has_post_thumbnail()) { the_post_thumbnail('large', ['class' => 'w-full h-full object-cover']); } ?>
                                </a>
                            </div>
                            <div class="p-8 lg:p-12">
                                <?php $cat = get_the_category(); if (!empty($cat)) : ?>
                                    <span class="inline-block mb-4 px-3 py-1 rounded bg-primary text-white"><?php echo esc_html($cat[0]->name); ?></span>
                                <?php endif; ?>
                                <h3 class="text-3xl font-bold mb-4"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                <p class="text-muted-foreground mb-6 text-lg"><?php echo esc_html(wp_trim_words(get_the_excerpt(), 35, '...')); ?></p>
                                <div class="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                                    <div class="flex items-center gap-2"><?php the_author(); ?></div>
                                    <div class="flex items-center gap-2"><?php echo get_the_date('j F Y'); ?></div>
                                </div>
                                <a class="btn btn-default" href="<?php the_permalink(); ?>">ادامه مطالعه</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        <?php wp_reset_postdata(); endif; ?>

        <!-- Articles Grid -->
        <div class="articles-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php
            // Get all published posts
            $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
            $search_query = isset($_GET['q']) ? sanitize_text_field($_GET['q']) : '';
            $args = [
                'post_type' => 'post',
                'post_status' => 'publish',
                'posts_per_page' => 12,
                'paged' => $paged,
                'orderby' => 'date',
                'order' => 'DESC',
                's' => $search_query,
            ];
            
            $blog_query = new WP_Query($args);
            
            if ($blog_query->have_posts()) :
                while ($blog_query->have_posts()) : $blog_query->the_post();
                    ?>
                    <article class="article-card bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                             data-views="<?php echo esc_attr(planooo_get_post_views(get_the_ID())); ?>"
                             data-date="<?php echo esc_attr(get_the_date('c')); ?>"
                             data-category="<?php echo esc_attr(get_the_category()[0]->slug ?? ''); ?>">
                        
                        <!-- Article Image -->
                        <?php if (has_post_thumbnail()) : ?>
                            <div class="aspect-video overflow-hidden">
                                <a href="<?php the_permalink(); ?>">
                                    <?php the_post_thumbnail('medium', ['class' => 'w-full h-full object-cover hover:scale-105 transition-transform duration-300']); ?>
                                </a>
                            </div>
                        <?php else : ?>
                            <div class="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                                <svg class="w-16 h-16 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                                </svg>
                            </div>
                        <?php endif; ?>

                        <!-- Article Content -->
                        <div class="p-6">
                            <!-- Category -->
                            <?php
                            $categories = get_the_category();
                            if ($categories) :
                                $category = $categories[0];
                                ?>
                                <a href="<?php echo esc_url(get_category_link($category->term_id)); ?>" 
                                   class="inline-block px-2 py-1 text-xs font-medium text-primary bg-primary/10 rounded-md hover:bg-primary/20 transition-colors mb-3">
                                    <?php echo esc_html($category->name); ?>
                                </a>
                            <?php endif; ?>

                            <!-- Title -->
                            <h2 class="text-xl font-semibold text-foreground mb-3 line-clamp-2">
                                <a href="<?php the_permalink(); ?>" class="hover:text-primary transition-colors">
                                    <?php the_title(); ?>
                                </a>
                            </h2>

                            <!-- Excerpt -->
                            <p class="text-muted-foreground text-sm line-clamp-3 mb-4">
                                <?php echo wp_trim_words(get_the_excerpt(), 20, '...'); ?>
                            </p>

                            <!-- Meta Information -->
                            <div class="flex items-center justify-between text-sm text-muted-foreground">
                                <div class="flex items-center space-x-4 space-x-reverse">
                                    <!-- Views -->
                                    <span class="flex items-center">
                                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                        <?php echo number_format(planooo_get_post_views(get_the_ID())); ?>
                                    </span>
                                    
                                    <!-- Date -->
                                    <span class="flex items-center">
                                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                        </svg>
                                        <?php echo get_the_date('j F Y'); ?>
                                    </span>
                                </div>

                                <!-- Read More -->
                                <a href="<?php the_permalink(); ?>" 
                                   class="text-primary hover:text-primary-foreground font-medium transition-colors">
                                    ادامه مطلب
                                </a>
                            </div>
                        </div>
                    </article>
                    <?php
                endwhile;
                wp_reset_postdata();
            else :
                ?>
                <!-- No Posts Found -->
                <div class="col-span-full text-center py-12">
                    <svg class="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <h3 class="text-xl font-semibold text-foreground mb-2">مقاله‌ای یافت نشد</h3>
                    <p class="text-muted-foreground">در حال حاضر مقاله‌ای در بلاگ وجود ندارد.</p>
                </div>
                <?php
            endif;
            ?>
        </div>

        <!-- Pagination -->
        <?php if ($blog_query->max_num_pages > 1) : ?>
            <div class="mt-12 flex justify-center">
                <nav class="flex items-center space-x-2 space-x-reverse">
                    <?php
                    echo paginate_links([
                        'base' => str_replace(999999999, '%#%', esc_url(get_pagenum_link(999999999))),
                        'format' => '?paged=%#%',
                        'current' => max(1, get_query_var('paged')),
                        'total' => $blog_query->max_num_pages,
                        'prev_text' => '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>',
                        'next_text' => '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>',
                        'class' => 'px-3 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors',
                        'current' => 'bg-primary text-primary-foreground border-primary'
                    ]);
                    ?>
                </nav>
            </div>
        <?php endif; ?>
        
        <!-- Popular Posts (React-like) -->
        <?php
        $popular_query = new WP_Query([
            'post_type' => 'post',
            'post_status' => 'publish',
            'posts_per_page' => 6,
            'meta_key' => 'post_views_count',
            'orderby' => 'meta_value_num',
            'order' => 'DESC',
        ]);
        if ($popular_query->have_posts()) : ?>
            <section class="py-20">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 class="text-3xl font-bold mb-12 text-center">مقالات محبوب</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <?php while ($popular_query->have_posts()) : $popular_query->the_post(); ?>
                            <article class="group border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105">
                                <div class="aspect-video bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 overflow-hidden">
                                    <a href="<?php the_permalink(); ?>">
                                        <?php if (has_post_thumbnail()) { the_post_thumbnail('medium_large', ['class' => 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-300']); } ?>
                                    </a>
                                </div>
                                <div class="p-6">
                                    <?php $pc = get_the_category(); if ($pc) : ?>
                                        <span class="inline-block mb-3 border rounded px-2 py-0.5 text-xs"><?php echo esc_html($pc[0]->name); ?></span>
                                    <?php endif; ?>
                                    <h3 class="text-xl font-semibold mb-3 line-clamp-2"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                    <p class="text-muted-foreground mb-4 line-clamp-3"><?php echo esc_html(wp_trim_words(get_the_excerpt(), 24, '...')); ?></p>
                                </div>
                            </article>
                        <?php endwhile; wp_reset_postdata(); ?>
                    </div>
                </div>
            </section>
        <?php endif; ?>

        <!-- Newsletter CTA -->
        <section class="py-20">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-4xl font-bold mb-6">عضو خبرنامه شوید</h2>
                <p class="text-xl text-muted-foreground mb-8">آخرین مقالات و نکات بهره‌وری را مستقیماً در ایمیل خود دریافت کنید</p>
                <div class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input type="email" placeholder="ایمیل شما" class="flex-1 px-4 py-2 rounded-md border border-border bg-card text-foreground" />
                    <button class="btn btn-default">عضویت</button>
                </div>
            </div>
        </section>
    </div>
</main>

<?php get_footer(); ?>
