<?php
/**
 * Template Name: Product Page
 */
get_header();
?>

<!-- Enhanced Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="hero-content">
            <div class="hero-badge">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                بیش از 100 ویژگی
            </div>
            
            <h1 class="hero-title">
                هر ویژگی که تیم شما نیاز دارد
            </h1>
            <p class="hero-subtitle">
                بیش از ۱۰۰ ویژگی برای ارتقای بهره‌وری به سطح بعدی
            </p>
            <div class="hero-actions">
                <a href="https://dev.planooo.com/signup" class="btn btn-primary btn-lg">
                    شروع رایگان
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.5rem;">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                    </svg>
                </a>
                <button class="btn btn-glass btn-lg">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                    تماشای دمو
                </button>
            </div>
        </div>
    </div>
</section>

<!-- Enhanced Features Grid -->
<section style="padding: 6rem 0;">
    <div class="container">
        <div class="features-grid">
            <?php
            $features = array(
                array('icon' => '✓', 'title' => 'وظایف', 'description' => 'مدیریت کامل وظایف با اولویت‌بندی هوشمند', 'color' => 'rgb(59, 130, 246)'),
                array('icon' => '💬', 'title' => 'چت', 'description' => 'ارتباطات لحظه‌ای و همکاری بی‌وقفه', 'color' => 'rgb(16, 185, 129)'),
                array('icon' => '📄', 'title' => 'اسناد', 'description' => 'ایجاد، ویرایش و اشتراک‌گذاری اسناد', 'color' => 'rgb(168, 85, 247)'),
                array('icon' => '📅', 'title' => 'تقویم', 'description' => 'برنامه‌ریزی و مدیریت زمان', 'color' => 'rgb(249, 115, 22)'),
                array('icon' => '🧠', 'title' => 'هوش مصنوعی', 'description' => 'دستیار هوشمند برای افزایش بهره‌وری', 'color' => 'rgb(236, 72, 153)'),
                array('icon' => '⏰', 'title' => 'ردیابی زمان', 'description' => 'پیگیری دقیق زمان صرف شده', 'color' => 'rgb(14, 165, 233)'),
                array('icon' => '📊', 'title' => 'نمودار گانت', 'description' => 'مدیریت پروژه با دید کلی', 'color' => 'rgb(139, 92, 246)'),
                array('icon' => '🎯', 'title' => 'داشبورد', 'description' => 'آنالیز و گزارش‌گیری پیشرفته', 'color' => 'rgb(59, 130, 246)'),
                array('icon' => '🎨', 'title' => 'فرم‌ها', 'description' => 'جمع‌آوری اطلاعات و درخواست‌ها', 'color' => 'rgb(239, 68, 68)'),
                array('icon' => '📋', 'title' => 'تخته‌های سفید', 'description' => 'بارش فکری و طراحی مفهومی', 'color' => 'rgb(16, 185, 129)'),
                array('icon' => '⚡', 'title' => 'اسپرینت‌ها', 'description' => 'مدیریت چابک پروژه‌ها', 'color' => 'rgb(245, 158, 11)'),
                array('icon' => '🤖', 'title' => 'اتوماسیون', 'description' => 'خودکارسازی فرآیندهای تکراری', 'color' => 'rgb(99, 102, 241)')
            );
            
            foreach ($features as $feature):
            ?>
            <div class="feature-card">
                <div class="feature-icon" style="background: <?php echo $feature['color']; ?>;">
                    <span style="font-size: 1.5rem;"><?php echo $feature['icon']; ?></span>
                </div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; font-weight: 700;"><?php echo $feature['title']; ?></h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;"><?php echo $feature['description']; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Feature Highlights -->
<section style="padding: 6rem 0; background: hsl(var(--primary-soft) / 0.2);">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1.5rem;">
                کار را به روش خودتان ببینید
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground));">
                فوراً بین ۱۵ نما شامل لیست، بورد، گانت و موارد دیگر جابه‌جا شوید
            </p>
        </div>
        
        <div class="features-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">📋</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">سفارشی‌سازی در یک کلیک</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    پیکربندی پلنو برای انواع مختلف کار به راحتی تغییر یک سوئیچ است
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">⚡</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">با دیگران به خوبی کار می‌کند</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    به راحتی با ابزارهایی که قبلاً استفاده می‌کنید یکپارچه می‌شود
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🎯</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">آنها را کاملاً جایگزین می‌کند</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    گسترش اپلیکیشن را حذف کنید و هزینه نرم‌افزار را کاهش دهید
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Stats Section -->
<section style="padding: 6rem 0;">
    <div class="container">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; text-align: center;">
            <div>
                <div style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">100+</div>
                <div style="color: hsl(var(--muted-foreground));">ویژگی قدرتمند</div>
            </div>
            <div>
                <div style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">15+</div>
                <div style="color: hsl(var(--muted-foreground));">نمای متنوع</div>
            </div>
            <div>
                <div style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">50+</div>
                <div style="color: hsl(var(--muted-foreground));">یکپارچه‌سازی</div>
            </div>
            <div>
                <div style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">24/7</div>
                <div style="color: hsl(var(--muted-foreground));">پشتیبانی</div>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section class="cta-section">
    <div class="cta-content">
        <h2 class="cta-title">آماده برای شروع؟</h2>
        <p class="cta-subtitle">همه ویژگی‌های قدرتمند را امتحان کنید</p>
        
        <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
            <a href="https://dev.planooo.com/signup" class="btn btn-glass btn-lg" style="background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: white;">
                شروع رایگان
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.5rem;">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
            </a>
            <a href="<?php echo esc_url(home_url('/pricing')); ?>" class="btn" style="background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.3); color: white; padding: 1.5rem 2rem; font-size: 1.125rem; text-decoration: none; border-radius: var(--radius); display: inline-block;">
                مشاهده قیمت‌ها
            </a>
        </div>
        
        <div class="hero-trust" style="margin-top: 3rem;">
            <div class="trust-item">
                <div class="trust-dot"></div>
                <span style="color: rgba(255, 255, 255, 0.9);">رایگان برای همیشه</span>
            </div>
            <div class="trust-item">
                <div class="trust-dot"></div>
                <span style="color: rgba(255, 255, 255, 0.9);">بدون نیاز به کارت اعتباری</span>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
