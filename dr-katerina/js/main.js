(function () {
  var K = window.KAT, ty = window.typo || function (s) { return s; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* Процедуры */
  var svc = $("#svc");
  if (svc) {
    svc.innerHTML = K.services.map(function (s) {
      return '<a class="svc rv" href="' + s.link + '" style="text-decoration:none">' +
        (s.img ? '<div class="ph pic"><img src="img/' + s.img + '.jpg" alt="' + esc(s.name) + '"></div>' : '<div class="ph"><i class="ti ' + s.icon + '"></i>Фото аппарата</div>') +
        '<div class="svc-body"><span class="tag">' + esc(s.tag) + '</span><h3>' + esc(ty(s.name)) + '</h3><p>' + esc(ty(s.text)) + '</p>' +
        '<div class="row"><span class="price need">цена — нужно от вас</span><i class="ti ti-arrow-right" style="color:var(--rose)"></i></div>' +
        '<span class="src">Источник: ' + esc(s.src) + '</span></div></a>';
    }).join("");
  }

  /* Подбор */
  var box = $("#qbox"), step = 0, ans = [];
  function drawQ() {
    if (step >= K.quiz.length) return drawRes();
    var q = K.quiz[step];
    box.innerHTML = '<div class="qbar"><i style="width:' + (step / K.quiz.length * 100) + '%"></i></div>' +
      '<div class="qstep">Вопрос ' + (step + 1) + ' из ' + K.quiz.length + '</div><div class="qq">' + esc(ty(q.q)) + '</div>' +
      '<div class="qopts">' + q.a.map(function (a, i) { return '<button class="qopt" data-i="' + i + '">' + esc(ty(a.t)) + '</button>'; }).join("") + '</div>';
    $$(".qopt", box).forEach(function (b) {
      b.onclick = function () { ans.push(q.a[+b.dataset.i]); step++; drawQ(); };
    });
  }
  function drawRes() {
    var r = K.results[ans[0].v];
    var msg = "Здравствуйте, Екатерина! Хочу на консультацию.\n" + K.quiz.map(function (q, i) { return q.q + " — " + ans[i].t; }).join("\n");
    var url = "https://wa.me/" + K.wa + "?text=" + encodeURIComponent(msg);
    box.innerHTML = '<div class="qbar"><i style="width:100%"></i></div><div class="qres"><div class="qstep">Вам подойдёт</div><h3>' + esc(ty(r.h)) + '</h3><p>' + esc(ty(r.p)) + '</p>' +
      '<div class="ctas"><a class="btn btn-main" target="_blank" rel="noopener" href="' + url + '"><i class="ti ti-brand-whatsapp"></i>Отправить ответы в WhatsApp</a>' +
      '<button class="btn btn-ghost" id="qagain"><i class="ti ti-reload"></i>Заново</button></div></div>';
    $("#qagain").onclick = function () { step = 0; ans = []; drawQ(); };
  }
  if (box) drawQ();

  /* Окна до Нового года (guby.html) — демо */
  $$(".cal button").forEach(function (b) {
    b.onclick = function () {
      $$(".cal button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      $(".cal-note").textContent = ty(b.dataset.note);
    };
  });

  /* Появление при прокрутке */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  $$(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
})();
