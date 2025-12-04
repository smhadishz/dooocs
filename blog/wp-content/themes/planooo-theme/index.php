<?php get_header(); ?>

<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="hero-content">
            <h1 class="hero-title">مدیریت پروژه‌های خود را متحول کنید</h1>
            <p class="hero-subtitle">
                با Planooo، تیم‌تان را هماهنگ کنید، وظایف را پیگیری کنید و پروژه‌ها را با موفقیت به پایان برسانید
            </p>
            <div class="flex items-center justify-center gap-4 mt-8">
                <a href="<?php echo esc_url(home_url('/projects')); ?>" class="btn btn-primary">
                    شروع پروژه جدید
                </a>
                <a href="<?php echo esc_url(home_url('/demo')); ?>" class="btn btn-secondary">
                    مشاهده دمو
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Dashboard Stats -->
<section class="p-4">
    <div class="container">
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">12</div>
                <div class="stat-label">پروژه‌های فعال</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">48</div>
                <div class="stat-label">وظایف تکمیل شده</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">8</div>
                <div class="stat-label">اعضای تیم</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">94%</div>
                <div class="stat-label">نرخ موفقیت</div>
            </div>
        </div>
    </div>
</section>

<!-- Recent Projects -->
<section class="p-4">
    <div class="container">
        <div class="flex items-center justify-between mb-4">
            <h2 class="text-2xl font-bold">پروژه‌های اخیر</h2>
            <a href="<?php echo esc_url(home_url('/projects')); ?>" class="btn btn-secondary btn-sm">
                مشاهده همه
            </a>
        </div>

        <div class="dashboard-grid">
            <!-- Project Card 1 -->
            <div class="project-card">
                <div class="project-status status-active">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    در حال انجام
                </div>
                <h3 class="text-lg font-semibold mb-2">طراحی وب‌سایت جدید</h3>
                <p class="text-sm text-gray-600 mb-4">طراحی و توسعه وب‌سایت شرکتی با فناوری‌های مدرن</p>
                
                <div class="progress">
                    <div class="progress-bar" style="width: 75%"></div>
                </div>
                <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>75% تکمیل شده</span>
                    <span>15 روز باقی‌مانده</span>
                </div>

                <div class="flex items-center justify-between">
                    <div class="team-members">
                        <div class="team-avatar">ع</div>
                        <div class="team-avatar">س</div>
                        <div class="team-avatar">م</div>
                        <div class="team-avatar">+2</div>
                    </div>
                    <div class="text-sm text-gray-500">تاریخ: 1403/01/15</div>
                </div>
            </div>

            <!-- Project Card 2 -->
            <div class="project-card">
                <div class="project-status status-pending">
                    <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    در انتظار
                </div>
                <h3 class="text-lg font-semibold mb-2">اپلیکیشن موبایل</h3>
                <p class="text-sm text-gray-600 mb-4">توسعه اپلیکیشن iOS و Android برای مدیریت پروژه</p>
                
                <div class="progress">
                    <div class="progress-bar" style="width: 30%"></div>
                </div>
                <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>30% تکمیل شده</span>
                    <span>45 روز باقی‌مانده</span>
                </div>

                <div class="flex items-center justify-between">
                    <div class="team-members">
                        <div class="team-avatar">ر</div>
                        <div class="team-avatar">ن</div>
                        <div class="team-avatar">+1</div>
                    </div>
                    <div class="text-sm text-gray-500">تاریخ: 1403/02/01</div>
                </div>
            </div>

            <!-- Project Card 3 -->
            <div class="project-card">
                <div class="project-status status-completed">
                    <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                    تکمیل شده
                </div>
                <h3 class="text-lg font-semibold mb-2">سیستم CRM</h3>
                <p class="text-sm text-gray-600 mb-4">پیاده‌سازی سیستم مدیریت ارتباط با مشتری</p>
                
                <div class="progress">
                    <div class="progress-bar" style="width: 100%"></div>
                </div>
                <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>100% تکمیل شده</span>
                    <span>تکمیل شده</span>
                </div>

                <div class="flex items-center justify-between">
                    <div class="team-members">
                        <div class="team-avatar">ف</div>
                        <div class="team-avatar">ح</div>
                        <div class="team-avatar">+3</div>
                    </div>
                    <div class="text-sm text-gray-500">تاریخ: 1402/12/20</div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Quick Actions -->
<section class="p-4">
    <div class="container">
        <h2 class="text-2xl font-bold mb-4">اقدامات سریع</h2>
        <div class="dashboard-grid">
            <div class="card">
                <h3 class="text-lg font-semibold mb-2">پروژه جدید</h3>
                <p class="text-sm text-gray-600 mb-4">شروع یک پروژه جدید و تعریف اهداف</p>
                <a href="<?php echo esc_url(home_url('/projects/new')); ?>" class="btn btn-primary w-full">
                    ایجاد پروژه
                </a>
            </div>

            <div class="card">
                <h3 class="text-lg font-semibold mb-2">وظیفه جدید</h3>
                <p class="text-sm text-gray-600 mb-4">اضافه کردن وظیفه جدید به پروژه</p>
                <a href="<?php echo esc_url(home_url('/tasks/new')); ?>" class="btn btn-primary w-full">
                    ایجاد وظیفه
                </a>
            </div>

            <div class="card">
                <h3 class="text-lg font-semibold mb-2">گزارش‌گیری</h3>
                <p class="text-sm text-gray-600 mb-4">مشاهده گزارش‌های عملکرد و پیشرفت</p>
                <a href="<?php echo esc_url(home_url('/reports')); ?>" class="btn btn-primary w-full">
                    مشاهده گزارش‌ها
                </a>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>