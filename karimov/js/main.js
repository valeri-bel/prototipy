(function () {
  var S = window.SITE, T = window.typo || function (s) { return s; };
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var rub = function (n) { return n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽"; };
  var esc = function (s) { return T(String(s)).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };

  /* шапка */
  var top = $(".top");
  if (top) addEventListener("scroll", function () { top.classList.toggle("scrolled", scrollY > 10); }, { passive: true });

  /* услуги */
  var sv = $("#svc-list");
  if (sv) sv.innerHTML = S.services.map(function (s) {
    return '<article class="svc reveal" id="svc-' + s.id + '">' +
      '<div class="svc-top"><div><span class="tag">' + esc(s.tag) + '</span><h3>' + esc(s.name) + '</h3></div>' +
      '<div class="price"><b>' + rub(s.price) + '</b><span>' + esc(s.time) + '</span></div></div>' +
      '<p class="muted">' + esc(s.text) + '</p>' +
      '<ul>' + s.when.map(function (w) { return '<li><i class="ti ti-point-filled"></i>' + esc(w) + '</li>'; }).join("") + '</ul>' +
      '<div class="row"><span class="src">' + esc(s.src) + '</span><a class="link" href="#contacts" data-svc="' + s.id + '">Записаться <i class="ti ti-arrow-right"></i></a></div>' +
      '</article>';
  }).join("");

  /* квиз: подсказка по формату. Связки — из описаний услуг в онлайн-записи */
  var QUIZ = {
    pain: { svc: "kko", why: "Работа с позвоночником, головой и нервной системой, отработка травм и последствий операций." },
    trauma: { svc: "osteo", why: "Мягкая мануальная работа без боли: выводит ткани из режима защиты, в том числе в зонах травм и переломов." },
    stress: { svc: "pfr", why: "Помогает вывести систему из хронического напряжения и запустить естественную саморегуляцию." },
    emo: { svc: "tot", why: "Подход про связь тела и эмоций: помогает понять свои реакции и освободить зажимы." },
    learn: { prog: true }
  };
  var qa = $("#quiz-answer");
  document.querySelectorAll(".opt").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".opt").forEach(function (x) { x.classList.toggle("on", x === b); });
      var q = QUIZ[b.dataset.q];
      if (q.prog) {
        qa.innerHTML = '<span class="tag">обучение</span><h3>Обучение телесной работе</h3>' +
          '<p>' + T("«Структурная психосоматика» — 4 дня, «Телеска 2.0» — 3 дня практики. Для тех, кто хочет не просто знать техники, а начать понимать человека как единую систему.") + '</p>' +
          '<a class="btn btn-main" href="obuchenie.html"><i class="ti ti-school"></i>Смотреть программы</a>';
        return;
      }
      var s = S.services.filter(function (x) { return x.id === q.svc; })[0];
      qa.innerHTML = '<span class="tag">подойдёт</span><h3>' + esc(s.name) + '</h3><p>' + esc(q.why) + '</p>' +
        '<div class="meta"><span><i class="ti ti-clock"></i> ' + esc(s.time) + '</span><span>' + rub(s.price) + '</span></div>' +
        '<a class="btn btn-main" href="#contacts" data-svc="' + s.id + '"><i class="ti ti-calendar-heart"></i>Записаться на ' + esc(s.short) + '</a>' +
        '<p class="src" style="margin:18px 0 0">' + T("Это подсказка, а не диагноз. На первой встрече Руслан уточнит запрос.") + '</p>';
    });
  });

  /* выбор услуги в форме по кнопке «Записаться» */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-svc]"); var sel = $("#f-svc");
    if (a && sel) sel.value = a.dataset.svc;
    var p = e.target.closest("[data-prog]"); var ps = $("#f-prog");
    if (p && ps) ps.value = p.dataset.prog;
  });
  var fs = $("#f-svc");
  if (fs) fs.innerHTML = '<option value="">Ещё не знаю — нужна подсказка</option>' + S.services.map(function (s) {
    return '<option value="' + s.id + '">' + T(s.name) + " — " + rub(s.price) + "</option>";
  }).join("");

  /* программы: карточки на главной */
  var pc = $("#prog-cards");
  if (pc) pc.innerHTML = S.programs.map(function (p) {
    return '<a class="prog reveal" href="obuchenie.html#' + p.id + '"><span class="tag">' + esc(p.tag) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.lead) + '</p>' +
      '<div class="pfoot"><span>' + esc(p.days) + '</span><span>' + (p.price ? rub(p.price) : "цена — уточнить") + '</span></div></a>';
  }).join("");

  /* программы: полная страница с фильтром */
  var pf = $("#prog-full");
  function drawProgs(f) {
    pf.innerHTML = S.programs.filter(function (p) { return f === "all" || p.tag === f; }).map(function (p) {
      return '<article class="prog-full reveal in" id="' + p.id + '"><div><span class="tag">' + esc(p.tag) + '</span><h2>' + esc(p.name) + '</h2>' +
        '<p class="lead">' + esc(p.lead) + '</p><div class="chips">' + p.topics.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<span class="src">' + esc(p.src) + '</span></div>' +
        '<aside class="prog-side"><div><div class="big">' + (p.price ? rub(p.price) : "—") + '</div><span class="src">' + (p.price ? "стоимость прошлого потока" : "стоимость — нужно от вас") + '</span></div>' +
        '<dl><dt>Длительность</dt><dd>' + esc(p.days) + '</dd><dt>Прошлый поток</dt><dd>' + esc(p.last) + '</dd><dt>' + (p.id === "club" ? "Расписание встреч" : "Следующий поток") + '</dt><dd><span class="need" style="padding:8px 12px"><i class="ti ti-pencil"></i>' + (p.id === "club" ? "Даты" : "Дата") + ' — нужно от вас</span></dd></dl>' +
        '<a class="btn btn-main" href="#wait" data-prog="' + p.id + '"><i class="ti ti-bell"></i>Узнать о старте</a></aside></article>';
    }).join("");
  }
  if (pf) {
    drawProgs("all");
    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (x) { x.classList.toggle("on", x === b); });
        drawProgs(b.dataset.f);
      });
    });
  }
  var fp = $("#f-prog");
  if (fp) fp.innerHTML = S.programs.map(function (p) { return '<option value="' + p.id + '">' + T(p.name) + "</option>"; }).join("");

  /* отзывы */
  var rv = $("#rev-list");
  if (rv) rv.innerHTML = S.reviews.map(function (r) {
    return '<figure class="rev reveal"><p>«' + esc(r.text) + '»</p><figcaption class="who"><span class="ava" data-l="' + r.who[0] + '"></span><div><b>' + esc(r.who) + '</b><br><span>@' + r.nick + ' · ' + esc(r.date) + ' · ' + esc(r.src) + '</span></div></figcaption></figure>';
  }).join("");

  /* статьи — список */
  var al = $("#art-list");
  if (al) al.innerHTML = S.articles.map(function (a) {
    return '<a class="art reveal" href="statya.html?id=' + a.id + '"><div class="ph"><span>Кадр из видео или фото практики</span></div><span class="src">' + esc(a.date) + " · " + esc(a.read) + '</span><h3>' + esc(a.title) + '</h3><p>' + esc(a.lead) + '</p></a>';
  }).join("");

  /* статья */
  var ab = $("#article");
  if (ab) {
    var id = new URLSearchParams(location.search).get("id") || S.articles[0].id;
    var a = S.articles.filter(function (x) { return x.id === id; })[0] || S.articles[0];
    document.title = a.title + " — Руслан Каримов · прототип";
    ab.innerHTML = '<div class="crumbs"><a href="index.html">Главная</a> / <a href="index.html#articles">Статьи</a></div>' +
      '<h1>' + esc(a.title) + '</h1><div class="meta">Руслан Каримов · ' + esc(a.date) + ' · ' + esc(a.read) + ' чтения</div>' +
      '<div class="ph"><span>Кадр из видео Руслана</span></div>' +
      a.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<span class="src">' + esc(a.src) + ', в сокращении</span>' +
      '<div class="cta-box"><div><h3>' + T("Хотите почувствовать это на себе?") + '</h3><span>' + T("Личный сеанс — от 7 500 ₽, 1–1,5 часа") + '</span></div><a class="btn btn-light" href="index.html#contacts"><i class="ti ti-calendar-heart"></i>Записаться</a></div>';
    var more = $("#art-more");
    if (more) more.innerHTML = S.articles.filter(function (x) { return x.id !== a.id; }).map(function (x) {
      return '<a class="art" href="statya.html?id=' + x.id + '"><span class="src">' + esc(x.date) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.lead) + '</p></a>';
    }).join("");
  }

  /* формы — демо */
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      f.querySelector(".form-ok").classList.add("show");
      f.querySelector("button[type=submit]").disabled = true;
    });
  });

  /* появление при прокрутке */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
})();
