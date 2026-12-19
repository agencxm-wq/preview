/* ============================================
POKER MOSCOW - JavaScript (финальная версия)
============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // 1. FAQ Accordion (главная, «Вопрос-ответ»)
    var faqQuestions = document.querySelectorAll('.faq__question');
    faqQuestions.forEach(function (question) {
        question.addEventListener('click', function () {
            var item = this.parentElement;
            var isActive = item.classList.contains('active');

            document.querySelectorAll('.faq__item').forEach(function (faqItem) { faqItem.classList.remove('active'); });
            document.querySelectorAll('.faq__question').forEach(function (q) { q.classList.remove('active'); });

            if (!isActive) {
                item.classList.add('active');
                this.classList.add('active');
            }
        });
    });

    // 2. Smooth scroll для меню и якорей
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var headerHeight = document.querySelector('.header').offsetHeight;
                    var targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            }
        });
    });

    // 3. Анимация появления блоков при скролле
    var observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .rule-card, .additional-card, .training__topic, .blog__featured, .blog__articles').forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 4. Запуск видео в разделе "Покер на раздевание" по клику
    var videoPreview = document.getElementById('strippedVideoPreview');
    var videoEl = document.getElementById('strippedVideo');
    if (videoPreview && videoEl) {
        videoPreview.addEventListener('click', function () {
            if (!videoPreview.classList.contains('is-playing')) {
                videoPreview.classList.add('is-playing');
                videoEl.play().catch(function (err) { console.log('Автозапуск заблокирован:', err); });
            }
        });
    }

    // 5. Гамбургер-меню
    var navToggle = document.querySelector('.nav__toggle');
    var nav = document.querySelector('.nav');
    if (navToggle && nav) {
        navToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            nav.classList.toggle('is-open');
        });

        document.querySelectorAll('.nav__link').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('is-open');
            });
        });

        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
                nav.classList.remove('is-open');
            }
        });
    }

    // 6. Блог на главной: разворачивание статьи «Предисловие»
    var toggleArticleBtn = document.getElementById('toggleArticleBtn');
    var featuredArticle = document.getElementById('featured-article');
    if (toggleArticleBtn && featuredArticle) {
        toggleArticleBtn.addEventListener('click', function () {
            var isExpanded = featuredArticle.classList.contains('is-expanded');
            featuredArticle.classList.toggle('is-expanded');
            var textSpan = this.querySelector('.blog__toggle-text');
            if (textSpan) {
                textSpan.textContent = isExpanded ? 'Развернуть статью' : 'Свернуть статью';
            }
            this.setAttribute('aria-expanded', String(!isExpanded));
        });
    }

    // 7. Страницы статей: аккордеоны вопросов
    var qaItems = document.querySelectorAll('.qa-item');
    qaItems.forEach(function (item) {
        var q = item.querySelector('.qa-question');
        if (!q) return;
        q.addEventListener('click', function () {
            var answer = item.querySelector('.qa-answer');
            if (!answer) return;
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 8. Страницы статей: «Развернуть всё / Свернуть всё»
    function expandAll() {
        qaItems.forEach(function (item) {
            var answer = item.querySelector('.qa-answer');
            if (!answer) return;
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        });
    }
    function collapseAll() {
        qaItems.forEach(function (item) {
            var answer = item.querySelector('.qa-answer');
            if (!answer) return;
            item.classList.remove('active');
            answer.style.maxHeight = null;
        });
    }
    ['expandAll', 'expandAllBottom'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.addEventListener('click', expandAll);
    });
    ['collapseAll', 'collapseAllBottom'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.addEventListener('click', collapseAll);
    });

    // Пересчёт высоты открытых ответов при изменении окна
    window.addEventListener('resize', function () {
        document.querySelectorAll('.qa-item.active .qa-answer').forEach(function (a) {
            a.style.maxHeight = a.scrollHeight + 'px';
        });
    });

    // 9. Открыть вопрос, на который ведёт ссылка (из содержания)
    if (window.location.hash) {
        var hashTarget = null;
        try { hashTarget = document.querySelector(window.location.hash); } catch (e) { hashTarget = null; }
        if (hashTarget && hashTarget.classList.contains('qa-item')) {
            hashTarget.classList.add('active');
            var ans = hashTarget.querySelector('.qa-answer');
            if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
        }
    }
});