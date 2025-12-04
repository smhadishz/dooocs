<?php get_header(); ?>

<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="hero-content">
            <!-- Rating Badge -->
            <div class="hero-badge">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                4.6 امتیاز | 25,000+ نظر
            </div>

            <!-- Main Headline -->
            <h1 class="hero-title">
                اپلیکیشن
                <span class="gradient-text"> همه‌چیز </span>
                برای کار
            </h1>

            <!-- Subtitle -->
            <p class="hero-subtitle">
                یک اپلیکیشن برای هم‌ترازی، همکاری و انجام کار. طراحی شده تا بهره‌وری تیم را بالا ببرد و هر هفته یک روز زمان ذخیره کند.
            </p>

            <!-- CTA Buttons -->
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

            <!-- Trust Indicators -->
            <div class="hero-trust">
                <div class="trust-item">
                    <div class="trust-dot"></div>
                    <span>رایگان برای همیشه، بدون کارت</span>
                </div>
                <div class="trust-item">
                    <div class="trust-dot"></div>
                    <span>راه‌اندازی در چند ثانیه</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Stats Section -->
<section style="padding: 5rem 0; background: linear-gradient(135deg, hsl(var(--primary-soft) / 0.2), hsl(var(--background)), hsl(var(--primary-soft) / 0.1));">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1rem;">
                اعداد و آمار
                <span class="gradient-text"> پلنو</span>
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 700px; margin: 0 auto;">
                نتایج واقعی که تیم‌ها با استفاده از پلنو به دست آوردن
            </p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2rem;">
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">👥</span>
                </div>
                <div style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">100,000+</div>
                <div style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">کاربر فعال</div>
                <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">تیم‌هایی که از پلنو استفاده می‌کنند</div>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">📈</span>
                </div>
                <div style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">40%</div>
                <div style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">افزایش بهره‌وری</div>
                <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">بهبود عملکرد تیم‌ها</div>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">⏰</span>
                </div>
                <div style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">2.5</div>
                <div style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">ساعت صرفه‌جویی</div>
                <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">زمان ذخیره شده در هر روز</div>
            </div>
            
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <span style="font-size: 2rem;">🏆</span>
                </div>
                <div style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.5rem;">99.9%</div>
                <div style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">رضایت مشتری</div>
                <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));">امتیاز رضایت کاربران</div>
            </div>
        </div>
    </div>
</section>

<!-- Features Section -->
<section style="padding: 6rem 0;">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; margin-bottom: 1rem;">
                ویژگی‌های
                <span class="gradient-text"> قدرتمند</span>
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 800px; margin: 0 auto;">
                همه چیزی که برای بهتر کردن کار تیمتون نیاز دارید، توی یک اپلیکیشن زیبا و کاربردی
            </p>
        </div>

        <div class="features-grid">
            <?php
            $features = array(
                array('icon' => '📅', 'title' => 'مدیریت زمان هوشمند', 'description' => 'برنامه‌ریزی و ردیابی زمان با هوش مصنوعی'),
                array('icon' => '💬', 'title' => 'ارتباطات یکپارچه', 'description' => 'چت، ویدیو کال و اشتراک‌گذاری فایل در یک مکان'),
                array('icon' => '📄', 'title' => 'مدیریت اسناد', 'description' => 'ذخیره، سازماندهی و همکاری روی اسناد'),
                array('icon' => '👥', 'title' => 'همکاری تیمی', 'description' => 'ابزارهای قدرتمند برای کار گروهی موثر'),
                array('icon' => '📊', 'title' => 'آنالیز و گزارش', 'description' => 'نمودارها و گزارش‌های تفصیلی از عملکرد'),
                array('icon' => '⚡', 'title' => 'اتوماسیون', 'description' => 'خودکارسازی فرآیندهای تکراری')
            );
            
            foreach ($features as $feature):
            ?>
            <div class="card" style="padding: 2rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; box-shadow: 0 4px 6px -1px hsl(var(--primary) / 0.3);">
                    <span style="font-size: 2rem;"><?php echo $feature['icon']; ?></span>
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem;"><?php echo $feature['title']; ?></h3>
                <p style="color: hsl(var(--muted-foreground)); line-height: 1.7;"><?php echo $feature['description']; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- How It Works -->
<section style="padding: 6rem 0; background: linear-gradient(135deg, hsl(var(--background)), hsl(var(--primary-soft) / 0.05), hsl(var(--background)));">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1rem;">
                پلنو چگونه
                <span class="gradient-text"> کار می‌کند؟</span>
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 700px; margin: 0 auto;">
                در سه مرحله ساده، تیمتون رو به پلنو منتقل کنید و بهره‌وریتون رو افزایش بدید
            </p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem;">
            <?php
            $steps = array(
                array(
                    'icon' => '👥',
                    'title' => 'تیمتون رو بسازید',
                    'description' => 'اعضای تیمتون رو اضافه کنید و نقش‌های مختلف رو تعریف کنید',
                    'details' => array('دعوت اعضای تیم', 'تعریف نقش‌ها و دسترسی‌ها', 'تنظیم فضای کاری')
                ),
                array(
                    'icon' => '📅',
                    'title' => 'پروژه‌هاتون رو برنامه‌ریزی کنید',
                    'description' => 'وظایف و پروژه‌هاتون رو ایجاد کنید و زمان‌بندی کنید',
                    'details' => array('ایجاد پروژه‌های جدید', 'تعریف وظایف و مهلت‌ها', 'تخصیص مسئولیت‌ها')
                ),
                array(
                    'icon' => '📊',
                    'title' => 'پیشرفتتون رو ردیابی کنید',
                    'description' => 'با ابزارهای تحلیلی پیشرفت تیمتون رو نظارت کنید',
                    'details' => array('نمودارهای پیشرفت', 'گزارش‌های عملکرد', 'تحلیل بهره‌وری')
                )
            );
            
            foreach ($steps as $index => $step):
            ?>
            <div style="text-align: center; position: relative;">
                <div style="position: relative; margin-bottom: 2rem;">
                    <div style="width: 80px; height: 80px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; box-shadow: 0 10px 15px -3px hsl(var(--primary) / 0.4);">
                        <span style="font-size: 2.5rem;"><?php echo $step['icon']; ?></span>
                    </div>
                    <div style="position: absolute; top: -8px; right: -8px; width: 32px; height: 32px; background: hsl(var(--background)); border: 2px solid hsl(var(--primary)); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: hsl(var(--primary)); font-weight: 700; font-size: 0.875rem;">
                        <?php echo $index + 1; ?>
                    </div>
                </div>
                
                <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem;"><?php echo $step['title']; ?></h3>
                <p style="color: hsl(var(--muted-foreground)); margin-bottom: 1.5rem; line-height: 1.7;">
                    <?php echo $step['description']; ?>
                </p>
                
                <ul style="list-style: none; padding: 0; margin: 0; text-align: right;">
                    <?php foreach ($step['details'] as $detail): ?>
                    <li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style="color: rgb(16, 185, 129); flex-shrink: 0;">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span style="color: hsl(var(--muted-foreground));"><?php echo $detail; ?></span>
                    </li>
                    <?php endforeach; ?>
                </ul>
            </div>
            <?php endforeach; ?>
        </div>
        
        <div style="text-align: center; margin-top: 4rem;">
            <div style="display: inline-flex; align-items: center; gap: 1rem; padding: 1rem 2rem; border-radius: 2rem; background: linear-gradient(90deg, hsl(var(--primary) / 0.1), hsl(var(--primary-glow) / 0.1)); border: 1px solid hsl(var(--primary) / 0.2);">
                <div style="width: 12px; height: 12px; background: rgb(16, 185, 129); border-radius: 50%; animation: pulse 2s infinite;"></div>
                <span style="font-weight: 600;">راه‌اندازی در کمتر از ۵ دقیقه</span>
            </div>
        </div>
    </div>
</section>

<!-- Integrations Section -->
<section style="padding: 6rem 0; background: linear-gradient(135deg, hsl(var(--background)), hsl(var(--primary-soft) / 0.05), hsl(var(--background)));">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1rem;">
                یکپارچه‌سازی با
                <span class="gradient-text"> ابزارهای محبوب</span>
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 700px; margin: 0 auto;">
                پلنو با ابزارهایی که هر روز استفاده می‌کنید یکپارچه می‌شه
            </p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
            <?php
            $integrations = array(
                array('icon' => '🐙', 'name' => 'GitHub', 'description' => 'اتصال با مخازن کد'),
                array('icon' => '💬', 'name' => 'Slack', 'description' => 'همگام‌سازی تیمی'),
                array('icon' => '🌐', 'name' => 'Google Workspace', 'description' => 'Gmail و Drive'),
                array('icon' => '🪟', 'name' => 'Microsoft 365', 'description' => 'Office و Teams'),
                array('icon' => '🎨', 'name' => 'Figma', 'description' => 'پروژه‌های طراحی'),
                array('icon' => '⚡', 'name' => 'Zapier', 'description' => 'اتوماسیون'),
                array('icon' => '📧', 'name' => 'ایمیل', 'description' => 'اعلان‌های خودکار'),
                array('icon' => '🗄️', 'name' => 'API', 'description' => 'اتصال سفارشی')
            );
            
            foreach ($integrations as $integration):
            ?>
            <div class="card" style="padding: 1.5rem; text-align: center;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--primary-glow) / 0.1)); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
                    <span style="font-size: 2rem;"><?php echo $integration['icon']; ?></span>
                </div>
                <h3 style="font-weight: 600; margin-bottom: 0.5rem;"><?php echo $integration['name']; ?></h3>
                <p style="font-size: 0.875rem; color: hsl(var(--muted-foreground));"><?php echo $integration['description']; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
        
        <div style="text-align: center; margin-top: 3rem;">
            <div style="display: inline-flex; align-items: center; gap: 1rem; padding: 1rem 2rem; border-radius: 2rem; background: linear-gradient(90deg, hsl(var(--primary) / 0.1), hsl(var(--primary-glow) / 0.1)); border: 1px solid hsl(var(--primary) / 0.2);">
                <div style="width: 12px; height: 12px; background: rgb(59, 130, 246); border-radius: 50%; animation: pulse 2s infinite;"></div>
                <span style="font-weight: 600;">+۵۰ یکپارچه‌سازی دیگر در راه است</span>
            </div>
        </div>
    </div>
</section>

<!-- Testimonials Section -->
<section style="padding: 6rem 0; background: linear-gradient(135deg, hsl(var(--background)), hsl(var(--primary-soft) / 0.05), hsl(var(--background)));">
    <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <h2 style="font-size: clamp(2rem, 4vw, 2.5rem); font-weight: 700; margin-bottom: 1rem;">
                نظرات
                <span class="gradient-text"> مشتریان</span>
            </h2>
            <p style="font-size: 1.125rem; color: hsl(var(--muted-foreground)); max-width: 700px; margin: 0 auto;">
                ببینید مشتریان ما چی می‌گن درباره تجربه استفاده از پلنو
            </p>
        </div>
        
        <div class="features-grid">
            <?php
            $testimonials = array(
                array('name' => 'احمد محمدی', 'role' => 'مدیر پروژه، شرکت فناوری', 'content' => 'پلنو زندگی کاری ما را متحول کرده. حالا می‌تونیم پروژه‌هامون رو خیلی بهتر مدیریت کنیم', 'avatar' => '👨‍💼'),
                array('name' => 'فاطمه احمدی', 'role' => 'طراح UX، استودیو خلاق', 'content' => 'ابزارهای همکاری پلنو فوق‌العاده‌ست. می‌تونیم روی پروژه‌ها real-time کار کنیم', 'avatar' => '👩‍🎨'),
                array('name' => 'علی رضایی', 'role' => 'توسعه‌دهنده، استارتاپ', 'content' => 'از وقتی پلنو رو استفاده می‌کنیم، بهره‌وری تیم‌مون ۳۰٪ افزایش پیدا کرده', 'avatar' => '👨‍💻'),
                array('name' => 'مریم کریمی', 'role' => 'مدیر بازاریابی', 'content' => 'رابط کاربری پلنو خیلی ساده و کاربردی هست. تیم خیلی سریع یاد گرفت', 'avatar' => '👩‍💼'),
                array('name' => 'حسن نوری', 'role' => 'مدیرعامل', 'content' => 'پلنو به ما کمک کرده تا پروژه‌ها رو همیشه در موعد تحویل بدیم', 'avatar' => '👨‍💼'),
                array('name' => 'زهرا صادقی', 'role' => 'مدیر تیم', 'content' => 'امکانات گزارش‌گیری پلنو خیلی مفیده. عملکرد تیم رو راحت بررسی می‌کنیم', 'avatar' => '👩‍💼')
            );
            
            foreach ($testimonials as $testimonial):
            ?>
            <div class="card" style="padding: 2rem; position: relative;">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="position: absolute; top: 1.5rem; left: 1.5rem; color: hsl(var(--primary) / 0.2);">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/>
                </svg>
                
                <div style="margin-bottom: 1rem;">
                    <span style="color: #f59e0b; font-size: 1.25rem;">★★★★★</span>
                </div>
                
                <p style="font-style: italic; color: hsl(var(--muted-foreground)); margin-bottom: 1.5rem; line-height: 1.7;">
                    "<?php echo $testimonial['content']; ?>"
                </p>
                
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 48px; height: 48px; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow))); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                        <?php echo $testimonial['avatar']; ?>
                    </div>
                    <div>
                        <div style="font-weight: 600;"><?php echo $testimonial['name']; ?></div>
                        <div style="font-size: 0.875rem; color: hsl(var(--muted-foreground));"><?php echo $testimonial['role']; ?></div>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        
        <div style="text-align: center; margin-top: 3rem;">
            <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.5rem; border-radius: 9999px; background: hsl(var(--primary-soft)); color: hsl(var(--primary)); font-weight: 600;">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span>امتیاز کلی: 4.9 از 5</span>
            </div>
        </div>
    </div>
</section>

<!-- Company Logos Strip -->
<section style="padding: 4rem 0; background: hsl(var(--muted));">
    <div class="container">
        <p style="text-align: center; color: hsl(var(--muted-foreground)); font-size: 0.875rem; margin-bottom: 2rem;">مورد اعتماد شرکت‌های پیشرو</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 2rem; align-items: center;">
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
            <div style="height: 2rem; background: hsl(var(--muted-foreground) / 0.2); border-radius: var(--radius);"></div>
        </div>
    </div>
</section>

<!-- CTA Section -->
<section class="cta-section">
    <div class="cta-content">
        <h2 class="cta-title">آماده برای شروع یک تجربه جدید؟</h2>
        <p class="cta-subtitle">به بیش از ۱۰۰,۰۰۰ تیم بپیوندید که با Planooo بهره‌وری خود را افزایش داده‌اند</p>
        
        <div style="display: flex; gap: 1rem; justify-content: center; align-items: center; margin-bottom: 2rem; margin-top: 2rem; flex-wrap: wrap;">
            <a href="https://dev.planooo.com/signup" class="btn btn-glass btn-lg" style="background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: white;">
                شروع رایگان
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.5rem;">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
            </a>
            <a href="<?php echo esc_url(home_url('/contact-sales')); ?>" class="btn" style="background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.3); color: white; padding: 1.5rem 2rem; font-size: 1.125rem; text-decoration: none; border-radius: var(--radius); display: inline-block;">
                تماس با فروش
            </a>
        </div>

        <div style="display: flex; gap: 2rem; justify-content: center; align-items: center; font-size: 0.875rem; opacity: 0.9; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>۳۰ روز رایگان</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>بدون نیاز به کارت اعتباری</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>لغو در هر زمان</span>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
