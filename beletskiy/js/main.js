(function () {
  var t = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var num = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  var rub = function (n) { return num(n) + " ₽"; };
  var img = function (n) { return "img/work/" + n + ".jpg"; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ALBUMS = window.ALBUMS, PROCESS = window.PROCESS, TIERS = window.TIERS;
  var en = function () { return window.REGION === "eu"; };
  var nameOf = function (a) { return en() ? a.en : t(a.name); };
  var noteOf = function (a) { return en() ? (a.enNote || "") : (a.note ? t(a.note) : ""); };

  /* Цена за дюйм по объёму */
  function perInch(inches, black) {
    var p = TIERS[0].price;
    TIERS.forEach(function (x) { if (inches >= x.from) p = x.price; });
    return black ? Math.round(p * (1 - window.BLACK_DISCOUNT)) : p;
  }

  /* Карточка альбома */
  function card(a) {
    var n = ("0" + (ALBUMS.indexOf(a) + 1)).slice(-2);
    var note = noteOf(a);
    return '<a class="work" href="album.html?id=' + a.id + '">' +
      '<span class="work__img"><img loading="lazy" src="' + img(a.cover) + '" alt="' + esc(nameOf(a)) + '"></span>' +
      '<span class="work__no">№&nbsp;' + n + '</span>' +
      '<span class="work__name">' + esc(nameOf(a)) + (note ? ' <small>' + esc(note) + '</small>' : '') + '</span>' +
      '<span class="work__meta">' + a.count + (en() ? '&nbsp;photos' : '&nbsp;фото') + '</span></a>';
  }

  function renderFeatured() {
    var feat = $("#featured");
    if (feat) feat.innerHTML = ALBUMS.slice(0, 6).map(card).join("");
  }

  /* Ступени цены */
  function renderTiers() {
    var pt = $("#tiers");
    if (!pt) return;
    var rows = [
      ["до 20 дюймов", TIERS[0].price],
      ["от 20 дюймов", TIERS[1].price],
      ["от 100 дюймов", TIERS[2].price]
    ];
    pt.innerHTML = rows.map(function (r) {
      return '<tr><td>' + esc(t(r[0])) + '</td><td>' + rub(r[1]) + '</td><td>' + rub(Math.round(r[1] * (1 - window.BLACK_DISCOUNT))) + '</td></tr>';
    }).join("");
  }

  /* Расчёт */
  var qty = $("#calcQty"), mat = $("#calcMat");
  function draw() {
    if (!qty) return;
    var q = Math.max(1, Math.min(100000, parseInt(qty.value, 10) || 1));
    var black = mat.value === "black";
    var p = perInch(q, black);
    $("#calcSum").textContent = rub(p * q);
    $("#calcUnit").textContent = num(q) + " × " + rub(p) + " за дюйм" + (black ? ", чёрная труба" : ", нержавейка 2 мм");
  }
  if (qty) {
    mat.addEventListener("change", draw);
    qty.addEventListener("input", draw);
    $$("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) + Number(b.dataset.step));
        draw();
      });
    });
  }

  /* Каталог работ: поиск и фильтр */
  var grid = $("#allWorks"), cur = "all";
  function renderGrid() {
    if (!grid) return;
    var chips = $("#chips"), search = $("#search"), found = $("#found");
    chips.innerHTML = PROCESS.map(function (p) {
      return '<button type="button" class="chip' + (p.id === cur ? " is-on" : "") + '" data-p="' + p.id + '">' + esc(en() ? p.en : p.name) + '</button>';
    }).join("");
    var q = search.value.trim().toLowerCase();
    var list = ALBUMS.filter(function (a) {
      var hay = (a.name + " " + a.en + " " + (a.note || "") + " " + (a.enNote || "") + " " + a.tags.join(" ")).toLowerCase();
      return (cur === "all" || a.process.indexOf(cur) > -1) && (!q || hay.indexOf(q) > -1);
    });
    grid.innerHTML = list.map(card).join("");
    found.textContent = list.length ? (en() ? "Albums: " : "Альбомов: ") + list.length : "";
    $("#empty").hidden = list.length > 0;
  }
  if (grid) {
    $("#chips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      cur = b.dataset.p;
      renderGrid();
    });
    $("#search").addEventListener("input", renderGrid);
  }

  /* Страница альбома */
  var ab = $("#album"), a = null;
  if (ab) {
    var id = new URLSearchParams(location.search).get("id");
    a = ALBUMS.filter(function (x) { return x.id === id; })[0] || ALBUMS[0];
    $("#aTags").innerHTML = a.tags.map(function (x) { return "<li>" + esc(t(x)) + "</li>"; }).join("");
    $("#aPhotos").innerHTML = a.photos.map(function (n, i) {
      return '<button type="button" class="ph" data-i="' + i + '"><img loading="lazy" src="' + img(n) + '" alt="' + esc(a.name) + ', ' + (i + 1) + '"></button>';
    }).join("");

    var box = $("#lightbox"), big = $("#lbImg"), pos = 0;
    var show = function (i) {
      pos = (i + a.photos.length) % a.photos.length;
      big.src = img(a.photos[pos]);
      big.alt = a.name + ", " + (pos + 1);
      $("#lbCount").textContent = (pos + 1) + " / " + a.photos.length;
    };
    var close = function () { box.hidden = true; document.body.style.overflow = ""; };
    $("#aPhotos").addEventListener("click", function (e) {
      var b = e.target.closest(".ph");
      if (!b) return;
      show(Number(b.dataset.i));
      box.hidden = false;
      document.body.style.overflow = "hidden";
    });
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", function () { show(pos - 1); });
    $("#lbNext").addEventListener("click", function () { show(pos + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(pos - 1);
      if (e.key === "ArrowRight") show(pos + 1);
    });
  }
  function renderAlbum() {
    if (!a) return;
    document.title = nameOf(a) + (en() ? " | Rassvet welding" : " | Рассвет, сварка");
    $("#aName").textContent = nameOf(a);
    $("#aNote").textContent = noteOf(a);
    $("#aCount").textContent = en() ? a.count + " photos in the profile, " + a.photos.length + " shown here" : "В профиле " + a.count + " фото, здесь " + a.photos.length;
    $("#aMore").innerHTML = ALBUMS.filter(function (x) { return x !== a; }).slice(0, 3).map(card).join("");
  }

  /* Заявка: форма показывает ответ, но ничего не отправляет */
  var form = $("#requestForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      form.hidden = true;
      $("#formDone").hidden = false;
      $("#formDone").focus();
    });
    var file = $("#file");
    if (file) file.addEventListener("change", function () {
      if (file.files.length) $("#fileName").textContent = (en() ? "Files: " : "Файлов: ") + file.files.length;
    });
  }

  /* Труба-навигация: сварные кольца у разделов, прогресс прокрутки как нагрев */
  var pipe = $("#pipe");
  if (pipe) {
    var secs = $$("[data-pipe]");
    var heat = $("#pipeHeat");
    var update = function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      heat.style.transform = "scaleY(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
      var active = null;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * 0.45) active = s.id; });
      $$(".pipe__joint", pipe).forEach(function (j) { j.classList.toggle("is-on", j.getAttribute("href") === "#" + active); });
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* Появление при прокрутке */
  var items = $$(".rv");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-rv");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (i) { io.observe(i); });
  }

  function renderAll() { renderFeatured(); renderTiers(); draw(); renderGrid(); renderAlbum(); }
  document.addEventListener("regionchange", renderAll);
  if (!window.EN) renderAll();
})();
