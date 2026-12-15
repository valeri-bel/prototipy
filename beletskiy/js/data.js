/* Альбомы и фото — из профиля https://profi.ru/profile/BeletskiyGV3/ (сбор 09.11.2026).
   Цены, опыт, география, контакты — из ответов Геннадия на бриф (голосовые, 15.12.2026). */

/* Цена за дюйм шва, тонкостенная нержавеющая труба 2 мм. Чёрная труба на 15 % дешевле. */
window.TIERS = [
  { from: 1, price: 700 },
  { from: 20, price: 650 },
  { from: 100, price: 500 }
];
window.BLACK_DISCOUNT = 0.15;

var T = {
  a: "Аргонная сварка", w: "Сварка", p: "Сварка металлических труб", s: "Сварка труб из нержавеющей стали",
  m: "Металлоконструкции", k: "Сварка металлоконструкций", q: "Сварка полуавтоматом", l: "Обучение сварке"
};

window.ALBUMS = [
  { id: "seriya", name: "Серийное производство", en: "Serial production", count: 11, cover: "088", process: ["argon", "mig", "ss"],
    tags: [T.p, T.q, T.m, T.w, T.a, T.s],
    photos: ["088", "086", "090", "092", "093", "109"] },
  { id: "flex", name: "Flex", note: "гибкие рукава в оплётке", en: "Flex", enNote: "braided flexible hoses", count: 23, cover: "033", process: ["argon", "ss"],
    tags: [T.w, T.a, T.s, T.p, T.m],
    photos: ["033", "038", "010", "019", "011", "024", "027", "032"] },
  { id: "kompensatory", name: "Компенсаторы", en: "Expansion joints", count: 5, cover: "120", process: ["argon"],
    tags: [T.m, T.a, "Ремонт труб"],
    photos: ["120", "121", "123", "004"] },
  { id: "flancy", name: "Фланцы", en: "Flanges", count: 16, cover: "056", process: ["argon", "ss"],
    tags: [T.a, T.l, T.p, T.s, T.w, T.k, "Монтаж фланцевых задвижек", T.m],
    photos: ["056", "054", "041", "040", "034", "057", "052", "047"] },
  { id: "obvyazka", name: "Обвязка ёмкостного оборудования", en: "Tank and vessel piping", count: 19, cover: "135", process: ["argon", "ss"],
    tags: [T.w, T.a, T.p, T.s, T.k],
    photos: ["135", "125", "124", "132", "136", "138", "144", "145"] },
  { id: "tonkiy", name: "Тонкостенный металл 0,5⁠–⁠2 мм", en: "Thin-wall metal 0.5–2 mm", count: 19, cover: "065", process: ["argon", "ss"],
    tags: [T.m, T.w, T.a, T.p, T.s, T.l],
    photos: ["065", "066", "073", "061", "063", "070", "075", "059"] },
  { id: "konstrukcii", name: "Конструкции", en: "Structures", count: 9, cover: "115", process: ["argon"],
    tags: [T.m, T.w, T.a, T.p, T.k],
    photos: ["115", "116", "118", "119", "111", "112"] },
  { id: "remont", name: "Ремонт", en: "Repairs", count: 13, cover: "139", process: ["argon", "ss"],
    tags: [T.w, T.a, T.p, T.s, T.m],
    photos: ["139", "097", "099", "102", "105"] },
  { id: "gidravlika", name: "Гидравлические трубы", en: "Hydraulic pipes", count: 4, cover: "150", process: ["argon"],
    tags: [T.w, T.a],
    photos: ["150", "149", "152", "154"] },
  { id: "chernyy", name: "Чёрный металл", en: "Carbon steel", count: 10, cover: "043", process: ["argon", "ss"],
    tags: ["Отопление", T.w, "Монтаж вентиляционных установок", T.p, "Сварка стояков", T.a, T.m, "Ремонт труб", T.s],
    photos: ["043", "042", "044", "001"] },
  { id: "elektrod", name: "Электрод", en: "Stick welding", count: 16, cover: "164", process: ["mma"],
    tags: ["Отопление", T.w, "Монтаж вентиляционных установок", T.p, "Сварка стояков"],
    photos: ["164", "163", "161", "172", "158", "159"] },
  { id: "poluavtomat", name: "Полуавтомат", en: "MIG/MAG", count: 3, cover: "108", process: ["mig"],
    tags: [T.p, T.q],
    photos: ["108", "109", "110"] }
];

window.PROCESS = [
  { id: "all", name: "Все работы", en: "All work" },
  { id: "argon", name: "Аргон", en: "TIG" },
  { id: "ss", name: "Нержавейка", en: "Stainless" },
  { id: "mig", name: "Полуавтомат", en: "MIG/MAG" },
  { id: "mma", name: "Электрод", en: "Stick" }
];
