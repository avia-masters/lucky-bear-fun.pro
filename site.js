document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const overlay = document.getElementById('mobile-menu-overlay');
    const panel = document.getElementById('mobile-menu-panel');
    const openBtns = [document.getElementById('open-mobile-menu'), document.getElementById('open-mobile-menu-bottom')];
    const closeBtn = document.getElementById('close-mobile-menu');

    function openMenu() {
        if (!overlay || !panel) return;
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            panel.classList.remove('translate-y-full');
        }, 10);
        document.body.classList.add('overflow-hidden');
    }

    function closeMenu() {
        if (!overlay || !panel) return;
        overlay.classList.add('opacity-0');
        panel.classList.add('translate-y-full');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
        document.body.classList.remove('overflow-hidden');
    }

    openBtns.forEach(btn => btn?.addEventListener('click', openMenu));
    closeBtn?.addEventListener('click', closeMenu);
    overlay?.addEventListener('click', (e) => {
        if (e.target === overlay) closeMenu();
    });

    // Protection Script (Anti-Copy)
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.onkeydown = function(e) {
        if (e.keyCode == 123) return false; // F12
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false; // Ctrl+Shift+I
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false; // Ctrl+Shift+J
        if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false; // Ctrl+U
    }

    // Carousel Logic (from donor code)
    const carousels = document.querySelectorAll('[data-sentry-component="CarouselContent"]');
    carousels.forEach((carouselWrapper, i) => {
        const track = carouselWrapper.querySelector(".flex"); // Simplified selector for static HTML
        if (!track) return;
        
        const container = carouselWrapper.closest('[role="region"]');
        if (!container) return;

        const btnPrev = container.querySelector('.carousel-prev');
        const btnNext = container.querySelector('.carousel-next');

        let offset = 0;
        const step = 260;
        const intervalMs = 4500;

        function scrollCarousel(dir = 1) {
            const maxOffset = track.scrollWidth - carouselWrapper.clientWidth;
            offset += dir * step;
            if (offset < 0) offset = 0;
            if (offset > maxOffset) offset = 0;
            track.style.transform = `translate3d(-${offset}px, 0, 0)`;
            track.style.transition = "transform 0.6s ease";
        }

        if (btnPrev) btnPrev.addEventListener("click", () => scrollCarousel(-1));
        if (btnNext) btnNext.addEventListener("click", () => scrollCarousel(1));

        let autoScroll = setInterval(scrollCarousel, intervalMs);
        carouselWrapper.addEventListener("mouseenter", () => clearInterval(autoScroll));
        carouselWrapper.addEventListener("mouseleave", () => {
            autoScroll = setInterval(scrollCarousel, intervalMs);
        });
    });
});
