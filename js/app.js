(function () {
  var KEY = 'azhurr_cart_v1';
  var STAR = '<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0C53 31 69 47 100 50C69 53 53 69 50 100C47 69 31 53 0 50C31 47 47 31 50 0Z"/></svg>';
  var ARR = '<svg class="arr" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5"/></svg>';
  var CATS = ['Топы и худи', 'Штаны и джинсы', 'Юбки', 'Платья', 'Аксессуары'];
  var LACES = ['Вставки', 'Манжеты, воротники и рукава', 'Съемные детали'];
  var LACE_NAMES = ['Вставка сбоку', 'Манжеты и воротник', 'Съемный элемент'];
  var SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  var PMIN = 2000, PMAX = 20000, PSTEP = 500;

  /* Чтобы добавить товар, допиши строку в LIST: id (он же имя файла картинки), название, цена,
     метка (hit / new / soon / '' — без метки), категория (номер из CATS), размеры, кружево (номера из LACES).
     Картинка кладётся в img/products/<id>.jpg. Порядок в списке = «сначала новые». */
  var LIST = [
    p('dress-fata',  'Платье “Фата”',          17900, 'hit',  3, ['XS', 'S', 'M', 'L'],        [0, 2]),
    p('jeans-rzhav', 'Джинсы “Ржавчина”',      12900, 'new',  1, ['S', 'M', 'L', 'XL'],        [0]),
    p('skirt-vual',  'Юбка “Вуаль”',            8900, 'new',  2, ['XS', 'S', 'M'],             [0, 1]),
    p('hoodie',      'Худи “Куффен”',          16500, 'new',  0, ['S', 'M', 'L', 'XL'],        [1, 2]),
    p('top',         'Топ “Разрыв”',            9800, 'hit',  0, ['XS', 'S', 'M'],             [0, 1]),
    p('gloves',      'Перчатки “Паутинка”',     3900, 'new',  4, [],                           [0]),
    p('dress-skvoz', 'Платье “Сквозняк”',      15400, 'new',  3, ['XS', 'S', 'M', 'L', 'XL'],  [1]),
    p('pants',       'Брюки “Контраст”',       10300, 'new',  1, ['S', 'M', 'L'],              [0]),
    p('collar',      'Воротник “Ажур”',         4600, '',     4, [],                           [2]),
    p('jeans-asfalt','Джинсы “Асфальт”',       11800, '',     1, ['XS', 'S', 'M', 'L'],        [0, 1]),
    p('skirt-kol',   'Юбка “Колючка”',          9500, '',     2, ['S', 'M', 'L'],              [0]),
    p('hoodie-beton','Худи “Бетон”',           14900, '',     0, ['M', 'L', 'XL', 'XXL'],      [1]),
    p('choker',      'Чокер “Шипы”',            2800, '',     4, [],                           [0]),
    p('dress-nit',   'Платье “Нить”',          13200, '',     3, ['XS', 'S', 'M', 'L'],        [0, 1, 2]),
    p('bag',         'Сумка “Узел”',            6500, '',     4, [],                           [0]),
    p('skirt',       'Юбка “Цинк”',                0, 'soon', 2, ['XS', 'S', 'M', 'L'],        [2])
  ];
  function p(id, name, price, tag, cat, sizes, lace) {
    return { id: id, name: name, price: price, tag: tag, cat: cat, sizes: sizes, lace: lace, img: 'img/products/' + id + '.jpg' };
  }
  var PRODUCTS = {};
  LIST.forEach(function (x) { PRODUCTS[x.id] = x; });
  var TAGS = { hit: 'хит', 'new': 'new', soon: 'скоро' };
  var TEAM = [
    { n: 'Алина', r: 'Директор бренда', img: 'img/team/alina.jpg' },
    { n: 'Мария', r: 'Менеджер по продажам', img: 'img/team/maria.jpg' },
    { n: 'Дарья', r: 'Дизайнер', img: 'img/team/darya.jpg' },
    { n: 'Дарья', r: 'HR-менеджер', img: 'img/team/darya-hr.jpg' }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0р'; }

  function loadCart() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw).filter(function (i) { return PRODUCTS[i.id]; });
    } catch (e) {}
    return [
      { id: 'pants', size: 'M', lace: 'Вставка сбоку', qty: 1 },
      { id: 'hoodie', size: 'one size', lace: 'Съемный элемент', qty: 1 },
      { id: 'top', size: 'M', lace: 'Вставка сбоку', qty: 1 }
    ];
  }
  var cart = loadCart();
  function saveCart() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} updateCount(); }
  function count() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function updateCount() { $$('[data-count]').forEach(function (e) { e.textContent = 'Корзина (' + count() + ')'; }); }

  var PAGE = document.body.getAttribute('data-page');

  function mountHeader() {
    var items = [
      ['Главная', 'index.html', 'home'],
      ['Каталог', 'catalog.html', 'catalog'],
      ['Конструктор', 'index.html#build', 'build'],
      ['О бренде', 'about.html', 'about']
    ];
    var nav = items.map(function (i) { return '<a href="' + i[1] + '" data-nav="' + i[2] + '">' + i[0] + '</a>'; }).join('') +
      '<span class="vr"></span>' +
      '<a href="login.html" data-nav="login">Вход</a>' +
      '<a class="cart" href="cart.html" data-nav="cart" data-count></a>';
    var h = document.createElement('header');
    h.className = 'hdr';
    h.innerHTML = '<div class="in"><a class="logo" href="index.html">Ажурр' + STAR + '</a>' +
      '<div class="right"><a class="cart" href="cart.html" data-nav="cart" data-count></a>' +
      '<button class="burger" type="button" aria-label="Меню"><i></i><i></i><i></i></button></div>' +
      '<nav class="nav">' + nav + '</nav></div>';
    document.body.insertBefore(h, document.body.firstChild);
    $('.burger', h).addEventListener('click', function () { h.classList.toggle('menu-open'); });
    $$('.nav a', h).forEach(function (a) { a.addEventListener('click', function () { h.classList.remove('menu-open'); }); });

    /* какая вкладка сейчас открыта: подсвечивается полоской снизу */
    function currentKey() {
      if (PAGE === 'home') {
        var b = $('#build');
        if (b) {
          var r = b.getBoundingClientRect(), mid = window.innerHeight * 0.4;
          if (r.top < mid && r.bottom > mid) return 'build';
        }
        return 'home';
      }
      return PAGE;
    }
    var last = null;
    function sync() {
      var k = currentKey();
      if (k === last) return;
      last = k;
      $$('[data-nav]', h).forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === k); });
    }
    sync();
    if (PAGE === 'home') {
      var tick = false;
      window.addEventListener('scroll', function () {
        if (tick) return;
        tick = true;
        requestAnimationFrame(function () { tick = false; sync(); });
      }, { passive: true });
      window.addEventListener('load', sync);
      window.addEventListener('hashchange', sync);
    }
  }

  function mountFooter() {
    var f = document.createElement('footer');
    f.className = 'ftr';
    f.innerHTML = '<div class="in">' +
      '<div class="c"><h4>Навигация</h4><a href="about.html">О бренде</a><a href="catalog.html">Каталог</a><a href="index.html">Главная</a><a href="index.html#build">Конструктор</a></div>' +
      '<div class="c"><h4>Сервис</h4><a href="#">Возврат и обмен</a><a href="#">Уход и реставрация</a><a href="#">Доставка и оплата</a></div>' +
      '<div class="c"><h4>Связь</h4><a href="#">Почта**</a><a href="#">Номер телефона***</a><a href="#">Телеграмм</a></div>' +
      '<a class="logo" href="index.html">Ажурр' + STAR + '</a></div>';
    document.body.appendChild(f);
  }

  function cardHTML(p) {
    var price = p.price ? '<span class="pr' + (p.tag === 'hit' ? ' r' : '') + '">' + money(p.price) + '</span>' : '';
    var tag = p.tag ? '<span class="tg t-' + p.tag + '">' + TAGS[p.tag] + '</span>' : '';
    var add = p.price ? '<span class="add">в корзину +</span>' : '';
    return '<a class="card" href="cart.html" data-add="' + p.id + '"><div class="pic">' +
      '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.remove()">' +
      tag + add + '</div>' +
      '<div class="meta"><span class="nm">' + p.name + '</span>' + price + '</div></a>';
  }

  function bindAdd(root) {
    $$('[data-add]', root).forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var p = PRODUCTS[a.getAttribute('data-add')];
        if (!p.price) return;
        var size = p.sizes.length ? (p.sizes.indexOf('M') >= 0 ? 'M' : p.sizes[0]) : 'one size';
        var lace = LACE_NAMES[p.lace[0]] || LACE_NAMES[0];
        var found = cart.filter(function (i) { return i.id === p.id && i.size === size; })[0];
        if (found) found.qty++; else cart.push({ id: p.id, size: size, lace: lace, qty: 1 });
        saveCart();
        var add = $('.add', a);
        if (add) {
          add.textContent = 'добавлено ✓';
          a.classList.add('added');
          clearTimeout(a._t);
          a._t = setTimeout(function () { a.classList.remove('added'); add.textContent = 'в корзину +'; }, 1300);
        }
        var c = $('.hdr .right .cart');
        if (c) { c.style.opacity = '.3'; setTimeout(function () { c.style.opacity = ''; }, 250); }
      });
    });
  }

  function initTicker() {
    $$('.trk').forEach(function (t) {
      var s = '';
      for (var i = 0; i < 14; i++) s += '<span>тонко. громко. рр.</span>' + STAR;
      t.innerHTML = s + s;
    });
  }

  function initArrows() { $$('i.arr').forEach(function (i) { i.outerHTML = ARR; }); }

  function initHome() {
    var g = $('#newGrid');
    if (!g) return;
    /* на десктопе видны первые 4, на телефоне первые 6 (см. css) */
    g.innerHTML = LIST.slice(0, 6).map(cardHTML).join('');
    bindAdd(g);
    var f = $('#subForm');
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('input', f), b = $('button', f);
      if (!inp.value || inp.value.indexOf('@') < 1) { inp.focus(); inp.style.borderColor = '#E2302A'; return; }
      inp.style.borderColor = ''; b.textContent = 'ты в списке ✓'; inp.value = '';
    });
  }

  function initCatalog() {
    var root = $('#cat');
    if (!root) return;
    var grid = $('#grid'), side = $('#side'), ttl = $('#ttl'), found = $('#found'), sort = $('#sort');
    var st = { cats: [], sizes: [], laces: [], min: PMIN, max: PMAX };

    side.innerHTML = '<h5>Категории</h5>' + CATS.map(function (c, i) { return '<label class="ck"><input type="checkbox" data-k="cats" value="' + i + '"><span>' + c + '</span></label>'; }).join('') +
      '<h5>Размеры</h5><div class="szs">' + SIZES.map(function (s) { return '<label class="ck"><input type="checkbox" data-k="sizes" value="' + s + '"><span>' + s + '</span></label>'; }).join('') + '</div>' +
      '<h5>Кружево</h5>' + LACES.map(function (c, i) { return '<label class="ck"><input type="checkbox" data-k="laces" value="' + i + '"><span>' + c + '</span></label>'; }).join('') +
      '<h5>Цена</h5><div class="rng"><div class="tr"></div><div class="fi"></div><input type="range" id="rmin" min="' + PMIN + '" max="' + PMAX + '" step="' + PSTEP + '" value="' + PMIN + '"><input type="range" id="rmax" min="' + PMIN + '" max="' + PMAX + '" step="' + PSTEP + '" value="' + PMAX + '"></div>' +
      '<div class="rv"><span id="vmin">' + PMIN + 'р</span><span id="vmax">' + PMAX + 'р</span></div><span class="rs" id="reset">Сбросить фильтры</span>';

    function paintRange() {
      var a = +$('#rmin').value, b = +$('#rmax').value;
      if (a > b) { var t = a; a = b; b = t; }
      st.min = a; st.max = b;
      var fi = $('.fi', side), span = PMAX - PMIN;
      fi.style.left = ((a - PMIN) / span * 100) + '%';
      fi.style.right = (100 - (b - PMIN) / span * 100) + '%';
      $('#vmin').textContent = a + 'р'; $('#vmax').textContent = b + 'р';
    }

    function render() {
      var list = LIST.filter(function (p) {
        if (st.cats.length && st.cats.indexOf(p.cat) < 0) return false;
        if (st.sizes.length && !st.sizes.some(function (s) { return p.sizes.indexOf(s) >= 0; })) return false;
        if (st.laces.length && !st.laces.some(function (l) { return p.lace.indexOf(l) >= 0; })) return false;
        if (p.price && (p.price < st.min || p.price > st.max)) return false;
        if (!p.price && (st.min > PMIN || st.max < PMAX)) return false;
        return true;
      });
      var v = sort.value;
      /* «скоро» (без цены) всегда в конце */
      if (v === 'asc') list.sort(function (a, b) { return (a.price || 1e9) - (b.price || 1e9); });
      if (v === 'desc') list.sort(function (a, b) { return b.price - a.price; });
      grid.innerHTML = list.length ? list.map(cardHTML).join('') : '<p class="none">Ничего не нашлось. Попробуй убрать часть фильтров.</p>';
      bindAdd(grid);
      found.textContent = 'Найдено: ' + list.length;
      var names = st.cats.map(function (i) { return CATS[i]; }).map(function (n) { return n.replace(/ и /g, ','); });
      ttl.textContent = names.length ? names.map(function (n, i) { return i ? n.toLowerCase() : n; }).join(', ') : 'ВСЕ ВЕЩИ';
      $('.hd .lbl', root).style.color = names.length ? '#E2302A' : '';
    }

    side.addEventListener('change', function (e) {
      var t = e.target;
      if (t.type === 'checkbox') {
        var k = t.getAttribute('data-k'), val = k === 'sizes' ? t.value : +t.value, arr = st[k], ix = arr.indexOf(val);
        if (t.checked && ix < 0) arr.push(val);
        if (!t.checked && ix >= 0) arr.splice(ix, 1);
      } else paintRange();
      render();
    });
    side.addEventListener('input', function (e) { if (e.target.type === 'range') { paintRange(); render(); } });
    $('#reset').addEventListener('click', function () {
      st.cats = []; st.sizes = []; st.laces = [];
      $$('input[type=checkbox]', side).forEach(function (c) { c.checked = false; });
      $('#rmin').value = PMIN; $('#rmax').value = PMAX; paintRange(); render();
    });
    $('#fl').addEventListener('click', function () { root.classList.toggle('fo'); });
    sort.addEventListener('change', render);
    paintRange(); render();
  }

  function initCart() {
    var list = $('#cartList');
    if (!list) return;
    var promo = 0;
    function render() {
      if (!cart.length) {
        list.innerHTML = '<div class="empty">В корзине пока пусто</div>';
      } else {
        list.innerHTML = cart.map(function (it, i) {
          var p = PRODUCTS[it.id];
          return '<div class="itm"><div class="pic"><img src="' + p.img + '" alt="' + p.name + '" onerror="this.remove()"></div>' +
            '<div><h3>' + p.name + '</h3><div class="mt">Размер: ' + it.size + '<br>Кружево: ' + it.lace + '</div></div>' +
            '<div><div class="ip">' + money(p.price) + '</div><div class="qty"><button type="button" data-d="-1" data-i="' + i + '" aria-label="Меньше">-</button><span>' + it.qty + '</span><button type="button" data-d="1" data-i="' + i + '" aria-label="Больше">+</button></div></div></div>';
        }).join('');
      }
      var n = count(), sum = cart.reduce(function (s, i) { return s + PRODUCTS[i.id].price * i.qty; }, 0);
      var ship = n ? 350 : 0, disc = Math.round(sum * promo);
      $('#sN').textContent = 'Товаров (' + n + ')';
      $('#sSum').textContent = money(sum);
      $('#sShip').textContent = money(ship);
      $('#sDisc').textContent = money(disc);
      $('#sTot').textContent = money(sum + ship - disc);
      updateCount();
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      var i = +b.getAttribute('data-i');
      cart[i].qty += +b.getAttribute('data-d');
      if (cart[i].qty < 1) cart.splice(i, 1);
      saveCart(); render();
    });
    $('#promoForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#promoIn').value.trim().toUpperCase();
      promo = v === 'AZHURR' ? 0.1 : 0;
      render();
    });
    $('#order').addEventListener('click', function () {
      if (!cart.length) return;
      cart = []; saveCart(); render();
      this.textContent = 'ЗАКАЗ ПРИНЯТ';
    });
    render();
  }

  function initAuth() {
    var a = $('#auth');
    if (!a) return;
    function set(reg) {
      a.classList.toggle('rg', reg);
      $$('.tabs button', a).forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-t') === 'reg') === reg); });
      var l = $('.lbl', a), h = $('h1', a);
      l.textContent = reg ? 'регистрация' : 'вход';
      h.textContent = reg ? 'ПРИВЕТСТВУЕМ ТЕБЯ' : 'С ВОЗВРАЩЕНИЕМ';
      document.title = reg ? 'Ажурр — регистрация' : 'Ажурр — вход';
    }
    $$('.tabs button', a).forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-t') === 'reg'); }); });
    $$('[data-go]', a).forEach(function (l) { l.addEventListener('click', function (e) { e.preventDefault(); set(l.getAttribute('data-go') === 'reg'); }); });
    $$('form', a).forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var pw = $$('input[type=password]', f);
        if (pw.length === 2 && pw[0].value !== pw[1].value) { pw[1].setCustomValidity('Пароли не совпадают'); pw[1].reportValidity(); pw[1].setCustomValidity(''); return; }
        location.href = 'index.html';
      });
    });
    set(location.hash === '#register');
  }

  function initTeam() {
    var g = $('#teamGrid');
    if (!g) return;
    g.innerHTML = TEAM.map(function (t) {
      return '<div class="card"><div class="pic"><img src="' + t.img + '" alt="' + t.n + ' — ' + t.r + '" loading="lazy" onerror="this.remove()"><span class="tg">' + t.n + '</span></div>' +
        '<div class="meta"><span class="nm">' + t.r + '</span></div></div>';
    }).join('');
  }

  mountHeader();
  mountFooter();
  updateCount();
  initTicker();
  initHome();
  initCatalog();
  initCart();
  initAuth();
  initTeam();
  initArrows();
})();
