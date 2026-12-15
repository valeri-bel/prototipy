(function () {
  var T = window.TIMER, ty = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rub = function (n) { return n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽"; };
  var TAGN = { share: "на компанию", beer: "к пиву", light: "полегче", sea: "морепродукты", hit: "хвалят гости" };

  /* ── Таймер до закрытия: закрытие 00:00 по Яндекс Картам, открытие — для примера ── */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var now = new Date(), h = now.getHours() + now.getMinutes() / 60;
    var open = h >= T.openHourDemo && h < T.closeHour;
    $$(".clock").forEach(function (el) {
      el.classList.toggle("closed", !open);
      var b = $("b", el), s = $("span", el);
      if (open) {
        var end = new Date(now); end.setHours(23, 59, 59, 999);
        var left = Math.floor((end - now) / 1000);
        b.textContent = pad(Math.floor(left / 3600)) + ":" + pad(Math.floor(left % 3600 / 60)) + ":" + pad(left % 60);
        s.textContent = "открыто · до закрытия";
      } else {
        b.textContent = pad(T.openHourDemo) + ":00";
        s.textContent = "сейчас закрыто · откроемся в";
      }
    });
  }
  if ($(".clock")) { tick(); setInterval(tick, 1000); }

  /* ── Подборка блюд: «соберите стол» ── */
  var picked = JSON.parse(sessionStorage.getItem("timerPick") || "[]");
  function savePick() { sessionStorage.setItem("timerPick", JSON.stringify(picked)); drawTray(); }
  function drawTray() {
    var tray = $(".tray"); if (!tray) return;
    var sum = 0; picked.forEach(function (n) { var d = T.menu.find(function (m) { return m.name === n; }); if (d) sum += d.price; });
    tray.classList.toggle("on", picked.length > 0);
    $("b", tray).textContent = rub(sum);
    $("small", tray).textContent = picked.length + " " + plural(picked.length, "блюдо", "блюда", "блюд") + " в подборке";
    $$(".add").forEach(function (b) { b.classList.toggle("on", picked.indexOf(b.dataset.n) >= 0); b.innerHTML = picked.indexOf(b.dataset.n) >= 0 ? '<i class="ti ti-check"></i>' : '<i class="ti ti-plus"></i>'; });
  }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; }

  function dishCard(d) {
    var el = document.createElement("article");
    el.className = "dish rv";
    el.dataset.cat = d.cat; el.dataset.tags = d.tags.join(" ");
    el.dataset.q = (d.name + " " + d.d).toLowerCase();
    el.innerHTML = '<div class="ph"><span>Фото блюда</span></div><div class="in"><div class="tags"></div><h3></h3><p></p><div class="row"><div><div class="price"></div><div class="w"></div></div><button class="add" type="button" aria-label="В подборку"></button></div></div>';
    $("h3", el).textContent = ty(d.name);
    $("p", el).textContent = ty(d.d);
    $(".price", el).textContent = rub(d.price);
    $(".w", el).textContent = d.w;
    d.tags.forEach(function (t) { var s = document.createElement("span"); s.className = "tag"; s.textContent = TAGN[t]; $(".tags", el).appendChild(s); });
    var btn = $(".add", el); btn.dataset.n = d.name;
    btn.addEventListener("click", function () {
      var i = picked.indexOf(d.name); if (i >= 0) picked.splice(i, 1); else picked.push(d.name); savePick();
    });
    return el;
  }

  /* Главная: разделы «от … ₽» и хиты */
  var catsEl = $("#cats");
  if (catsEl) T.cats.forEach(function (c) {
    var items = T.menu.filter(function (m) { return m.cat === c.id; });
    var min = Math.min.apply(null, items.map(function (m) { return m.price; }));
    var a = document.createElement("a"); a.className = "cat"; a.href = "menu.html#" + c.id;
    a.innerHTML = "<b></b><span></span>"; $("b", a).textContent = c.name; $("span", a).textContent = "от " + rub(min);
    catsEl.appendChild(a);
  });
  var hitsEl = $("#hits");
  if (hitsEl) T.menu.filter(function (m) { return m.tags.indexOf("hit") >= 0; }).slice(0, 8).forEach(function (d) { hitsEl.appendChild(dishCard(d)); });

  /* Страница меню: разделы, поиск, фильтры по поводу */
  var full = $("#menu");
  if (full) {
    T.cats.forEach(function (c) {
      var items = T.menu.filter(function (m) { return m.cat === c.id; });
      var block = document.createElement("div"); block.className = "cat-block"; block.id = c.id;
      block.innerHTML = '<h2></h2><div class="dishes"></div>';
      $("h2", block).innerHTML = ""; $("h2", block).appendChild(document.createTextNode(c.name));
      $("h2", block).appendChild(document.createTextNode(" ")); var sm = document.createElement("small"); sm.textContent = items.length + "\u00a0из\u00a0меню"; $("h2", block).appendChild(sm);
      items.forEach(function (d) { $(".dishes", block).appendChild(dishCard(d)); });
      full.appendChild(block);
    });
    var q = $("#q"), tag = "all";
    function filter() {
      var s = q.value.trim().toLowerCase(), any = false;
      $$(".cat-block", full).forEach(function (b) {
        var vis = 0;
        $$(".dish", b).forEach(function (d) {
          var ok = (!s || d.dataset.q.indexOf(s) >= 0) && (tag === "all" || d.dataset.tags.split(" ").indexOf(tag) >= 0);
          d.style.display = ok ? "" : "none"; if (ok) vis++;
        });
        b.style.display = vis ? "" : "none"; if (vis) any = true;
      });
      $(".empty").style.display = any ? "none" : "block";
    }
    q.addEventListener("input", filter);
    $$(".chip").forEach(function (c) {
      c.addEventListener("click", function () { $$(".chip").forEach(function (x) { x.classList.remove("on"); }); c.classList.add("on"); tag = c.dataset.t; filter(); });
    });
  }
  drawTray();

  /* Зоны */
  var zonesEl = $("#zones");
  if (zonesEl) T.zones.forEach(function (z) {
    var el = document.createElement("article"); el.className = "zone rv";
    el.innerHTML = '<div class="ph"><span></span></div><div class="in"><div class="cap"></div><h3></h3><p></p><a class="btn btn-ghost" href="#book">Забронировать</a><div class="src"></div></div>';
    $(".ph span", el).textContent = "Фото: " + z.name.toLowerCase();
    $(".cap", el).textContent = z.cap + " · " + z.count;
    $("h3", el).textContent = z.name; $("p", el).textContent = ty(z.d); $(".src", el).textContent = z.src;
    $(".btn", el).addEventListener("click", function () { var b = $('.seg button[data-z="' + z.id + '"]'); if (b) b.click(); });
    zonesEl.appendChild(el);
  });

  /* Отзывы */
  var revEl = $("#reviews");
  if (revEl) T.reviews.forEach(function (r) {
    var el = document.createElement("figure"); el.className = "rev rv"; el.style.margin = 0;
    el.innerHTML = "<q></q><figcaption class='who'><b></b><span></span></figcaption>";
    $("q", el).textContent = ty(r.t); $("b", el).textContent = r.who; $("span", el).textContent = r.when + " · Яндекс Карты";
    revEl.appendChild(el);
  });

  /* Переключатели в форме */
  $$(".seg").forEach(function (g) {
    $$("button", g).forEach(function (b) {
      b.addEventListener("click", function () { $$("button", g).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); var h = g.dataset.hint && $(g.dataset.hint); if (h) h.textContent = b.dataset.h || ""; });
    });
  });
  var dt = $('input[type="date"]');
  if (dt) { var t = new Date(); dt.min = t.toISOString().slice(0, 10); dt.value = dt.min; }

  $$("form.form").forEach(function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); f.classList.add("ok"); f.scrollIntoView({ block: "center", behavior: "smooth" }); });
  });
  var pk = $("#picked-list");
  if (pk && picked.length) { pk.value = "Хочу заказать: " + picked.join(", "); }

  /* Калькулятор банкета — цена на гостя для примера */
  var rng = $("#guests");
  if (rng) {
    var per = $$(".seg[data-calc] button");
    function calc() {
      var on = $(".seg[data-calc] button.on"), p = +on.dataset.p, n = +rng.value;
      $("#gn").textContent = n; $("#sum").textContent = rub(p * n); $("#hall").textContent = n <= 10 ? "отдельная комната" : "большой зал";
    }
    rng.addEventListener("input", calc); per.forEach(function (b) { b.addEventListener("click", function () { setTimeout(calc); }); }); calc();
  }

  /* Появление при прокрутке */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .08 });
  $$(".rv").forEach(function (el) { io.observe(el); });
})();
