<?php get_header(); ?>

<main class="site-content">
    <?php while (have_posts()) : the_post(); ?>
        <article class="blog-post">
            <!-- Blog Post Header -->
            <div class="blog-post-header">
                <div class="container">
                    <div class="blog-post-meta">
                        <div class="blog-post-category">
                            <?php
                            $categories = get_the_category();
                            if ($categories) {
                                echo '<a href="' . esc_url(get_category_link($categories[0]->term_id)) . '" class="category-badge">';
                                echo esc_html($categories[0]->name);
                                echo '</a>';
                            }
                            ?>
                        </div>
                        
                        <div class="blog-post-info">
                            <span class="blog-post-date">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                                <?php echo get_the_date(); ?>
                            </span>
                            
                            <span class="blog-post-author">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                <?php the_author(); ?>
                            </span>
                            
                            <span class="blog-post-reading-time">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                <?php echo ceil(str_word_count(get_the_content()) / 200); ?> دقیقه مطالعه
                            </span>
                        </div>
                    </div>
                    
                    <h1 class="blog-post-title"><?php the_title(); ?></h1>
                    
                    <p class="blog-post-subtitle">
                        <?php echo get_the_excerpt(); ?>
                    </p>
                </div>
            </div>

            <!-- Blog Post Featured Image -->
            <?php if (has_post_thumbnail()) : ?>
                <div class="blog-post-image">
                    <div class="container">
                        <?php the_post_thumbnail('large', ['class' => 'w-full h-96 object-cover rounded-2xl shadow-2xl']); ?>
                    </div>
                </div>
            <?php endif; ?>

            <!-- Blog Post Content -->
            <div class="blog-post-content">
                <div class="container">
                    <div class="blog-post-layout">
                        <!-- Main Content -->
                        <div class="blog-post-main">
                            <div class="blog-post-body">
                                <?php the_content(); ?>
                            </div>
                            
                            <!-- Blog Post Tags -->
                            <?php
                            $tags = get_the_tags();
                            if ($tags) : ?>
                                <div class="blog-post-tags">
                                    <h4 class="tags-title">برچسب‌ها:</h4>
                                    <div class="tags-list">
                                        <?php foreach ($tags as $tag) : ?>
                                            <a href="<?php echo esc_url(get_tag_link($tag->term_id)); ?>" class="tag-item">
                                                <?php echo esc_html($tag->name); ?>
                                            </a>
                                        <?php endforeach; ?>
                                    </div>
                                </div>
                            <?php endif; ?>
                            
                            <!-- Blog Post Share -->
                            <div class="blog-post-share">
                                <h4 class="share-title">اشتراک‌گذاری:</h4>
                                <div class="share-buttons">
                                    <a href="https://twitter.com/intent/tweet?url=<?php echo urlencode(get_permalink()); ?>&text=<?php echo urlencode(get_the_title()); ?>" class="share-button share-twitter" target="_blank">
                                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                        </svg>
                                        توییتر
                                    </a>
                                    
                                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=<?php echo urlencode(get_permalink()); ?>" class="share-button share-linkedin" target="_blank">
                                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.047-1.852-3.047-1.853 0-2.136 1.445-2.136 2.939v5.677H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                        </svg>
                                        لینکدین
                                    </a>
                                    
                                    <a href="https://telegram.me/share/url?url=<?php echo urlencode(get_permalink()); ?>&text=<?php echo urlencode(get_the_title()); ?>" class="share-button share-telegram" target="_blank">
                                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                                        </svg>
                                        تلگرام
                                    </a>
                                </div>
                            </div>
                            
                            <!-- Blog Post Navigation -->
                            <div class="blog-post-navigation">
                                <div class="nav-links">
                                    <?php
                                    $prev_post = get_previous_post();
                                    $next_post = get_next_post();
                                    ?>
                                    
                                    <?php if ($prev_post) : ?>
                                        <a href="<?php echo get_permalink($prev_post); ?>" class="nav-link nav-prev">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                                            </svg>
                                            <div>
                                                <span class="nav-label">مقاله قبلی</span>
                                                <span class="nav-title"><?php echo get_the_title($prev_post); ?></span>
                                            </div>
                                        </a>
                                    <?php endif; ?>
                                    
                                    <?php if ($next_post) : ?>
                                        <a href="<?php echo get_permalink($next_post); ?>" class="nav-link nav-next">
                                            <div>
                                                <span class="nav-label">مقاله بعدی</span>
                                                <span class="nav-title"><?php echo get_the_title($next_post); ?></span>
                                            </div>
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </a>
                                    <?php endif; ?>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Sidebar -->
                        <div class="blog-post-sidebar">
                            <!-- Author Info -->
                            <div class="sidebar-widget author-widget">
                                <h3 class="widget-title">نویسنده</h3>
                                <div class="author-info">
                                    <div class="author-avatar">
                                        <?php echo get_avatar(get_the_author_meta('ID'), 80); ?>
                                    </div>
                                    <h4 class="author-name"><?php the_author(); ?></h4>
                                    <p class="author-bio"><?php echo get_the_author_meta('description'); ?></p>
                                    <a href="<?php echo get_author_posts_url(get_the_author_meta('ID')); ?>" class="btn btn-glass">مشاهده همه مقالات</a>
                                </div>
                            </div>
                            
                            <!-- Related Posts -->
                            <div class="sidebar-widget related-widget">
                                <h3 class="widget-title">مقالات مرتبط</h3>
                                <?php
                                $related_posts = new WP_Query([
                                    'posts_per_page' => 3,
                                    'post__not_in' => [get_the_ID()],
                                    'category__in' => wp_get_post_categories(get_the_ID()),
                                    'orderby' => 'rand'
                                ]);
                                
                                if ($related_posts->have_posts()) :
                                    while ($related_posts->have_posts()) : $related_posts->the_post(); ?>
                                        <div class="related-post">
                                            <?php if (has_post_thumbnail()) : ?>
                                                <div class="related-post-image">
                                                    <a href="<?php the_permalink(); ?>">
                                                        <?php the_post_thumbnail('thumbnail', ['class' => 'w-full h-20 object-cover rounded']); ?>
                                                    </a>
                                                </div>
                                            <?php endif; ?>
                                            <div class="related-post-content">
                                                <h4 class="related-post-title">
                                                    <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                                                </h4>
                                                <span class="related-post-date"><?php echo get_the_date(); ?></span>
                                            </div>
                                        </div>
                                    <?php endwhile;
                                    wp_reset_postdata();
                                endif; ?>
                            </div>
                            
                            <!-- Newsletter Widget -->
                            <div class="sidebar-widget newsletter-widget">
                                <h3 class="widget-title">خبرنامه</h3>
                                <p class="newsletter-text">از آخرین مقالات مطلع شوید</p>
                                <div class="newsletter-form">
                                    <input type="email" placeholder="ایمیل شما" class="newsletter-input">
                                    <button class="btn btn-hero w-full">عضویت</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    <?php endwhile; ?>
</main>

<?php get_footer(); ?>
