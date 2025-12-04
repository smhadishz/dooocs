<?php
/**
 * Template Name: Solutions Page
 */
get_header();
?>

<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="hero-content">
            <h1 class="hero-title">
                راه‌حل‌هایی برای هر تیم
            </h1>
            <p class="hero-subtitle">
                انعطاف فوق‌العاده پلنو می‌تواند هر نوع کاری را مدیریت کند. 
                و ما هرگز از نوآوری دست نمی‌کشیم.
            </p>
        </div>
    </div>
</section>

<!-- Solutions Grid -->
<section style="padding: 6rem 0;">
    <div class="container">
        <div class="features-grid">
            <?php
            $solutions = array(
                array(
                    'icon' => '🎯',
                    'title' => 'PMO',
                    'subtitle' => 'پروژه‌ها را به موقع تحویل دهید',
                    'description' => 'تیم‌ها را با یک راه‌حل کامل مدیریت پروژه کارآمدتر کنید',
                    'color' => 'rgb(59, 130, 246)'
                ),
                array(
                    'icon' => '📈',
                    'title' => 'بازاریابی',
                    'subtitle' => 'راه‌حل کامل بازاریابی',
                    'description' => 'مرکز کاری همه‌کاره برای تیم‌های بازاریابی مدرن، کاملاً رایگان',
                    'color' => 'rgb(16, 185, 129)'
                ),
                array(
                    'icon' => '💻',
                    'title' => 'محصول',
                    'subtitle' => 'برنامه‌ریزی، ساخت و ارسال',
                    'description' => 'تنها جعبه‌ابزار همه‌کاره مدیریت محصول، کاملاً رایگان',
                    'color' => 'rgb(168, 85, 247)'
                ),
                array(
                    'icon' => '👥',
                    'title' => 'مهندسی',
                    'subtitle' => 'ساخت بیشتر، کار مشغله کمتر',
                    'description' => 'پلتفرم توسعه محصول end-to-end شما، کاملاً رایگان',
                    'color' => 'rgb(249, 115, 22)'
                ),
                array(
                    'icon' => '🏢',
                    'title' => 'آژانس‌ها',
                    'subtitle' => 'راه‌حل کامل آژانس',
                    'description' => 'کار مشتری با کیفیت بالاتر که سودآورتر و سریع‌تر است ارائه دهید',
                    'color' => 'rgb(239, 68, 68)'
                ),
                array(
                    'icon' => '🎨',
                    'title' => 'طراحی',
                    'subtitle' => 'همکاری خلاقانه',
                    'description' => 'ابزارهای طراحی و همکاری برای تیم‌های خلاق',
                    'color' => 'rgb(236, 72, 153)'
                )
            );
            
            foreach ($solutions as $solution):
            ?>
            <div class="feature-card">
                <div class="feature-icon" style="background: <?php echo $solution['color']; ?>;">
                    <span style="font-size: 1.5rem;"><?php echo $solution['icon']; ?></span>
                </div>
                <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;"><?php echo $solution['title']; ?></h3>
                <h4 style="font-size: 1rem; font-weight: 600; color: hsl(var(--primary)); margin-bottom: 1rem;"><?php echo $solution['subtitle']; ?></h4>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7; margin-bottom: 1.5rem;"><?php echo $solution['description']; ?></p>
                <a href="https://dev.planooo.com/signup" class="btn btn-secondary" style="width: 100%; text-align: center; display: inline-block;">بیشتر بدانید</a>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Benefits Section -->
<section style="padding: 6rem 0; background: hsl(var(--primary-soft) / 0.2);">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1.5rem;">
                چرا تیم‌ها پلنو را انتخاب می‌کنند؟
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 800px; margin: 0 auto;">
                هزاران تیم به پلنو اعتماد می‌کنند تا کارهای خود را انجام دهند
            </p>
        </div>
        
        <div class="features-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">⚡</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">سریع و قدرتمند</h3>
                <p style="color: hsl(var(--muted-foreground));">
                    ابزارهای قدرتمند برای تسریع کار تیم شما
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🔒</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">امن و قابل اعتماد</h3>
                <p style="color: hsl(var(--muted-foreground));">
                    داده‌های شما با بالاترین استانداردها محافظت می‌شود
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🌐</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">یکپارچه‌سازی آسان</h3>
                <p style="color: hsl(var(--muted-foreground));">
                    اتصال با ابزارهای محبوب شما در چند کلیک
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Testimonials -->
<section style="padding: 6rem 0;">
    <div class="container">
        <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; text-align: center; margin-bottom: 4rem;">
            نظرات مشتریان
        </h2>
        
        <div class="features-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
            <div class="card" style="padding: 2rem;">
                <div style="margin-bottom: 1rem;">
                    <span style="color: #f59e0b; font-size: 1.5rem;">★★★★★</span>
                </div>
                <p style="font-style: italic; color: hsl(var(--muted-foreground)); margin-bottom: 1.5rem; line-height: 1.7;">
                    "پلنو همه تیم‌های ما را در یک مکان گرد هم می‌آورد تا بتوانند در مسیر درست باقی بمانند"
                </p>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 48px; height: 48px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700;">
                        ع
                    </div>
                    <div>
                        <div style="font-weight: 600;">علی احمدی</div>
                        <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">مدیر پروژه</div>
                    </div>
                </div>
            </div>
            
            <div class="card" style="padding: 2rem;">
                <div style="margin-bottom: 1rem;">
                    <span style="color: #f59e0b; font-size: 1.5rem;">★★★★★</span>
                </div>
                <p style="font-style: italic; color: hsl(var(--muted-foreground)); margin-bottom: 1.5rem; line-height: 1.7;">
                    "با پلنو، ساعت‌ها وقت هدر رفته را بازیافته‌ایم و انتشار محصولات‌مان را تسریع کرده‌ایم"
                </p>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 48px; height: 48px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700;">
                        س
                    </div>
                    <div>
                        <div style="font-weight: 600;">سارا محمدی</div>
                        <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">مدیر محصول</div>
                    </div>
                </div>
            </div>
            
            <div class="card" style="padding: 2rem;">
                <div style="margin-bottom: 1rem;">
                    <span style="color: #f59e0b; font-size: 1.5rem;">★★★★★</span>
                </div>
                <p style="font-style: italic; color: hsl(var(--muted-foreground)); margin-bottom: 1.5rem; line-height: 1.7;">
                    "تیم اجرایی ما تأخیر پروژه را بیش از ۷۰٪ کاهش داد"
                </p>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 48px; height: 48px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700;">
                        ر
                    </div>
                    <div>
                        <div style="font-weight: 600;">رضا کریمی</div>
                        <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">مدیر اجرایی</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section class="cta-section">
    <div class="cta-content">
        <h2 class="cta-title">آماده برای شروع؟</h2>
        <p class="cta-subtitle">راه‌حل مناسب برای تیم خود را انتخاب کنید</p>
        
        <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
            <a href="https://dev.planooo.com/signup" class="btn btn-glass btn-lg" style="background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: white;">
                شروع رایگان
            </a>
            <a href="<?php echo esc_url(home_url('/contact-sales')); ?>" class="btn" style="background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.3); color: white; padding: 1.5rem 2rem; font-size: 1.125rem; text-decoration: none; border-radius: var(--radius); display: inline-block;">
                تماس با فروش
            </a>
        </div>
    </div>
</section>

<?php get_footer(); ?>
