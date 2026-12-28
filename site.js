'use strict';

// Список страниц твоего нового сайта lucky-bear-fun.pro
const DIRECTORY = [
  ["Главная", "index.html", "lucky bear casino лакибир казино зеркало бот telegram"],
  ["Игры", "games.html", "слоты live казино краш игры игровые автоматы"],
  ["Бонусы", "bonus.html", "промокод кэшбэк фриспины депозит вейджер калькулятор"],
  ["Приложение", "app.html", "мобильное приложение скачать android ios telegram bot"],
  ["Зеркало", "mirror.html", "вход личный кабинет рабочее зеркало регистрация доступ"],
  ["Отзывы", "reviews.html", "отзывы игроков вывод средств поддержка надежность faq"],
  ["Вход", "./reg.html", "регистрация вход играть сейчас"]
];

(() => {
  const id = name => document.getElementById(name);
  const all = (query, root = document) => Array.from(root.querySelectorAll(query));
  
  // === Мобильное меню ===
  const menu = id('menu'), toggle = id('hamburger');
  if(toggle && menu) {
      toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('expanded');
        
        // Анимация иконки (если есть SVG внутри)
        const iconMenu = toggle.querySelector('.i-menu');
        const iconClose = toggle.querySelector('.i-close');
        if(iconMenu && iconClose) {
            if(!isExpanded) {
                iconMenu.style.display = 'none';
                iconClose.style.display = 'block';
            } else {
                iconMenu.style.display = 'block';
                iconClose.style.display = 'none';
            }
        }
      });
  }

  // === Логика Избранного (как в доноре) ===
  const catalog = id('catalog');
  if(catalog) {
    const games = all('.game');
    const keys = games.map(card => card.dataset.key);
    
    const loadFavs = () => {
      try { return new Set(JSON.parse(localStorage.getItem('lb_favorites') || '[]').filter(k => keys.includes(k))); } 
      catch { return new Set(); }
    };
    
    let favorites = loadFavs();
    let group = 'all';

    function refresh() {
      // Обновляем кнопки фильтров
      all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(group === b.dataset.filter)));
      // Обновляем сердечки
      all('[data-fav]').forEach(b => {
        const selected = favorites.has(b.dataset.fav);
        b.setAttribute('aria-pressed', String(selected));
      });

      let count = 0;
      games.forEach(card => {
        // Показываем карточку если: выбрано "все", или категория совпадает, или это избранное
        const show = group === 'all' || card.dataset.category === group || (group === 'liked' && favorites.has(card.dataset.key));
        card.hidden = !show;
        if(show) count++;
      });
      
      const empty = id('empty');
      if(empty) empty.hidden = count > 0;
    }

    // Клики по фильтрам (Все, Слоты, Live и т.д.)
    all('[data-filter]').forEach(b => b.addEventListener('click', () => {
      group = b.dataset.filter;
      refresh();
    }));

    // Клики по сердечкам
    all('[data-fav]').forEach(b => b.addEventListener('click', (e) => {
      e.preventDefault(); // Чтобы не переходило по ссылке игры при клике на сердце
      const key = b.dataset.fav;
      if(favorites.has(key)) favorites.delete(key);
      else favorites.add(key);
      localStorage.setItem('lb_favorites', JSON.stringify([...favorites]));
      refresh();
    }));

    // Кнопка "Все игры" в пустом состоянии
    const allBtn = id('all');
    if(allBtn) allBtn.addEventListener('click', () => {
      group = 'all';
      refresh();
    });

    refresh();
  }

  // === Поиск по сайту ===
  const searchBtn = id('search-btn');
  const searchDialog = id('search');
  const searchInput = id('q');
  const resultsDiv = id('results');

  if(searchBtn && searchDialog) {
    searchBtn.addEventListener('click', () => {
        searchDialog.showModal();
        if(searchInput) {
            searchInput.value = '';
            searchInput.focus();
            renderResults('');
        }
    });

    // Закрытие по клику на фон
    searchDialog.addEventListener('click', (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });
    
    // Закрытие по кнопке закрытия
    const closeBtn = searchDialog.querySelector('[data-close]');
    if(closeBtn) closeBtn.addEventListener('click', () => searchDialog.close());

    function clean(text) {
        return text.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, ' ').trim();
    }

    function renderResults(query) {
        if(!resultsDiv) return;
        resultsDiv.innerHTML = '';
        
        const q = clean(query);
        // Если запрос пустой, показываем топ-5 страниц
        const listToShow = q ? DIRECTORY : DIRECTORY.slice(0, 5);
        
        const matches = listToShow.filter(item => {
            if(!q) return true;
            const title = clean(item[0]);
            const keys = clean(item[2]);
            return title.includes(q) || keys.includes(q);
        });

        if(matches.length === 0) {
            resultsDiv.innerHTML = '<p style="padding:1rem;color:var(--content-secondary)">Совпадений нет. Попробуйте «вход», «бонус» или «слоты».</p>';
            return;
        }

        matches.forEach(item => {
            const a = document.createElement('a');
            a.href = item[1];
            a.textContent = item[0];
            a.style.display = 'block';
            a.style.padding = '0.9rem .25rem';
            a.style.borderBottom = '1px solid var(--border-container)';
            a.style.color = 'var(--content-primary)';
            a.addEventListener('click', () => searchDialog.close());
            resultsDiv.appendChild(a);
        });
    }

    if(searchInput) {
        searchInput.addEventListener('input', (e) => renderResults(e.target.value));
    }
  }

  // === Яндекс Метрика ===
  const analyticsId = 116171946; // Твой ID
  if(location.protocol === 'https:') {
    const ym = window.ym = window.ym || function(){(ym.a=ym.a||[]).push(arguments);};
    ym.l = Date.now();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + analyticsId;
    document.head.appendChild(s);
    ym(analyticsId, 'init', { webvisor: true, trackLinks: true, clickmap: true, accurateTrackBounce: true });
  }

  // === Защита от копирования ===
  document.addEventListener('contextmenu', event => event.preventDefault());
  document.onkeydown = function(e) {
    if (e.keyCode == 123) return false; // F12
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false; // Ctrl+Shift+I
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false; // Ctrl+Shift+J
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false; // Ctrl+U
  }

})();
