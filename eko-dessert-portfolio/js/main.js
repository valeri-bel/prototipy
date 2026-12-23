(function () {
  var E = window.EKO, ty = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var freeName = {};
  E.free.forEach(function (f) { freeName[f.id] = f.t; });

  /* Подбор по ограничениям */
  var need = [], cat = "all";
  function chipsHtml(sel) {
    return E.free.map(function (f) {
      var on = sel.indexOf(f.id) > -1;
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-id="' + f.id + '"><i class="ti ' + (on ? "ti-circle-check-filled" : "ti-circle") + '"></i>' + esc(ty(f.t)) + '</button>';
    }).join("");
  }
  function drawChips() {
    $("#chips").innerHTML = chipsHtml(need);
    $$("#chips .chip").forEach(function (b) {
      b.onclick = function () {
        var i = need.indexOf(b.dataset.id);
        i > -1 ? need.splice(i, 1) : need.push(b.dataset.id);
        drawChips(); drawGrid();
      };
    });
  }
  function drawGrid() {
    var grid = $("#grid");
    var list = E.cakes.filter(function (c) {
      return (cat === "all" || c.cat === cat) && need.every(function (n) { return c.free.indexOf(n) > -1; });
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty">Среди примеров такого сочетания нет&nbsp;— но&nbsp;состав можно пересобрать под&nbsp;ваше питание. <a href="#order">Напишите, что нельзя</a>.</div>';
      return;
    }
    grid.innerHTML = list.map(function (c) {
      var pic = c.img
        ? '<img class="pic" src="img/cakes/' + c.id + '.webp" width="1024" height="768" loading="lazy" alt="' + esc(ty(c.name)) + ' в разрезе">'
        : '<div class="ph ' + c.tone + '"><i class="ti ti-cake"></i></div>';
      return '<article class="card">' + pic +
        '<div class="card-body"><span class="cat">' + esc(E.cats[c.cat]) + '</span><h3>' + esc(ty(c.name)) + '</h3><p>' + esc(ty(c.text)) + '</p>' +
        '<div class="free">' + c.free.map(function (f) { return '<span>' + esc(ty(freeName[f])) + '</span>'; }).join("") + '</div>' +
        '<div class="row"><span class="price">' + esc(c.price) + '</span><button class="pick" data-id="' + c.id + '">Хочу такой <i class="ti ti-arrow-right"></i></button></div></div></article>';
    }).join("");
    $$("#grid .pick").forEach(function (b) {
      b.onclick = function () {
        $("#f-taste").value = b.dataset.id;
        fneed = need.slice();
        drawFormChips(); preview();
        $("#order").scrollIntoView({ behavior: "smooth" });
      };
    });
  }
  $$("#tabs button").forEach(function (b) {
    b.onclick = function () {
      $$("#tabs button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on"); cat = b.dataset.cat; drawGrid();
    };
  });

  /* Заказ в WhatsApp */
  var fneed = [];
  var taste = $("#f-taste");
  taste.innerHTML = E.cakes.map(function (c) { return '<option value="' + c.id + '">' + esc(ty(c.name)) + ' (' + esc(E.cats[c.cat]) + ')</option>'; }).join("") +
    '<option value="own">Свой вариант — обсудим</option>';
  function drawFormChips() {
    $("#f-free").innerHTML = chipsHtml(fneed);
    $$("#f-free .chip").forEach(function (b) {
      b.onclick = function () {
        var i = fneed.indexOf(b.dataset.id);
        i > -1 ? fneed.splice(i, 1) : fneed.push(b.dataset.id);
        drawFormChips(); preview();
      };
    });
  }
  function msg() {
    var d = $("#f-date").value, t = taste.options[taste.selectedIndex].text;
    var lines = ["Здравствуйте! Хочу заказать торт."];
    lines.push("Дата: " + (d ? d.split("-").reverse().join(".") : "—"));
    lines.push("Повод: " + $("#f-why").value);
    lines.push("Вкус: " + t);
    lines.push("Состав: " + (fneed.length ? fneed.map(function (f) { return freeName[f]; }).join(", ") : "ограничений нет"));
    if ($("#f-kbju").checked) lines.push("Нужен расчёт КБЖУ");
    if ($("#f-note").value.trim()) lines.push("Пожелания: " + $("#f-note").value.trim());
    lines.push("Получение: " + $("#f-get").value);
    if ($("#f-name").value.trim()) lines.push("Меня зовут " + $("#f-name").value.trim());
    return lines.join("\n");
  }
  function preview() { $("#f-preview").innerHTML = "<b>Ваш заказ:</b>\n" + esc(msg()); }
  $$("#form input, #form select, #form textarea").forEach(function (el) { el.addEventListener("input", preview); el.addEventListener("change", preview); });
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#f-name").value.trim();
    $("#f-preview").innerHTML = "<b>" + (name ? esc(name) + ", спасибо!" : "Спасибо!") + " Заказ собран.</b>\n" + esc(msg()) + "\n\nЭто демонстрация сайта, сообщение никуда не отправлено.";
    $("#f-preview").classList.add("done");
  });

  drawChips(); drawGrid(); drawFormChips(); preview();

  /* Появление при прокрутке */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  $$(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
})();
