<?php
/**
 * Template Name: Templates
 * 
 * This is a custom template for displaying ready-made templates
 */

get_header(); ?>

<main class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
        <!-- Page Header -->
        <div class="text-center mb-12">
            <h1 class="text-4xl font-bold text-foreground mb-4">قالب‌های آماده Planooo</h1>
            <p class="text-muted-foreground text-lg max-w-2xl mx-auto">
                مجموعه‌ای از بهترین قالب‌های آماده برای مدیریت پروژه، کار تیمی و افزایش بهره‌وری
            </p>
        </div>

        <!-- Template Categories -->
        <div class="mb-12">
            <h2 class="text-2xl font-semibold text-foreground mb-6 text-center">دسته‌بندی قالب‌ها</h2>
            <div class="template-category-grid grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Project Management Templates -->
                <div class="template-category-card bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">مدیریت پروژه</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب‌های تخصصی برای مدیریت پروژه‌های مختلف</p>
                        <span class="template-category-badge">12 قالب</span>
                    </div>
                </div>

                <!-- Team Collaboration Templates -->
                <div class="template-category-card bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">کار تیمی</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب‌های همکاری تیمی و مدیریت وظایف</p>
                        <span class="template-category-badge">8 قالب</span>
                    </div>
                </div>

                <!-- Marketing Templates -->
                <div class="template-category-card bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">بازاریابی</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب‌های کمپین‌های بازاریابی و تحلیل داده</p>
                        <span class="template-category-badge">6 قالب</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Featured Templates -->
        <div class="mb-12">
            <h2 class="text-2xl font-semibold text-foreground mb-6 text-center">قالب‌های ویژه</h2>
            <div class="template-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Agile Project Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">مدیریت پروژه</span>
                            <span class="template-rating text-sm">⭐ 4.9</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب Agile Project</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب کامل برای مدیریت پروژه‌های Agile با Sprint planning و Retrospective</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">2,450 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>

                <!-- Content Calendar Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-green-500/10 to-blue-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">بازاریابی</span>
                            <span class="template-rating text-sm">⭐ 4.8</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب تقویم محتوا</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب برنامه‌ریزی محتوا برای شبکه‌های اجتماعی و وبلاگ</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">1,890 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>

                <!-- Team Retrospective Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-orange-500/10 to-red-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">کار تیمی</span>
                            <span class="template-rating text-sm">⭐ 4.7</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب Retrospective</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب جلسات بازبینی تیم با ابزارهای تحلیل عملکرد</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">1,234 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>

                <!-- Bug Tracking Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-red-500/10 to-pink-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">مدیریت پروژه</span>
                            <span class="template-rating text-sm">⭐ 4.6</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب Bug Tracking</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب پیگیری و مدیریت باگ‌ها در پروژه‌های نرم‌افزاری</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">987 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>

                <!-- Event Planning Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-purple-500/10 to-indigo-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">مدیریت رویداد</span>
                            <span class="template-rating text-sm">⭐ 4.5</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب برنامه‌ریزی رویداد</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب کامل برای برنامه‌ریزی و مدیریت رویدادهای مختلف</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">756 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>

                <!-- Customer Support Template -->
                <div class="template-card bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div class="aspect-video bg-gradient-to-br from-teal-500/10 to-green-500/10 flex items-center justify-center">
                        <svg class="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-3">
                            <span class="template-category-badge">پشتیبانی</span>
                            <span class="template-rating text-sm">⭐ 4.4</span>
                        </div>
                        <h3 class="text-xl font-semibold text-foreground mb-2">قالب پشتیبانی مشتری</h3>
                        <p class="text-muted-foreground text-sm mb-4">قالب مدیریت تیکت‌ها و درخواست‌های پشتیبانی</p>
                        <div class="flex items-center justify-between">
                            <span class="template-downloads">654 دانلود</span>
                            <a href="#" class="text-primary hover:text-primary-foreground font-medium transition-colors">مشاهده قالب</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Call to Action -->
        <div class="templates-cta text-center">
            <h2 class="text-3xl font-bold text-foreground mb-4">آماده شروع کار هستید؟</h2>
            <p class="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
                از قالب‌های آماده ما استفاده کنید و در زمان خود صرفه‌جویی کنید. 
                همه قالب‌ها قابل شخصی‌سازی و بهینه‌سازی هستند.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://app.planooo.com/signup" class="btn btn-hero px-8 py-3">
                    شروع رایگان
                </a>
                <a href="#" class="btn btn-ghost px-8 py-3">
                    مشاهده همه قالب‌ها
                </a>
            </div>
        </div>
    </div>
</main>

<?php get_footer(); ?>
