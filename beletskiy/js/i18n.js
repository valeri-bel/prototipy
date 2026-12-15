/* Два региона сайта: Россия (русский, MAX) и Европа (английский, WhatsApp).
   Русский текст живёт в разметке, английский — здесь, по ключам data-i18n. */
(function () {
  var EN = {
    "nav.works": "Work", "nav.series": "Series", "nav.exp": "Experience", "nav.prices": "Prices", "nav.where": "Where I work", "nav.cta": "Get a quote",
    "brand.sub": "welding · Gennadiy B.",

    "hero.tag": "TIG · stainless steel · serial parts",
    "hero.h1": "7 years welding at plants in Belgium. <em>Now I take orders directly</em>",
    "hero.lead": "Most of my welds there went through X-ray inspection. Now I weld serial parts from 20 pieces, stainless and carbon steel piping, flexible hoses and expansion joints.",
    "hero.btn1": "Send a drawing or photo", "hero.btn2": "See my work",
    "hero.f1b": "Per-inch price", "hero.f1s": "send a drawing for a quote",
    "hero.f2b": "Series from 20 pcs", "hero.f2s": "up to 1,000–2,000 parts",
    "hero.f3b": "Brussels", "hero.f3s": "Belgium · Italy · Netherlands",
    "hero.cap": "Album “Flanges”",

    "num.1b": "7 years", "num.1s": "at plants in Belgium",
    "num.2b": "3 countries", "num.2s": "workshops in Belgium, Italy and Russia",
    "num.3b": "2,000 parts", "num.3s": "the series size I can take on",
    "num.4b": "174 photos", "num.4s": "of my work in 12 albums",

    "works.tag": "What I weld", "works.h2": "Work sorted by task, not one long feed",
    "works.p": "Pick a task close to yours: each album shows the welds up close.", "works.all": "All 12 albums",

    "series.tag": "Serial production", "series.h2": "Batches are what I like best",
    "series.p": "From 100 pieces and up, at least 20. Small one-off repairs are not my focus.",
    "series.1b": "My own positioner", "series.1s": "a rotating table for round welds, plus my own welder and band saw.",
    "series.2b": "Industrial background", "series.2s": "at Witzenmann I welded serial parts for clients such as Atlas Copco.",
    "series.3b": "Any day of the week", "series.3s": "I take orders on weekends too.",
    "series.4b": "Steel, stainless, aluminium", "series.4s": "including steel–aluminium combinations.",

    "macro.tag": "The weld up close", "macro.h2": "A weld shows who made it",
    "macro.p": "Photos from my profile: stainless steel, flanges, bends.",

    "exp.tag": "Experience", "exp.quote": "Most of my welds at these plants went through X-ray inspection.",
    "exp.h3a": "Plants in Belgium", "exp.h3b": "Training and certificates",
    "exp.c1": "chemical waste incineration: metal and plastic pipes from 1 to 6″",
    "exp.c2": "serial parts on a positioner: steel, stainless, aluminium",
    "exp.c3": "flexible hoses and corrugated pipes: water, food, petrochemical and medical lines",
    "exp.c4": "petrochemical plant", "exp.c5": "chemical production",
    "exp.d1": "valid until 2030", "exp.d2b": "Welder, 6th grade", "exp.d2": "Russia, manual arc welding",
    "exp.d3": "Antwerp courses: STW metaalbad, APRAGAZ, VCL/CPS", "exp.d3s": "can be renewed with an employer’s signature",

    "price.tag": "Prices", "price.h2": "Price per inch of weld",
    "price.p": "Euro prices depend on the job. Send a drawing or photo and I will quote the price and lead time.",
    "price.eu": "Euro prices on request",

    "where.tag": "Where I work", "where.h2": "Based in Brussels, three workshops",
    "where.1b": "Brussels, Belgium", "where.1s": "Main base and workshop. By car anywhere within 200 km, i.e. all of Belgium.",
    "where.2b": "Marche, Italy", "where.2s": "Own garage workshop near San Benedetto del Tronto.",
    "where.3b": "Anapa, Russia", "where.3s": "Workshop. For a good large project I can come to Russia for a week.",
    "where.4b": "Netherlands", "where.4s": "Interested in long-term work at a good plant.",
    "where.travel": "Travel: for small jobs it is paid separately, for large ones I cover it.",

    "faq.tag": "Questions", "faq.h2": "What clients ask before ordering",
    "faq.q1": "How fast can you do it?", "faq.a1": "I give the lead time together with the price once I see the drawing and the volume. I take orders any day, weekends included.",
    "faq.q2": "How do I pay?", "faq.a2": "In Russia I work as self-employed. Registration in Belgium and Italy is in progress.",
    "faq.q3": "Is travel paid?", "faq.a3": "For small jobs travel is paid separately. For large volumes I cover it myself.",

    "req.tag": "Request", "req.h2": "Send a photo or drawing",
    "req.s1b": "Describe the job", "req.s1s": "What to weld, metal and thickness, how many parts or welds.",
    "req.s2b": "Attach a photo or drawing", "req.s2s": "It shows access to the weld and the finish you need.",
    "req.s3b": "Get the price and lead time", "req.s3s": "The request goes straight to my WhatsApp.",
    "f.what": "What needs welding", "f.what.ph": "For example: 200 stainless pipe assemblies, Ø 57 mm, 2 mm wall",
    "f.type": "Welding type", "f.type.o1": "Your recommendation", "f.type.o2": "TIG", "f.type.o3": "MIG/MAG", "f.type.o4": "Stick",
    "f.mat": "Material", "f.mat.o1": "Stainless steel", "f.mat.o2": "Carbon steel", "f.mat.o3": "Aluminium", "f.mat.o4": "Other / not sure",
    "f.thick": "Wall thickness, mm", "f.qty": "Number of parts or welds",
    "f.where": "Where", "f.where.o1": "At your site", "f.where.o2": "In my workshop",
    "f.when": "When", "f.when.o1": "In the next few days", "f.when.o2": "Within a month", "f.when.o3": "Just getting a price",
    "f.file": "Photo or drawing", "f.name": "Name", "f.phone": "Phone or WhatsApp",
    "f.send": "Send request", "f.note": "This is a prototype: the form does not send anything.",
    "done.h": "Request received", "done.p": "On the live site it goes straight to WhatsApp with the photos and drawings.",

    "contact.label": "WhatsApp", "foot.proto": "Website prototype. Photos from the Profi.ru profile, details from the brief of 15 December 2026.",
    "foot.by": "Prepared by Valeriya Beletskaya",

    "pw.tag": "Work", "pw.h1": "12 albums of welding work", "pw.p": "Find a task close to yours.",
    "pw.search": "Search: flange, pipe, series", "pw.empty": "No such album. Describe the job in a request and I will tell you if I can take it.",
    "pa.back": "← All work", "pa.price": "Price", "pa.pricetext": "Priced per inch of weld. Euro prices on request: send a drawing.", "pa.tags": "Types of work", "pa.cta": "Quote a similar job", "pa.more": "More work"
  };

  var KEY = "rassvet-region";
  var read = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var save = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  function apply(region) {
    var en = region === "eu";
    var root = document.documentElement;
    root.lang = en ? "en" : "ru";
    root.setAttribute("data-region", region);
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      if (el.dataset.ru == null) el.dataset.ru = el.innerHTML;
      var k = el.getAttribute("data-i18n");
      el.innerHTML = en && EN[k] ? EN[k] : el.dataset.ru;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"), function (el) {
      if (el.dataset.ruPh == null) el.dataset.ruPh = el.getAttribute("placeholder") || "";
      var k = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", en && EN[k] ? EN[k] : el.dataset.ruPh);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-region-btn]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-region-btn") === region));
    });
    window.REGION = region;
    document.dispatchEvent(new CustomEvent("regionchange", { detail: region }));
  }

  window.EN = EN;
  window.setRegion = function (r) { save(r); apply(r); };

  var fromUrl = new URLSearchParams(location.search).get("r");
  var start = fromUrl === "eu" || fromUrl === "ru" ? fromUrl : (read() || "ru");
  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("[data-region-btn]"), function (b) {
      b.addEventListener("click", function () { window.setRegion(b.getAttribute("data-region-btn")); });
    });
    apply(start);
  });
})();
