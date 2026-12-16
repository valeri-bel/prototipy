(function () {
  var T = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rub = function (n) { return n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽"; };
  var byId = function (id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; };
  var KEY = "shater23-smeta";

  /* рисунки в манере логотипа — линия от руки */
  var SHAPES = {
    pagoda: '<path d="M6 30 Q30 27 50 5 Q70 27 94 30"/><path d="M10 33 Q30 31 50 10 Q70 31 90 33"/><path d="M18 30 Q17 54 13 75"/><path d="M82 30 Q83 54 87 75"/>',
    hex: '<path d="M3 34 L22 23 Q38 19 50 4 Q62 19 78 23 L97 34"/><path d="M9 34 V75 M91 34 V75 M50 6 V24"/><ellipse cx="30" cy="52" rx="5" ry="8"/><ellipse cx="50" cy="52" rx="5" ry="8"/><ellipse cx="70" cy="52" rx="5" ry="8"/>',
    arch: '<path d="M6 75 V38 Q50 -4 94 38 V75"/><path d="M6 38 H94"/><path d="M30 75 V52 Q50 40 70 52 V75"/>',
    flag: '<path d="M30 77 V5"/><path d="M30 8 Q48 4 64 10 V60 Q48 55 30 58"/><path d="M22 77 H38"/>',
    flagprint: '<rect x="16" y="10" width="68" height="46" rx="3"/><path d="M38 26 L50 40 L62 26"/><path d="M50 56 V76 M40 76 H60"/>',
    winder: '<path d="M36 77 V4"/><path d="M36 6 Q74 14 68 70 Q52 62 36 66"/><path d="M28 77 H44"/>',
    table: '<path d="M8 32 H92"/><path d="M14 26 H86"/><path d="M20 32 V74 M80 32 V74"/>',
    chair: '<path d="M30 8 Q38 6 38 12 V44"/><path d="M30 8 V74"/><path d="M30 44 H70 V74"/><path d="M38 44 V74"/>',
    beanbag: '<path d="M14 72 Q8 34 38 26 Q58 10 80 30 Q98 50 88 72 Z"/><path d="M30 50 Q50 42 72 52"/>',
    heater: '<path d="M50 76 V24 M34 76 H66"/><path d="M34 24 Q50 2 66 24 Z"/><path d="M24 40 Q28 46 24 52 M76 40 Q72 46 76 52"/>',
    aircon: '<rect x="10" y="14" width="80" height="30" rx="6"/><path d="M18 34 H82"/><path d="M30 54 Q34 61 30 68 M50 54 Q54 61 50 68 M70 54 Q74 61 70 68"/>',
    light: '<path d="M6 16 Q50 38 94 16"/><circle cx="22" cy="24" r="5"/><circle cx="50" cy="28" r="5"/><circle cx="78" cy="24" r="5"/><path d="M22 34 V42 M50 38 V48 M78 34 V42"/>',
    generator: '<rect x="12" y="22" width="76" height="44" rx="4"/><path d="M24 66 V74 M76 66 V74"/><path d="M56 32 L46 46 H56 L46 58"/>'
  };
  function shape(name) { return '<svg class="shape" viewBox="0 0 100 80" aria-hidden="true">' + (SHAPES[name] || "") + "</svg>"; }
  window.shape = shape;

  /* смета в браузере */
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { items: {}, opt: {} }; } catch (e) { return { items: {}, opt: {} }; } }
  function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); badge(); }
  function add(id, qty, opt) { var s = load(); s.items[id] = (s.items[id] || 0) + (qty || 1); if (opt != null) s.opt[id] = opt; save(s); }
  function badge() { var n = 0, s = load(); for (var k in s.items) n += s.items[k]; $$(".smeta-link b").forEach(function (b) { b.textContent = n || ""; }); }

  /* шапка и подвал */
  var page = document.body.dataset.page;
  function chrome() {
    var h = $("#top");
    if (h) h.outerHTML =
      '<header class="top"><div class="wrap">' +
      '<a class="logo" href="index.html"><img src="img/logo.png" alt="">Шатер23</a>' +
      '<nav class="nav">' +
      '<a href="catalog.html"' + (page === "catalog" ? ' class="on"' : "") + ">Каталог</a>" +
      '<a href="index.html#calc">Шатёр под ключ</a>' +
      '<a href="index.html#terms">Доставка и оплата</a>' +
      '<a href="index.html#faq">Вопросы</a>' +
      '<a href="index.html#order">Контакты</a></nav>' +
      '<a class="phone" href="tel:+79886233225">+7&nbsp;988&nbsp;623&#8209;32&#8209;25</a>' +
      '<a class="btn small smeta-link" href="smeta.html"><i class="ti ti-clipboard-list"></i>Смета<b></b></a>' +
      "</div></header>";
    var f = $("#foot");
    if (f) f.outerHTML =
      '<footer><div class="wrap">' +
      '<div><a class="logo" href="index.html"><img src="img/logo.png" alt="">Шатер23</a>' +
      "<p style=\"margin-top:14px;max-width:380px\">" + T("Аренда, доставка и монтаж шатров и оборудования для мероприятий. Краснодарский край, Ростовская область, Крым.") + "</p></div>" +
      '<div><a href="catalog.html#tents">Шатры</a><a href="catalog.html#promo">Привлечь внимание</a><a href="catalog.html#furniture">Мебель</a><a href="catalog.html#comfort">Удобства</a></div>' +
      '<div><a href="tel:+79886233225">+7&nbsp;988&nbsp;623&#8209;32&#8209;25</a><a href="mailto:zakaz@shater23.ru">zakaz@shater23.ru</a><span class="need">Адрес склада — нужно от вас</span></div>' +
      '<div class="proto">' + T("Прототип сайта для «Шатер23» — подготовила Валерия Белецкая, декабрь 2026. Цены и тексты — с сайтов shater23.ru и beta.shater23.ru; наличие показано для примера, фото — заглушки.") + "</div>" +
      "</div></footer>";
    badge();
  }

  /* карточка позиции */
  function card(it) {
    var price = it.price
      ? '<div class="price">' + (it.from ? "от " : "") + rub(it.price) + " <span>/ " + it.unit + "</span></div>"
      : '<span class="need">Цена — нужно от вас</span>';
    return '<article class="card reveal" data-id="' + it.id + '">' +
      '<a class="pic" href="item.html?id=' + it.id + '">' + shape(it.shape) +
      '<span class="st ' + it.status + '">' + (it.status === "in" ? "Свободен на даты" : "Осталось мало") + "</span>" +
      "<small>фото: " + T(it.name.toLowerCase()) + " на площадке</small></a>" +
      '<div class="body"><h3><a href="item.html?id=' + it.id + '">' + T(it.name) + "</a></h3>" +
      "<p>" + T(it.line) + "</p>" +
      '<div class="foot">' + price + '<button class="add" data-add="' + it.id + '">+ В смету</button></div>' +
      "</div></article>";
  }
  window.card = card;

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    add(b.dataset.add, 1);
    b.classList.add("done"); b.textContent = "✓ В смете";
  });

  /* главная */
  function home() {
    var s = $("#sections");
    if (s) s.innerHTML = SECTIONS.map(function (x) {
      return '<a class="sect reveal" href="catalog.html#' + x.id + '"><i class="ti ti-' + x.icon + '"></i><h3>' + T(x.name) + "</h3><p>" + T(x.line) + '</p><span class="fact">' + T(x.fact) + "</span></a>";
    }).join("");
    var pop = $("#popular");
    if (pop) pop.innerHTML = ["pavilion34", "pagoda5", "flagpole", "flagprint"].map(function (id) { return card(byId(id)); }).join("");
    var r = $("#reviews");
    if (r) r.innerHTML = REVIEWS.map(function (x) {
      return '<div class="review reveal"><p>«' + T(x.text) + '»</p><div class="who">' + x.name + " <span>· " + T(x.role) + ", " + x.date + '</span></div><div class="src">' + T("Отзыв с сайта shater23.ru") + "</div></div>";
    }).join("");

    /* погода */
    var caps = {
      sun: "Жара — крыша даёт тень, а кондиционер привезём вместе с шатром",
      rain: "Дождь — ставим стенки, гости и столы остаются сухими",
      wind: "Ветер — стенки и усиленный крепёж, шатёр стоит"
    };
    $$(".weather .tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".weather .tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
        var m = b.dataset.w;
        $$(".weather [data-mode]").forEach(function (g) { g.style.display = g.dataset.mode.indexOf(m) >= 0 ? "" : "none"; });
        $(".weather .cap").textContent = T(caps[m]);
      });
    });
    var first = $(".weather .tabs button.on"); if (first) first.click();

    /* шатёр под ключ */
    var c = $("#calc"); if (!c) return;
    var st = { fmt: "buffet", guests: 40, place: "city", km: 50 };
    function seg(name) {
      $$('[data-seg="' + name + '"] button').forEach(function (b) {
        b.addEventListener("click", function () {
          $$('[data-seg="' + name + '"] button').forEach(function (x) { x.classList.toggle("on", x === b); });
          st[name] = b.dataset.v; calc();
        });
      });
    }
    seg("fmt"); seg("place");
    $("#guests").addEventListener("input", function (e) { st.guests = +e.target.value; calc(); });
    $("#km").addEventListener("input", function (e) { st.km = +e.target.value || 0; calc(); });
    function calc() {
      var per = st.fmt === "buffet" ? 30 : 18;
      var n = Math.ceil(st.guests / per);
      var it = byId("pavilion34");
      var rent = it.price * n, setup = it.setup * n;
      var deliv = st.place === "city" ? TERMS.deliveryCity : TERMS.deliveryCity + TERMS.perKm * st.km;
      $("#guestsVal").textContent = st.guests + " гостей";
      $("#kmBox").style.display = st.place === "city" ? "none" : "";
      $("#tentsPic").innerHTML = new Array(n + 1).join(shape("hex"));
      $("#tentsN").textContent = T(n + " " + plural(n, "павильон", "павильона", "павильонов") + " 34 м², состыкованных вместе");
      $("#rows").innerHTML =
        "<div><span>" + T("Аренда, первые сутки · " + n + " × 9 000 ₽") + "</span><b>" + rub(rent) + "</b></div>" +
        "<div><span>" + T("Монтаж и демонтаж · " + n + " × 3 000 ₽") + "</span><b>" + rub(setup) + "</b></div>" +
        "<div><span>" + T(st.place === "city" ? "Доставка по Краснодару туда и обратно" : "Доставка: 1 000 ₽ + 25 ₽/км × " + st.km + " км") + "</span><b>" + rub(deliv) + "</b></div>";
      $("#total").textContent = rub(rent + setup + deliv);
      $("#prepay").textContent = T("Предоплата 50 % — " + rub(Math.round((rent + setup + deliv) / 2)) + ". Со 2-х суток — скидка.");
      c.dataset.n = n;
    }
    calc();
    $("#toSmeta").addEventListener("click", function () { add("pavilion34", +c.dataset.n); location.href = "smeta.html"; });
  }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; }

  /* каталог */
  function catalog() {
    var box = $("#catalog"); if (!box) return;
    var q = "", purpose = new URLSearchParams(location.search).get("p") || "";
    $("#chips").innerHTML = '<button class="chip' + (purpose ? "" : " on") + '" data-p="">Все задачи</button>' + PURPOSES.map(function (p) { return '<button class="chip' + (p.id === purpose ? " on" : "") + '" data-p="' + p.id + '">' + T(p.name) + "</button>"; }).join("");
    $$("#chips .chip").forEach(function (b) {
      b.addEventListener("click", function () { $$("#chips .chip").forEach(function (x) { x.classList.toggle("on", x === b); }); purpose = b.dataset.p; draw(); });
    });
    $("#q").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); draw(); });
    function draw() {
      var html = "", total = 0;
      SECTIONS.forEach(function (s) {
        var list = ITEMS.filter(function (i) {
          return i.section === s.id && (!purpose || i.purposes.indexOf(purpose) >= 0) && (!q || (i.name + " " + i.line).toLowerCase().indexOf(q) >= 0);
        });
        total += list.length;
        if (list.length) html += '<div class="cat-block" id="' + s.id + '"><h2>' + T(s.name) + " <small>" + T(s.line) + '</small></h2><div class="grid">' + list.map(card).join("") + "</div></div>";
      });
      box.innerHTML = html || '<div class="empty">' + T("Ничего не нашлось. Позвоните — подберём: +7&nbsp;988&nbsp;623&#8209;32&#8209;25") + "</div>";
      reveal();
    }
    draw();
    if (location.hash) { var t = $(location.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
  }

  /* карточка позиции */
  function item() {
    var box = $("#item"); if (!box) return;
    var it = byId(new URLSearchParams(location.search).get("id")) || ITEMS[0];
    var sec = SECTIONS.filter(function (s) { return s.id === it.section; })[0];
    document.title = it.name + " — аренда в Краснодаре · Шатер23";
    $("#crumbs").innerHTML = '<a href="index.html">Главная</a> / <a href="catalog.html">Каталог</a> / <a href="catalog.html#' + sec.id + '">' + T(sec.name) + "</a>";
    var opt = it.options ? '<label class="lbl" for="opt">' + it.options.name + '</label><select id="opt">' + it.options.list.map(function (o, i) { return '<option value="' + i + '">' + T(o) + "</option>"; }).join("") + "</select>" : "";
    var price = it.price
      ? '<div class="price" style="font-size:34px" id="itemPrice">' + (it.from ? "от " : "") + rub(it.price) + " <span>/ " + it.unit + "</span></div>"
      : '<div class="need block">' + T("Цена — нужно от вас. Пока менеджер считает её по заявке.") + "</div>";
    var turnkey = it.setup
      ? '<div class="turnkey"><div><span>Аренда, первые сутки</span><b>' + rub(it.price) + "</b></div><div><span>Монтаж и демонтаж</span><b>" + rub(it.setup) + "</b></div><div><span>" + T("Доставка по Краснодару в обе стороны") + "</span><b>" + rub(TERMS.deliveryCity) + '</b></div><div class="sum"><span>Под ключ</span><span>' + rub(it.price + it.setup + TERMS.deliveryCity) + "</span></div></div>"
      : "";
    box.innerHTML =
      '<div class="gallery"><div class="ph">' + shape(it.shape) + "<small>" + T("фото: " + it.name.toLowerCase() + " на реальном мероприятии") + '</small></div><div class="thumbs">' +
      ['<div class="ph">' + shape(it.shape) + "<small>крупно</small></div>", '<div class="ph">' + shape(it.shape) + "<small>на площадке</small></div>", '<div class="ph">' + shape(it.shape) + "<small>в деталях</small></div>"].join("") + "</div></div>" +
      "<div><h1 class=\"h1p\">" + T(it.name) + '</h1><p class="muted">' + T(it.line) + "</p>" + price + turnkey +
      '<table class="specs">' + it.specs.map(function (s) { return "<tr><td>" + T(s[0]) + "</td><td>" + T(s[1]) + "</td></tr>"; }).join("") + "</table>" +
      opt +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:20px 0"><button class="btn green" id="addItem"><i class="ti ti-plus"></i>Добавить в смету</button><a class="btn ghost" href="tel:+79886233225">Позвонить</a></div>' +
      '<h3>Что важно знать</h3><ul class="plus">' + it.pros.map(function (p) { return "<li>" + T(p) + "</li>"; }).join("") + "</ul>" +
      '<p class="muted" style="font-size:15px"><b>' + T("Что потребуется: ") + "</b>" + T(it.needs) + "</p>" +
      '<p class="src">Источник: ' + T(it.src) + "</p></div>";
    var sel = $("#opt");
    if (sel && it.options.prices) sel.addEventListener("change", function () { $("#itemPrice").innerHTML = rub(it.options.prices[sel.value]) + " <span>/ " + it.unit + "</span>"; });
    $("#addItem").addEventListener("click", function () { add(it.id, 1, sel ? +sel.value : null); this.innerHTML = '<i class="ti ti-check"></i>В смете'; });
    var more = ITEMS.filter(function (i) { return i.section === it.section && i.id !== it.id; }).slice(0, 4);
    $("#more").innerHTML = more.map(card).join("");
  }

  /* смета */
  function smeta() {
    var box = $("#lines"); if (!box) return;
    var days = 1, place = "city", km = 50;
    $$('[data-seg="place"] button').forEach(function (b) {
      b.addEventListener("click", function () { $$('[data-seg="place"] button').forEach(function (x) { x.classList.toggle("on", x === b); }); place = b.dataset.v; draw(); });
    });
    $("#days").addEventListener("input", function (e) { days = Math.max(1, +e.target.value || 1); draw(); });
    $("#km").addEventListener("input", function (e) { km = +e.target.value || 0; draw(); });
    function draw() {
      var s = load(), ids = Object.keys(s.items), sum = 0, setup = 0, unknown = 0, tents = 0;
      $("#kmBox").style.display = place === "city" ? "none" : "";
      if (!ids.length) {
        box.innerHTML = '<div class="empty">' + T("Смета пока пустая. Добавьте шатёр и оборудование из каталога — или просто опишите мероприятие в форме, менеджер соберёт смету сам.") + '<br><br><a class="btn" href="catalog.html">Открыть каталог</a></div>';
      } else {
        box.innerHTML = ids.map(function (id) {
          var it = byId(id), q = s.items[id], p = it.price;
          if (it.options && it.options.prices && s.opt[id] != null) p = it.options.prices[s.opt[id]];
          var lp;
          if (p) {
            var mult = it.unit === "сутки" && it.section !== "tents" ? days : 1;
            sum += p * q * mult; lp = rub(p * q * mult);
          } else { unknown++; lp = '<span class="need">посчитает менеджер</span>'; }
          if (it.setup) setup += it.setup * q;
          if (it.section === "tents") tents += q;
          var sub = it.options && s.opt[id] != null ? it.options.list[s.opt[id]] : it.line;
          return '<div class="ln"><div class="mini">' + shape(it.shape) + '</div><div><b>' + T(it.name) + '</b><div class="muted" style="font-size:14px">' + T(sub) + "</div></div>" +
            '<div class="qty"><button data-q="-1" data-id="' + id + '">−</button><span>' + q + '</span><button data-q="1" data-id="' + id + '">+</button></div>' +
            '<div class="lp"><b>' + lp + "</b></div>" +
            '<button class="rm" data-rm="' + id + '" aria-label="Убрать">×</button></div>';
        }).join("");
      }
      var deliv = ids.length ? (place === "city" ? TERMS.deliveryCity : TERMS.deliveryCity + TERMS.perKm * km) : 0;
      var total = sum + setup + deliv;
      $("#sum").innerHTML =
        '<div class="rowsum"><span>' + T("Аренда и товары (шатры — первые сутки)") + "</span><b>" + rub(sum) + "</b></div>" +
        '<div class="rowsum"><span>Монтаж и демонтаж</span><b>' + rub(setup) + "</b></div>" +
        '<div class="rowsum"><span>Доставка</span><b>' + rub(deliv) + "</b></div>" +
        '<div class="grand"><span>Итого</span><span>' + rub(total) + "</span></div>" +
        '<div class="muted" style="font-size:14px">' + T("Предоплата 50 % — " + rub(Math.round(total / 2)) + "." + (days > 1 && tents ? " На шатры со 2-х суток — скидка, менеджер назовёт точную сумму." : "") + (unknown ? " Ещё " + unknown + " " + plural(unknown, "позицию", "позиции", "позиций") + " посчитает менеджер." : "")) + "</div>";
      $$("[data-q]").forEach(function (b) { b.onclick = function () { var s2 = load(); s2.items[b.dataset.id] = Math.max(1, s2.items[b.dataset.id] + +b.dataset.q); save(s2); draw(); }; });
      $$("[data-rm]").forEach(function (b) { b.onclick = function () { var s2 = load(); delete s2.items[b.dataset.rm]; save(s2); draw(); }; });
    }
    draw();
  }

  /* формы — демо */
  $$("form.form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      $$(".fld", f).forEach(function (x) { x.style.display = "none"; });
      $(".ok", f).style.display = "block";
    });
  });

  function reveal() {
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("vis"); io.unobserve(en.target); } });
    }, { threshold: .1 }) : null;
    $$(".reveal:not(.vis)").forEach(function (el) { io ? io.observe(el) : el.classList.add("vis"); });
  }

  chrome(); home(); catalog(); item(); smeta(); reveal();
})();
