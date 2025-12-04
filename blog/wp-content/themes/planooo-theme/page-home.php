<?php
/**
 * Template Name: Home Page - React App Style
 */

get_header(); ?>

<main class="min-h-screen bg-background">
    <!-- Hero Section - React App Style -->
    <section class="relative overflow-hidden section-padding bg-background">
        <!-- Beautiful gradient background -->
        <div class="absolute inset-0 pointer-events-none">
            <div class="w-full h-full bg-gradient-to-br from-primary-soft/40 via-transparent to-primary-soft/20" />
            <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary/30 to-transparent rounded-full blur-3xl animate-pulse" />
            <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-primary-glow/30 to-transparent rounded-full blur-3xl animate-pulse" />
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/10 via-transparent to-primary-glow/10 rounded-full blur-3xl" />
        </div>

        <div class="relative max-w-7xl mx-auto container-padding">
            <div class="grid lg:grid-cols-2 gap-16 items-center">
                <!-- Left column: headline + CTAs + trust -->
                <div class="text-center lg:text-right space-y-10 animate-fade-in">
                    <div class="space-y-6">
                        <!-- Enhanced rating pill -->
                        <div class="inline-flex items-center gap-3 px-6 py-3 rounded-full glass shadow-soft animate-scale-in">
                            <svg class="w-5 h-5 fill-current text-primary" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                            <span class="font-semibold text-primary">4.6 امتیاز</span>
                            <span class="text-muted-foreground">|</span>
                            <span class="text-muted-foreground">25,000+ نظر</span>
                        </div>

                        <h1 class="font-bold leading-tight text-balance animate-slide-up">
                            پلتفرم
                            <span class="gradient-text block"> مدیریت پروژه </span>
                            پلنو
                        </h1>

                        <p class="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed text-balance animate-fade-in">
                            با پلنو، پروژه‌هاتون رو با Kanban Board، تقویم هوشمند و ابزارهای همکاری تیمی مدیریت کنید. ساده، قدرتمند و همه‌کاره. بیش از ۱۰۰,۰۰۰ تیم بهمون اعتماد کردن.
                        </p>
                    </div>

                    <!-- Enhanced CTAs -->
                    <div class="flex flex-col sm:flex-row gap-6 justify-center lg:justify-end animate-slide-up">
                        <a href="https://app.planooo.com" class="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold hover-lift">
                            شروع رایگان
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                        </a>
                        <button class="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                            <svg class="w-5 h-5 fill-current mr-2" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                            تماشای دمو
                        </button>
                    </div>

                    <!-- Enhanced trust bullets -->
                    <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-6 text-sm animate-fade-in">
                        <div class="flex items-center gap-3 px-4 py-2 rounded-full bg-green-50 dark:bg-green-950/20">
                            <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <span class="text-green-700 dark:text-green-300 font-medium">رایگان برای همیشه، بدون کارت</span>
                        </div>
                        <div class="flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/20">
                            <div class="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                            <span class="text-blue-700 dark:text-blue-300 font-medium">راه‌اندازی در چند ثانیه</span>
                        </div>
                    </div>
                </div>

                <!-- Enhanced Right column: Planooo Dashboard -->
                <div class="relative animate-scale-in">
                    <div class="relative glass rounded-3xl p-6 shadow-beautiful overflow-hidden">
                        <div class="w-full h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl shadow-soft flex items-center justify-center">
                            <div class="text-center">
                                <div class="w-16 h-16 bg-primary rounded-xl mx-auto mb-4 flex items-center justify-center">
                                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                    </svg>
                                </div>
                                <h3 class="text-lg font-semibold text-foreground mb-2">داشبورد پلنو</h3>
                                <p class="text-sm text-muted-foreground">مدیریت پروژه‌هایتان را شروع کنید</p>
                            </div>
                        </div>
                        <div class="absolute -top-6 -right-6 gradient-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
                            جدید!
                        </div>
                    </div>
                    <div class="absolute -bottom-8 -left-8 card-enhanced rounded-2xl p-6 shadow-soft">
                        <div class="flex items-center gap-4">
                            <div class="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-glow"></div>
                            <div>
                                <div class="text-sm font-bold text-foreground">+۱۲۰ کاربر آنلاین</div>
                                <div class="text-xs text-muted-foreground">در حال حاضر</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Enhanced logos strip -->
            <div class="mt-20 animate-fade-in">
                <div class="text-center text-sm text-muted-foreground mb-8 font-medium">مورد اعتماد شرکت‌های پیشرو</div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
                    <?php for ($i = 1; $i <= 6; $i++): ?>
                    <div class="h-12 bg-gradient-to-r from-muted to-muted/50 rounded-lg flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300">
                        <div class="w-8 h-8 bg-primary/20 rounded"></div>
                    </div>
                    <?php endfor; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-background">
        <div class="max-w-7xl mx-auto container-padding">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold mb-4">
                    چرا <span class="gradient-text">پلنو</span> را انتخاب کنید؟
                </h2>
                <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
                    ابزارهای قدرتمند و ساده برای مدیریت پروژه‌هایتان
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <?php
                $features = [
                    [
                        'icon' => 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
                        'title' => 'مدیریت پروژه',
                        'description' => 'با Kanban Board و تقویم هوشمند پروژه‌هایتان را مدیریت کنید'
                    ],
                    [
                        'icon' => 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
                        'title' => 'همکاری تیمی',
                        'description' => 'با تیم‌تان در زمان واقعی همکاری کنید و پیشرفت را دنبال کنید'
                    ],
                    [
                        'icon' => 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                        'title' => 'گزارش‌گیری',
                        'description' => 'گزارش‌های دقیق و تحلیلی از پیشرفت پروژه‌هایتان دریافت کنید'
                    ]
                ];

                foreach ($features as $feature):
                ?>
                <div class="card-enhanced p-6 text-center hover-lift">
                    <div class="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="<?php echo $feature['icon']; ?>"></path>
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-3"><?php echo $feature['title']; ?></h3>
                    <p class="text-muted-foreground"><?php echo $feature['description']; ?></p>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-r from-primary/5 to-primary-glow/5">
        <div class="max-w-4xl mx-auto text-center container-padding">
            <h2 class="text-3xl font-bold mb-4">
                آماده شروع هستید؟
            </h2>
            <p class="text-xl text-muted-foreground mb-8">
                همین حالا رایگان شروع کنید و پروژه‌هایتان را بهتر مدیریت کنید
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://app.planooo.com" class="btn-primary px-8 py-3 text-lg font-semibold hover-lift">
                    شروع رایگان
                </a>
                <a href="/contact" class="btn-secondary px-8 py-3 text-lg font-semibold">
                    تماس با ما
                </a>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
