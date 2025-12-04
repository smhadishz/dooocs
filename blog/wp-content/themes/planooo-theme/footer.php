</main>

<footer class="site-footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section">
                <h4>محصول</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/features')); ?>">ویژگی‌ها</a></li>
                    <li><a href="<?php echo esc_url(home_url('/integrations')); ?>">یکپارچه‌سازی‌ها</a></li>
                    <li><a href="<?php echo esc_url(home_url('/pricing')); ?>">قیمت‌گذاری</a></li>
                    <li><a href="<?php echo esc_url(home_url('/changelog')); ?>">تغییرات</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>شرکت</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/about')); ?>">درباره ما</a></li>
                    <li><a href="<?php echo esc_url(home_url('/blog')); ?>">بلاگ</a></li>
                    <li><a href="<?php echo esc_url(home_url('/careers')); ?>">فرصت‌های شغلی</a></li>
                    <li><a href="<?php echo esc_url(home_url('/contact')); ?>">تماس با ما</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>منابع</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/docs')); ?>">مستندات</a></li>
                    <li><a href="<?php echo esc_url(home_url('/help')); ?>">مرکز راهنمایی</a></li>
                    <li><a href="<?php echo esc_url(home_url('/community')); ?>">انجمن</a></li>
                    <li><a href="<?php echo esc_url(home_url('/support')); ?>">پشتیبانی</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>قانونی</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/privacy')); ?>">حریم خصوصی</a></li>
                    <li><a href="<?php echo esc_url(home_url('/terms')); ?>">شرایط استفاده</a></li>
                    <li><a href="<?php echo esc_url(home_url('/security')); ?>">امنیت</a></li>
                    <li><a href="<?php echo esc_url(home_url('/cookies')); ?>">کوکی‌ها</a></li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <p>© <?php echo date('Y'); ?> Planooo. تمامی حقوق محفوظ است.</p>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>

<script>
// Dark mode toggle
document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.classList.add(currentTheme);
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            if (html.classList.contains('dark')) {
                html.classList.remove('dark');
                html.classList.add('light');
                localStorage.setItem('theme', 'light');
            } else {
                html.classList.remove('light');
                html.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
});
</script>

</body>
</html>
