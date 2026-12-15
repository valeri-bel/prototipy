(function () {
  var D = window.DOC, ty = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function t(s) { return esc(ty(s)); }

  /* Отзывы */
  var rv = $("#rev");
  if (rv) rv.innerHTML = D.reviews.map(function (r) {
    return '<div class="rev rv"><span class="tag">' + t(r.tag) + '</span><div class="stars">★★★★★</div><p>«' + t(r.text) + '»</p>' +
      '<div class="who"><b>' + t(r.name) + '</b><span>' + t(r.date) + ' · Яндекс Карты</span></div></div>';
  }).join("");

  /* Статьи на главной */
  var ag = $("#arts");
  if (ag) ag.innerHTML = D.articles.map(function (a) {
    return '<a class="art rv" href="article.html?id=' + a.id + '"><div class="ph"><i class="ti ti-video"></i>Кадр из видео</div>' +
      '<div class="b"><span class="tag">' + t(a.tag) + '</span><h3>' + t(a.title) + '</h3><p>' + t(a.lead) + '</p><span class="src">' + t(a.src) + '</span></div></a>';
  }).join("");

  /* Страница статьи */
  var ab = $("#article");
  if (ab) {
    var id = new URLSearchParams(location.search).get("id") || D.articles[0].id;
    var a = D.articles.filter(function (x) { return x.id === id; })[0] || D.articles[0];
    document.title = a.title + " — доктор Шишкин";
    $("#a-tag").textContent = ty(a.tag);
    $("#a-title").textContent = ty(a.title);
    $("#a-meta").textContent = ty(a.date + " · " + a.src);
    var n = 0;
    ab.innerHTML = '<p><b>' + t(a.lead) + '</b></p>' + a.body.map(function (b) {
      return typeof b === "string" ? "<p>" + t(b) + "</p>" : "<h3>" + (++n) + ". " + t(b[0]) + "</h3><p>" + t(b[1]) + "</p>";
    }).join("");
    var more = $("#a-more");
    if (more) more.innerHTML = D.articles.filter(function (x) { return x.id !== a.id; }).map(function (x) {
      return '<a class="art" href="article.html?id=' + x.id + '"><div class="b"><span class="tag">' + t(x.tag) + '</span><h3>' + t(x.title) + '</h3><p>' + t(x.lead) + '</p></div></a>';
    }).join("");
  }

  /* Подбор формата */
  var box = $("#qbox"), step = 0, ans = [];
  function drawQ() {
    if (step >= D.quiz.length) return drawRes();
    var q = D.quiz[step];
    box.innerHTML = '<div class="qbar"><i style="width:' + (step / D.quiz.length * 100) + '%"></i></div>' +
      '<div class="qstep">Вопрос ' + (step + 1) + ' из ' + D.quiz.length + '</div><div class="qq">' + t(q.q) + '</div>' +
      '<div class="qopts">' + q.a.map(function (a, i) { return '<button class="qopt" data-i="' + i + '">' + t(a.t) + '</button>'; }).join("") + '</div>';
    $$(".qopt", box).forEach(function (b) { b.onclick = function () { ans.push(q.a[+b.dataset.i]); step++; drawQ(); }; });
  }
  function drawRes() {
    var key = ans[2].v === "far" ? "far" : ans[1].v;
    var r = D.results[key];
    var msg = "Здравствуйте! Хочу записаться к доктору Шишкину.\n" + D.quiz.map(function (q, i) { return q.q + " — " + ans[i].t; }).join("\n") + "\nПодходит: " + r.h;
    box.innerHTML = '<div class="qbar"><i style="width:100%"></i></div><div class="qres"><div class="qstep">Вам подойдёт</div><h3>' + t(r.h) + '</h3><p>' + t(r.p) + '</p>' +
      '<div class="price-line">' + t(r.price) + '</div>' +
      '<div class="ctas"><a class="btn btn-main" id="qsend" target="_blank" rel="noopener" href="' + D.max + '"><i class="ti ti-send"></i>Скопировать ответы и написать в MAX</a>' +
      '<button class="btn btn-ghost" id="qagain"><i class="ti ti-reload"></i>Заново</button></div><div class="copied" id="qcopied"></div></div>';
    $("#qsend").onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(function () { $("#qcopied").textContent = ty("Ответы скопированы — вставьте их в чат, администратор увидит задачу сразу."); });
    };
    $("#qagain").onclick = function () { step = 0; ans = []; drawQ(); };
  }
  if (box) drawQ();

  /* Открыто сейчас — демо, график нужен от клиента */
  var open = $("#open-now");
  if (open) {
    var d = new Date(), h = d.getHours(), wd = d.getDay();
    var isOpen = wd >= 1 && wd <= 5 && h >= 9 && h < 18;
    open.innerHTML = '<i class="ti ti-clock"></i> ' + (isOpen ? "Сейчас открыто" : "Сейчас закрыто — напишите в MAX, ответим утром") + ' <small>(график для примера)</small>';
  }

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .1 }) : null;
  $$(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
})();
