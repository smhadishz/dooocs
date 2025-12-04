<!DOCTYPE html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?php wp_title('|', true, 'right'); ?><?php bloginfo('name'); ?></title>
    <?php wp_head(); ?>
    <style>
        /* Mega Menu Styles */
        .mega-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            background: hsl(var(--card));
            border: 1px solid hsl(var(--border));
            border-radius: 0.75rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            padding: 2rem;
            margin-top: 0.5rem;
            z-index: 1000;
            width: 800px;
        }
        
        .nav-item:hover .mega-menu {
            display: block;
        }
        
        .mega-menu-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }
        
        .mega-menu-section h3 {
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: hsl(var(--foreground));
        }
        
        .mega-menu-item {
            display: block;
            padding: 1rem;
            border-radius: 0.5rem;
            transition: all 0.2s;
            text-decoration: none;
        }
        
        .mega-menu-item:hover {
            background: hsl(var(--accent));
        }
        
        .mega-menu-icon {
            width: 32px;
            height: 32px;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 0.5rem;
        }
        
        .mega-menu-title {
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 0.25rem;
            color: hsl(var(--foreground));
        }
        
        .mega-menu-desc {
            font-size: 0.75rem;
            color: hsl(var(--muted-foreground));
            line-height: 1.4;
        }
    </style>
</head>
<body <?php body_class(); ?>>

<header class="site-header">
    <div class="container">
        <div class="header-content">
            <!-- Logo & Brand -->
            <div class="flex items-center">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="site-title" rel="home" aria-label="خانه">
                    <div class="logo">P</div>
                </a>
            </div>

            <!-- Main Navigation with Mega Menus -->
            <nav class="main-navigation">
                <ul class="nav-links">
                    <!-- Product Mega Menu -->
                    <li class="nav-item" style="position: relative;">
                        <a href="#" style="display: flex; align-items: center;">
                            محصول
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.25rem;">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </a>
                        <div class="mega-menu">
                            <div class="mega-menu-grid">
                                <div class="mega-menu-section">
                                    <h3>محصولات</h3>
                                    <a href="<?php echo esc_url(home_url('/product')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">📊</span>
                                        </div>
                                        <div class="mega-menu-title">مدیریت پروژه</div>
                                        <div class="mega-menu-desc">نرم‌افزار مدیریت کار ساده و قدرتمند</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/wiki')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(168, 85, 247, 0.1);">
                                            <span style="color: rgb(168, 85, 247);">📚</span>
                                        </div>
                                        <div class="mega-menu-title">ویکی</div>
                                        <div class="mega-menu-desc">دانش متمرکز برای تیم و شرکت</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/ai')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(16, 185, 129, 0.1);">
                                            <span style="color: rgb(16, 185, 129);">🤖</span>
                                        </div>
                                        <div class="mega-menu-title">هوش مصنوعی</div>
                                        <div class="mega-menu-desc">قابلیت‌های پیشرفته AI</div>
                                    </a>
                                </div>
                                
                                <div class="mega-menu-section">
                                    <h3>ویژگی‌ها</h3>
                                    <a href="<?php echo esc_url(home_url('/intake')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(249, 115, 22, 0.1);">
                                            <span style="color: rgb(249, 115, 22);">📥</span>
                                        </div>
                                        <div class="mega-menu-title">دریافت</div>
                                        <div class="mega-menu-desc">جمع‌آوری درخواست‌ها</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/time-tracking')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">⏱️</span>
                                        </div>
                                        <div class="mega-menu-title">ردیابی زمان</div>
                                        <div class="mega-menu-desc">پیگیری دقیق زمان</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/dashboards')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(16, 185, 129, 0.1);">
                                            <span style="color: rgb(16, 185, 129);">📈</span>
                                        </div>
                                        <div class="mega-menu-title">داشبوردها</div>
                                        <div class="mega-menu-desc">تجسم‌های قدرتمند</div>
                                    </a>
                                </div>
                                
                                <div class="mega-menu-section">
                                    <h3>بر اساس استقرار</h3>
                                    <a href="<?php echo esc_url(home_url('/cloud')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">☁️</span>
                                        </div>
                                        <div class="mega-menu-title">ابر</div>
                                        <div class="mega-menu-desc">مدیریت پروژه روی ابر</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/self-hosted')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">🖥️</span>
                                        </div>
                                        <div class="mega-menu-title">میزبانی خودی</div>
                                        <div class="mega-menu-desc">روی سرور خود</div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </li>

                    <!-- Solutions Mega Menu -->
                    <li class="nav-item" style="position: relative;">
                        <a href="#" style="display: flex; align-items: center;">
                            راه‌حل‌ها
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.25rem;">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </a>
                        <div class="mega-menu">
                            <div class="mega-menu-grid">
                                <div class="mega-menu-section">
                                    <h3>موارد استفاده</h3>
                                    <a href="<?php echo esc_url(home_url('/solutions')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">💼</span>
                                        </div>
                                        <div class="mega-menu-title">محصول</div>
                                        <div class="mega-menu-desc">محصولات بهتر بسازید</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/marketing')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(249, 115, 22, 0.1);">
                                            <span style="color: rgb(249, 115, 22);">📣</span>
                                        </div>
                                        <div class="mega-menu-title">بازاریابی</div>
                                        <div class="mega-menu-desc">کمپین‌ها را برنامه‌ریزی کنید</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/design')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(236, 72, 153, 0.1);">
                                            <span style="color: rgb(236, 72, 153);">🎨</span>
                                        </div>
                                        <div class="mega-menu-title">طراحی</div>
                                        <div class="mega-menu-desc">بازخورد و همکاری</div>
                                    </a>
                                </div>
                                
                                <div class="mega-menu-section">
                                    <h3>بر اساس اندازه</h3>
                                    <a href="<?php echo esc_url(home_url('/startups')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">🚀</span>
                                        </div>
                                        <div class="mega-menu-title">استارتاپ‌ها</div>
                                        <div class="mega-menu-desc">برای بنیان‌گذاران</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/teams')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(16, 185, 129, 0.1);">
                                            <span style="color: rgb(16, 185, 129);">👥</span>
                                        </div>
                                        <div class="mega-menu-title">تیم‌های در حال رشد</div>
                                        <div class="mega-menu-desc">مدیریت پیچیدگی</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/enterprise')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(168, 85, 247, 0.1);">
                                            <span style="color: rgb(168, 85, 247);">🏢</span>
                                        </div>
                                        <div class="mega-menu-title">سازمانی</div>
                                        <div class="mega-menu-desc">حکمرانی و کنترل</div>
                                    </a>
                                </div>
                                
                                <div class="mega-menu-section">
                                    <h3>بر اساس صنایع</h3>
                                    <a href="<?php echo esc_url(home_url('/technology')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(59, 130, 246, 0.1);">
                                            <span style="color: rgb(59, 130, 246);">💻</span>
                                        </div>
                                        <div class="mega-menu-title">فناوری</div>
                                        <div class="mega-menu-desc">برای شرکت‌های نرم‌افزاری</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/agencies')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(239, 68, 68, 0.1);">
                                            <span style="color: rgb(239, 68, 68);">🎯</span>
                                        </div>
                                        <div class="mega-menu-title">آژانس‌ها</div>
                                        <div class="mega-menu-desc">مدیریت پروژه مشتریان</div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </li>

                    <!-- Resources Mega Menu -->
                    <li class="nav-item" style="position: relative;">
                        <a href="#" style="display: flex; align-items: center;">
                            منابع
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-right: 0.25rem;">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </a>
                        <div class="mega-menu" style="width: 600px;">
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem;">
                                <div class="mega-menu-section">
                                    <a href="<?php echo esc_url(home_url('/docs')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">📖</span>
                                        </div>
                                        <div class="mega-menu-title">مستندات</div>
                                        <div class="mega-menu-desc">کمک فوری دریافت کنید</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/blog')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">📝</span>
                                        </div>
                                        <div class="mega-menu-title">بلاگ</div>
                                        <div class="mega-menu-desc">مقالات و اخبار جدید</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/templates')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">📋</span>
                                        </div>
                                        <div class="mega-menu-title">قالب‌ها</div>
                                        <div class="mega-menu-desc">شروع سریع با قالب‌ها</div>
                                    </a>
                                </div>
                                
                                <div class="mega-menu-section">
                                    <a href="<?php echo esc_url(home_url('/download')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">⬇️</span>
                                        </div>
                                        <div class="mega-menu-title">دانلود</div>
                                        <div class="mega-menu-desc">اپ موبایل و دسکتاپ</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/api')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">⚙️</span>
                                        </div>
                                        <div class="mega-menu-title">مرجع API</div>
                                        <div class="mega-menu-desc">توسعه روی پلنو</div>
                                    </a>
                                    <a href="<?php echo esc_url(home_url('/security')); ?>" class="mega-menu-item">
                                        <div class="mega-menu-icon" style="background: rgba(107, 114, 128, 0.1);">
                                            <span style="color: rgb(107, 114, 128);">🔒</span>
                                        </div>
                                        <div class="mega-menu-title">امنیت</div>
                                        <div class="mega-menu-desc">امنیت سطح سازمانی</div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </li>

                    <!-- Simple Links -->
                    <li><a href="<?php echo esc_url(home_url('/pricing')); ?>">قیمت‌گذاری</a></li>
                    <li><a href="<?php echo esc_url(home_url('/enterprise')); ?>">سازمانی</a></li>
                </ul>
            </nav>

            <!-- User Actions -->
            <div class="flex items-center gap-4" style="display: flex; align-items: center; gap: 1rem;">
                <!-- Dark Mode Toggle -->
                <button id="dark-mode-toggle" 
                        class="btn-glass" 
                        style="padding: 0.5rem; border-radius: var(--radius); border: 1px solid hsl(var(--border)); background: transparent;"
                        aria-label="تغییر حالت تاریک/روشن">
                    <svg class="w-4 h-4" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                    </svg>
                </button>

                <!-- Login Button -->
                <a href="https://dev.planooo.com/login" style="color: hsl(var(--muted-foreground)); font-size: 0.875rem; text-decoration: none; padding: 0.5rem 0.75rem; border-radius: var(--radius); transition: var(--transition);">ورود</a>
            </div>

            <!-- Mobile Menu Toggle -->
            <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="منوی موبایل">
                <svg class="w-6 h-6" width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>
        </div>
    </div>
</header>

<!-- Mobile Menu -->
<div class="mobile-menu" id="mobile-menu">
    <nav>
        <ul class="nav-links">
            <li><a href="<?php echo esc_url(home_url('/product')); ?>">محصول</a></li>
            <li><a href="<?php echo esc_url(home_url('/solutions')); ?>">راه‌حل‌ها</a></li>
            <li><a href="<?php echo esc_url(home_url('/integrations')); ?>">یکپارچه‌سازی‌ها</a></li>
            <li><a href="<?php echo esc_url(home_url('/resources')); ?>">منابع</a></li>
            <li><a href="<?php echo esc_url(home_url('/pricing')); ?>">قیمت‌گذاری</a></li>
            <li><a href="<?php echo esc_url(home_url('/enterprise')); ?>">سازمانی</a></li>
            <li><a href="<?php echo esc_url(home_url('/contact-sales')); ?>">تماس با فروش</a></li>
            <li><a href="https://dev.planooo.com/login">ورود</a></li>
        </ul>
    </nav>
</div>

<main class="main-content">
