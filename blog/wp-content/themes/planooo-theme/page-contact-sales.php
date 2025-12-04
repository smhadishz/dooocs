<?php
/**
 * Template Name: Contact Sales Page
 */
get_header();
?>

<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="hero-content">
            <h1 class="hero-title">
                با تیم فروش ما تماس بگیرید
            </h1>
            <p class="hero-subtitle">
                بیایید درباره نحوه کمک Planooo به رشد کسب‌وکار شما صحبت کنیم
            </p>
            <div class="hero-trust">
                <div class="trust-item">
                    <div class="trust-dot"></div>
                    <span>پاسخگویی در کمتر از 24 ساعت</span>
                </div>
                <div class="trust-item">
                    <div class="trust-dot"></div>
                    <span>مشاوره رایگان</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Contact Form Section -->
<section style="padding: 5rem 0;">
    <div class="container" style="max-width: 900px;">
        <div class="card" style="padding: 3rem;">
            <h2 style="font-size: 1.75rem; font-weight: 700; margin-bottom: 2rem; text-align: center;">فرم تماس</h2>
            
            <form action="#" method="POST" style="display: flex; flex-direction: column; gap: 1.5rem;">
                
                <div class="grid-2">
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">نام*</label>
                        <input type="text" name="first_name" required>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">نام خانوادگی*</label>
                        <input type="text" name="last_name" required>
                    </div>
                </div>
                
                <div class="grid-2">
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">ایمیل کاری*</label>
                        <input type="email" name="email" required>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">شماره تماس*</label>
                        <input type="tel" name="phone" required>
                    </div>
                </div>
                
                <div class="grid-2">
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">نام شرکت*</label>
                        <input type="text" name="company" required>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <label style="font-weight: 600; font-size: 0.875rem;">تعداد اعضای تیم*</label>
                        <select name="team_size" required>
                            <option value="">انتخاب کنید</option>
                            <option value="1-10">1-10</option>
                            <option value="11-50">11-50</option>
                            <option value="51-200">51-200</option>
                            <option value="201-1000">201-1000</option>
                            <option value="1000+">بیش از 1000</option>
                        </select>
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="font-weight: 600; font-size: 0.875rem;">پیام</label>
                    <textarea name="message" rows="5" 
                              placeholder="چگونه می‌توانیم به شما کمک کنیم؟"></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">
                    ارسال درخواست
                </button>
                
                <p style="text-align: center; font-size: 0.875rem; color: hsl(var(--muted-foreground));">
                    با ارسال این فرم، با <a href="<?php echo esc_url(home_url('/privacy')); ?>" style="color: hsl(var(--primary)); text-decoration: underline;">سیاست حریم خصوصی</a> ما موافقت می‌کنید
                </p>
            </form>
        </div>
    </div>
</section>

<!-- Benefits Section -->
<section style="padding: 6rem 0; background: hsl(var(--primary-soft) / 0.2);">
    <div class="container">
        <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; text-align: center; margin-bottom: 3rem;">
            چرا Planooo Enterprise؟
        </h2>
        
        <div class="features-grid">
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🔒</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">امنیت سازمانی</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    SSO، مدیریت مجوزها و رعایت استانداردهای امنیتی بالا
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🎯</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">پشتیبانی اختصاصی</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    مدیر حساب اختصاصی و پشتیبانی 24/7 برای تیم شما
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">⚙️</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">سفارشی‌سازی کامل</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    ورک‌فلوها و یکپارچه‌سازی‌های سفارشی برای نیازهای شما
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">📚</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">آموزش و مشاوره</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    برنامه‌های آموزشی و مشاوره پیاده‌سازی برای موفقیت تیم
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">⚡</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">پیاده‌سازی سریع</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    راه‌اندازی سریع و انتقال داده‌ها بدون دردسر
                </p>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">📊</span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">گزارش‌گیری پیشرفته</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">
                    داشبوردها و گزارش‌های سفارشی برای تصمیم‌گیری بهتر
                </p>
            </div>
        </div>
    </div>
</section>

<!-- FAQ Section -->
<section style="padding: 6rem 0;">
    <div class="container" style="max-width: 900px;">
        <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; text-align: center; margin-bottom: 3rem;">
            سوالات متداول
        </h2>
        
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">چه زمانی با من تماس خواهید گرفت؟</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">تیم ما در کمتر از 24 ساعت کاری با شما تماس خواهد گرفت.</p>
            </div>
            
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">آیا می‌توانم قبل از خرید، دمو ببینم؟</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">بله، ما یک دمو شخصی‌سازی شده برای نیازهای کسب‌وکار شما ارائه می‌دهیم.</p>
            </div>
            
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">آیا می‌توانم پلن خود را تغییر دهم؟</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">بله، می‌توانید در هر زمان پلن خود را ارتقا یا تغییر دهید.</p>
            </div>
            
            <div class="card" style="padding: 1.5rem;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.75rem;">چه نوع پشتیبانی ارائه می‌دهید؟</h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;">پشتیبانی ایمیل و چت برای همه، پشتیبانی تلفنی و مدیر حساب اختصاصی برای مشترکان سازمانی.</p>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section class="cta-section">
    <div class="cta-content">
        <h2 class="cta-title">هنوز سوالی دارید؟</h2>
        <p class="cta-subtitle">تیم ما آماده است تا به شما کمک کند</p>
        
        <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
            <a href="mailto:sales@planooo.com" class="btn btn-glass btn-lg" style="background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: white;">
                ارسال ایمیل
            </a>
            <a href="tel:+982112345678" class="btn" style="background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.3); color: white; padding: 1.5rem 2rem; font-size: 1.125rem; text-decoration: none; border-radius: var(--radius); display: inline-block;">
                تماس تلفنی
            </a>
        </div>
    </div>
</section>

<?php get_footer(); ?>
