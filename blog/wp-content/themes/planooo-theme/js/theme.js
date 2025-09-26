/**
 * Planooo Theme JavaScript - EXACT React app functionality
 */

(function() {
    'use strict';

    // Dark mode functionality
    function initDarkMode() {
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        const mobileDarkModeToggle = document.getElementById('mobile-dark-mode-toggle');
        const html = document.documentElement;
        
        // Check for saved theme preference or default to system preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Set initial theme based on saved preference or system preference
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            html.classList.add('dark');
            updateToggleStates(true);
        } else {
            html.classList.remove('dark');
            updateToggleStates(false);
        }
        
        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            // Only auto-switch if user hasn't manually set a preference
            if (!localStorage.getItem('theme')) {
                if (e.matches) {
                    html.classList.add('dark');
                    updateToggleStates(true);
                } else {
                    html.classList.remove('dark');
                    updateToggleStates(false);
                }
            }
        });
        
        // Toggle dark mode function
        function toggleDarkMode() {
            const isDark = html.classList.contains('dark');
            
            if (isDark) {
                html.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                updateToggleStates(false);
            } else {
                html.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                updateToggleStates(true);
            }
        }
        
        // Update toggle button states
        function updateToggleStates(isDark) {
            if (darkModeToggle) {
                darkModeToggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
                // Update icon based on current state
                if (isDark) {
                    darkModeToggle.innerHTML = `
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                    `;
                } else {
                    darkModeToggle.innerHTML = `
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                        </svg>
                    `;
                }
            }
            
            if (mobileDarkModeToggle) {
                mobileDarkModeToggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
                if (isDark) {
                    mobileDarkModeToggle.innerHTML = `
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                        حالت روشن
                    `;
                } else {
                    mobileDarkModeToggle.innerHTML = `
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                        </svg>
                        حالت تاریک
                    `;
                }
            }
        }
        
        // Desktop dark mode toggle
        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', toggleDarkMode);
        }
        
        // Mobile dark mode toggle
        if (mobileDarkModeToggle) {
            mobileDarkModeToggle.addEventListener('click', toggleDarkMode);
        }
    }

    // Mobile menu functionality
    function initMobileMenu() {
        const mobileMenuButton = document.querySelector('[onclick="toggleMobileMenu()"]');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function(e) {
                e.preventDefault();
                toggleMobileMenu();
            });
        }
    }

    // Global toggle function for mobile menu
    window.toggleMobileMenu = function() {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.toggle('hidden');
        }
    };

    // Articles sorting functionality
    function initArticlesSorting() {
        const sortButtons = document.querySelectorAll('[data-sort]');
        const articlesContainer = document.querySelector('.articles-container');
        
        if (sortButtons.length && articlesContainer) {
            sortButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const sortType = this.getAttribute('data-sort');
                    
                    // Remove active class from all buttons
                    sortButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Sort articles based on type
                    sortArticles(sortType);
                });
            });
        }
    }

    // Sort articles function
    function sortArticles(sortType) {
        const articlesContainer = document.querySelector('.articles-container');
        if (!articlesContainer) return;
        
        const articles = Array.from(articlesContainer.children);
        
        articles.sort((a, b) => {
            if (sortType === 'popular') {
                const viewsA = parseInt(a.getAttribute('data-views') || '0');
                const viewsB = parseInt(b.getAttribute('data-views') || '0');
                return viewsB - viewsA;
            } else if (sortType === 'recent') {
                const dateA = new Date(a.getAttribute('data-date') || '');
                const dateB = new Date(b.getAttribute('data-date') || '');
                return dateB - dateA;
            }
            return 0;
        });
        
        // Reorder articles in container
        articles.forEach(article => {
            articlesContainer.appendChild(article);
        });
    }

    // Category filtering
    function initCategoryFilter() {
        const categoryLinks = document.querySelectorAll('.category-filter a');
        const articlesContainer = document.querySelector('.articles-container');
        
        if (categoryLinks.length && articlesContainer) {
            categoryLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const category = this.getAttribute('data-category');
                    
                    // Remove active class from all category links
                    categoryLinks.forEach(l => l.classList.remove('active'));
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // Filter articles by category
                    filterArticlesByCategory(category);
                });
            });
        }
    }

    // Filter articles by category
    function filterArticlesByCategory(category) {
        const articles = document.querySelectorAll('.article-card');
        
        articles.forEach(article => {
            const articleCategory = article.getAttribute('data-category');
            
            if (category === 'all' || articleCategory === category) {
                article.style.display = 'block';
            } else {
                article.style.display = 'none';
            }
        });
    }

    // Intersection Observer for animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.project-card, .kanban-item, .timeline-item, .metric-card, .article-card');
        animateElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
            observer.observe(el);
        });
    }

    // Progress bar animations
    function initProgressBars() {
        const progressBars = document.querySelectorAll('.project-progress-bar');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const width = progressBar.getAttribute('data-progress') || '0';
                    progressBar.style.setProperty('--progress-width', width + '%');
                    progressBar.style.width = width + '%';
                    progressObserver.unobserve(progressBar);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => progressObserver.observe(bar));
    }

    // Kanban drag and drop functionality
    function initKanbanDragDrop() {
        const kanbanItems = document.querySelectorAll('.kanban-item');
        const kanbanColumns = document.querySelectorAll('.kanban-column');

        kanbanItems.forEach(item => {
            item.draggable = true;
            
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.id);
                item.classList.add('dragging');
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });
        });

        kanbanColumns.forEach(column => {
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
                column.classList.add('drag-over');
            });

            column.addEventListener('dragleave', () => {
                column.classList.remove('drag-over');
            });

            column.addEventListener('drop', (e) => {
                e.preventDefault();
                column.classList.remove('drag-over');
                
                const itemId = e.dataTransfer.getData('text/plain');
                const item = document.getElementById(itemId);
                
                if (item && column !== item.parentElement) {
                    column.appendChild(item);
                    
                    // Add animation
                    item.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                    }, 200);
                }
            });
        });
    }

    // Floating action button
    function initFloatingAction() {
        const fab = document.createElement('div');
        fab.className = 'floating-action';
        fab.innerHTML = `
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
        `;
        
        fab.addEventListener('click', () => {
            // Scroll to top with smooth animation
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        document.body.appendChild(fab);

        // Show/hide based on scroll position
        let isVisible = false;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300 && !isVisible) {
                fab.style.display = 'flex';
                fab.style.opacity = '0';
                fab.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    fab.style.opacity = '1';
                    fab.style.transform = 'scale(1)';
                }, 10);
                isVisible = true;
            } else if (window.scrollY <= 300 && isVisible) {
                fab.style.opacity = '0';
                fab.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    fab.style.display = 'none';
                }, 300);
                isVisible = false;
            }
        });
    }

    // Interactive card effects
    function initInteractiveCards() {
        const cards = document.querySelectorAll('.interactive-card, .project-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // Parallax effect for hero section
    function initParallaxEffect() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            heroSection.style.transform = `translateY(${parallax}px)`;
        });
    }

    // Typing animation for hero text
    function initTypingAnimation() {
        const heroTitle = document.querySelector('.hero-title .gradient-text');
        if (!heroTitle) return;

        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid hsl(var(--primary))';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 500);
    }

    // Counter animation for metrics
    function initCounterAnimation() {
        const counters = document.querySelectorAll('.metric-value');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.textContent);
                    const increment = target / 50;
                    let current = 0;
                    
                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            counter.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // Search functionality with debouncing
    function initSearchFunctionality() {
        const searchInput = document.querySelector('input[type="text"][placeholder*="جستجو"]');
        if (!searchInput) return;

        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.toLowerCase();
                const articles = document.querySelectorAll('.article-card, .kanban-item');
                
                articles.forEach(article => {
                    const title = article.querySelector('h2, h3, .kanban-title')?.textContent.toLowerCase() || '';
                    const content = article.textContent.toLowerCase();
                    
                    if (title.includes(query) || content.includes(query)) {
                        article.style.display = 'block';
                        article.style.animation = 'fadeIn 0.3s ease';
                    } else {
                        article.style.display = 'none';
                    }
                });
            }, 300);
        });
    }

    // Initialize all functionality when DOM is ready
    function init() {
        initDarkMode();
        initMobileMenu();
        initArticlesSorting();
        initCategoryFilter();
        initScrollAnimations();
        initProgressBars();
        initKanbanDragDrop();
        initFloatingAction();
        initInteractiveCards();
        initParallaxEffect();
        initTypingAnimation();
        initCounterAnimation();
        initSearchFunctionality();
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
