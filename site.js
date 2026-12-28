document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');
    if(hamburger && menu) {
        hamburger.addEventListener('click', () => {
            const isHidden = menu.style.display === 'none' || !menu.style.display;
            menu.style.display = isHidden ? 'flex' : 'none';
            if(isHidden) {
                menu.style.flexDirection = 'column';
                menu.style.position = 'absolute';
                menu.style.top = '70px';
                menu.style.left = '0';
                menu.style.right = '0';
                menu.style.background = 'var(--bg-elevated)';
                menu.style.padding = '20px';
                menu.style.borderBottom = '1px solid var(--border-container)';
            }
        });
    }

    // Protection Script
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.onkeydown = function(e) {
        if (e.keyCode == 123) return false;
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
        if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
    }
});
