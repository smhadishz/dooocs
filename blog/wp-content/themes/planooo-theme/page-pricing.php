<?php
/**
 * Template Name: Pricing Page
 */
get_header();
?>

<!-- Hero Section -->
<section style="padding: 8rem 2rem 5rem; background: linear-gradient(180deg, hsl(var(--primary-soft) / 0.2) 0%, hsl(var(--background)) 100%);">
    <div class="container" style="max-width: 900px; margin: 0 auto; text-align: center;">
        <h1 style="font-size: clamp(3rem, 5vw, 3.75rem); font-weight: 700; margin-bottom: 2rem;">
            قیمت‌گذاری شفاف
        </h1>
        <p style="font-size: 1.25rem; color: hsl(var(--muted-foreground)); margin-bottom: 2rem;">
            بهترین ارزش برای هر اندازه تیم
        </p>
        <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap;">
            <span style="color: hsl(var(--muted-foreground));">ماهانه</span>
            <div style="width: 48px; height: 24px; background: hsl(var(--muted)); border-radius: 9999px;"></div>
            <span>سالانه</span>
            <span style="background: rgba(16, 185, 129, 0.1); color: rgb(16, 185, 129); padding: 0.25rem 0.75rem; border-radius: var(--radius); font-size: 0.875rem; font-weight: 500;">۲ ماه رایگان</span>
        </div>
    </div>
</section>

<!-- Pricing Cards -->
<section style="padding: 5rem 0;">
    <div class="container" style="max-width: 1280px; margin: 0 auto; padding: 0 2rem;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
            
            <!-- Free Plan -->
            <div class="card" style="padding: 2rem;">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">رایگان</h3>
                    <p style="color: hsl(var(--muted-foreground)); margin-bottom: 1rem;">برای تیم‌های کوچک</p>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem; font-weight: 700;">0</span>
                    </div>
                </div>
                
                <ul style="list-style: none; padding: 0; margin: 0 0 2rem 0; space-y: 0.75rem;">
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>100 وظیفه</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>فضای ذخیره‌سازی 100 مگابایت</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>نمای تقویم</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>نمای لیست</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; color: hsl(var(--muted-foreground));">
                        <span>✗</span>
                        <span style="text-decoration: line-through;">گانت چارت</span>
                    </li>
                </ul>
                
                <a href="https://dev.planooo.com/signup" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">شروع رایگان</a>
            </div>

            <!-- Basic Plan - Popular -->
            <div class="card" style="padding: 2rem; border: 2px solid hsl(var(--primary)); box-shadow: 0 10px 40px -10px hsl(var(--primary) / 0.3); position: relative; transform: scale(1.05);">
                <div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: hsl(var(--primary)); color: white; padding: 0.25rem 1rem; border-radius: var(--radius); font-size: 0.875rem; font-weight: 600;">محبوب‌ترین</div>
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">پایه</h3>
                    <p style="color: hsl(var(--muted-foreground)); margin-bottom: 1rem;">برای تیم‌های متوسط</p>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem; font-weight: 700;">49,000</span>
                        <span style="color: hsl(var(--muted-foreground)); font-size: 1rem;"> تومان/ماه</span>
                    </div>
                </div>
                
                <ul style="list-style: none; padding: 0; margin: 0 0 2rem 0;">
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>وظایف نامحدود</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>فضای ذخیره‌سازی 1 گیگابایت</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>همه نماها</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>گانت چارت</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>ردیابی زمان</span>
                    </li>
                </ul>
                
                <a href="https://dev.planooo.com/signup" class="btn btn-primary" style="width: 100%; text-align: center; display: block;">شروع آزمایش</a>
            </div>

            <!-- Pro Plan -->
            <div class="card" style="padding: 2rem;">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">حرفه‌ای</h3>
                    <p style="color: hsl(var(--muted-foreground)); margin-bottom: 1rem;">برای تیم‌های بزرگ</p>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem; font-weight: 700;">99,000</span>
                        <span style="color: hsl(var(--muted-foreground)); font-size: 1rem;"> تومان/ماه</span>
                    </div>
                </div>
                
                <ul style="list-style: none; padding: 0; margin: 0 0 2rem 0;">
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>همه ویژگی‌های پایه</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>فضای ذخیره‌سازی 10 گیگابایت</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>داشبورد سفارشی</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>اتوماسیون</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>پشتیبانی اولویت‌دار</span>
                    </li>
                </ul>
                
                <a href="https://dev.planooo.com/signup" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">شروع آزمایش</a>
            </div>

            <!-- Enterprise Plan -->
            <div class="card" style="padding: 2rem;">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">سازمانی</h3>
                    <p style="color: hsl(var(--muted-foreground)); margin-bottom: 1rem;">برای سازمان‌های بزرگ</p>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 1.5rem; font-weight: 700;">تماس بگیرید</span>
                    </div>
                </div>
                
                <ul style="list-style: none; padding: 0; margin: 0 0 2rem 0;">
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>همه ویژگی‌های حرفه‌ای</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>فضای ذخیره‌سازی نامحدود</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>SSO</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>پشتیبانی اختصاصی</span>
                    </li>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <span style="color: rgb(16, 185, 129);">✓</span>
                        <span>مشاوره پیاده‌سازی</span>
                    </li>
                </ul>
                
                <a href="<?php echo esc_url(home_url('/contact-sales')); ?>" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">تماس با فروش</a>
            </div>

        </div>
    </div>
</section>

<!-- FAQ -->
<section style="padding: 5rem 0; background: hsl(var(--primary-soft) / 0.2);">
    <div class="container" style="max-width: 900px; margin: 0 auto; padding: 0 2rem;">
        <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; text-align: center; margin-bottom: 3rem;">
            سوالات متداول
        </h2>
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">آیا می‌توانم پلن خود را تغییر دهم؟</h3>
                <p style="color: hsl(var(--muted-foreground));">بله، می‌توانید در هر زمان پلن خود را ارتقا یا کاهش دهید. تغییرات فوراً اعمال می‌شود.</p>
            </div>
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">آیا آزمایش رایگان نیاز به کارت اعتباری دارد؟</h3>
                <p style="color: hsl(var(--muted-foreground));">خیر، برای شروع آزمایش رایگان هیچ کارت اعتباری نیاز نیست.</p>
            </div>
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">چه پشتیبانی ارائه می‌دهید؟</h3>
                <p style="color: hsl(var(--muted-foreground));">پشتیبانی ایمیل و چت برای همه کاربران، پشتیبانی تلفنی برای مشترکان حرفه‌ای و سازمانی.</p>
            </div>
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">آیا تخفیف سالانه دارید؟</h3>
                <p style="color: hsl(var(--muted-foreground));">بله، با پرداخت سالانه ۲ ماه رایگان دریافت می‌کنید.</p>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>

