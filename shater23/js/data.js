/* Выборка каталога для прототипа. Источники:
   S  — старый сайт shater23.ru (главная)
   B  — бета нового сайта beta.shater23.ru (меню каталога)
   BF — beta.shater23.ru/flags
   price: null — цены нет в открытых данных, нужна от клиента. */
window.SECTIONS = [
  { id: "tents", name: "Шатры", line: "Павильоны, пагоды, арочные — с доставкой и монтажом", fact: "Павильон 34 м² под ключ — 13 000 ₽", icon: "tent" },
  { id: "promo", name: "Привлечь внимание", line: "Флагштоки, виндеры, стойки, буклетницы", fact: "Флагшток — 800 ₽ в сутки", icon: "flag" },
  { id: "furniture", name: "Мебель", line: "Столы, стулья и диваны, стеллажи, кресла-мешки", fact: "Привозим вместе с шатром", icon: "armchair" },
  { id: "comfort", name: "Удобства", line: "Обогреватели, кондиционеры, свет, генераторы", fact: "Комфорт внутри в любую погоду", icon: "temperature-sun" }
];

window.PURPOSES = [
  { id: "banquet", name: "Банкет и свадьба" },
  { id: "corporate", name: "Корпоратив и презентация" },
  { id: "expo", name: "Выставка и промо" },
  { id: "trade", name: "Торговля и ярмарка" }
];

window.ITEMS = [
  {
    id: "pavilion34", section: "tents", shape: "hex",
    name: "Шатёр-павильон 34 м²",
    line: "Шестиугольный, крыша-пагода, много овальных окон",
    price: 9000, unit: "сутки", setup: 3000,
    capacity: "до 30 гостей фуршетом, до 18 за столами",
    purposes: ["banquet", "corporate", "expo"],
    specs: [["Площадь", "34 м²"], ["Размер", "6,8 × 5 м"], ["Высота стен", "2,5 м"], ["Высота в коньке", "4,3 м"], ["Фуршет", "до 30 человек"], ["Европейская посадка", "до 18 человек"]],
    pros: ["Стыкуется с такими же шатрами — есть стыковочный желоб", "Светлый: много овальных окон", "Стенки ставятся в дождь и ветер и снимаются в хорошую погоду"],
    needs: "Ровная площадка 7 × 6 м; полы и ковролин — дополнительно",
    status: "in", src: "shater23.ru, блок «Вам подойдёт»"
  },
  {
    id: "pagoda5", section: "tents", shape: "pagoda",
    name: "Шатёр «Пагода» 5 × 5 м",
    line: "Белый, со стенками и окнами",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "corporate", "trade"],
    specs: [["Размер", "5 × 5 м"], ["Площадь", "25 м²"], ["Цвет", "белый"], ["Стенки", "с окнами"]],
    pros: ["Стенки с окнами в комплекте"],
    needs: "Вместимость и цена — уточнить",
    status: "in", src: "beta.shater23.ru, меню «Шатры»"
  },
  {
    id: "pagoda3", section: "tents", shape: "pagoda",
    name: "Шатёр «Пагода» 3 × 3 м",
    line: "Белый, компактный",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["expo", "trade"],
    specs: [["Размер", "3 × 3 м"], ["Площадь", "9 м²"], ["Цвет", "белый"]],
    pros: ["Помещается на тротуаре и у входа в магазин"],
    needs: "Цена — уточнить",
    status: "few", src: "beta.shater23.ru, меню «Шатры»"
  },
  {
    id: "arch6", section: "tents", shape: "arch",
    name: "Арочный шатёр 6 × 6 м",
    line: "Белый, с арочной крышей",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "corporate", "expo"],
    specs: [["Размер", "6 × 6 м"], ["Площадь", "36 м²"], ["Цвет", "белый"]],
    pros: ["Самый просторный шатёр в каталоге"],
    needs: "Вместимость и цена — уточнить",
    status: "in", src: "beta.shater23.ru, меню «Шатры»"
  },
  {
    id: "flagpole", section: "promo", shape: "flag",
    name: "Флагшток 4 м",
    line: "Мачта 4 м, баннер-бар 0,7 или 1 м",
    price: 800, unit: "сутки",
    capacity: "флаг до 70 × 350 см",
    purposes: ["expo", "trade", "corporate"],
    specs: [["Высота мачты", "4 000 мм"], ["Баннер-бар", "700 или 1 000 мм"], ["Ширина флага", "700 мм"], ["Длина флага", "до 3 500 мм"]],
    options: { name: "Основание", list: ["Вбиваемое — в грунт", "Пластина", "Квадрат под плитку", "Наливное"] },
    pros: ["Можно со своим флагом — монтажник поставит его в день монтажа", "В шторм — усиление растяжками"],
    needs: "Тип основания зависит от площадки; за скотч и изоленту на оборудовании — штраф от 500 ₽",
    status: "in", src: "beta.shater23.ru/flags"
  },
  {
    id: "flagprint", section: "promo", shape: "flagprint",
    name: "Флаг с вашим логотипом",
    line: "Сделаем макет, согласуем и напечатаем",
    price: 1560, unit: "шт", from: true,
    capacity: "срок 10 рабочих дней",
    purposes: ["expo", "trade", "corporate"],
    specs: [["70 × 250 см, полиэфир", "1 560 ₽"], ["100 × 250 см, трикотаж", "2 400 ₽"], ["70 × 350 см, полиэфир", "1 900 ₽"], ["100 × 350 см, трикотаж", "2 730 ₽"]],
    options: { name: "Размер и ткань", list: ["70 × 250 см, полиэфир — 1 560 ₽", "100 × 250 см, трикотаж — 2 400 ₽", "70 × 350 см, полиэфир — 1 900 ₽", "100 × 350 см, трикотаж — 2 730 ₽"], prices: [1560, 2400, 1900, 2730] },
    pros: ["Трикотаж — двусторонняя зеркальная печать, надолго", "Полиэфир — на одно мероприятие, печать с одной стороны"],
    needs: "Ваш логотип и размер флага",
    status: "in", src: "beta.shater23.ru/flags"
  },
  {
    id: "winder", section: "promo", shape: "winder",
    name: "Виндер",
    line: "Флаг-парус для входа и стенда",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["expo", "trade"],
    specs: [["Размеры", "нужно от вас"]],
    pros: ["Заметен издалека"],
    needs: "На бете сейчас та же карточка, что у флагштока — нужны свои размеры и цена",
    status: "in", src: "beta.shater23.ru/winders"
  },
  {
    id: "tables", section: "furniture", shape: "table",
    name: "Столы",
    line: "Для банкета, фуршета и выставочного стенда",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "expo", "corporate"],
    specs: [["Виды и размеры", "нужно от вас"]],
    pros: ["Скатерти в цвет — подберём"],
    needs: "Виды, размеры и цены",
    status: "in", src: "beta.shater23.ru, меню «Мебель»; отзыв Виктории, 2016"
  },
  {
    id: "chairs", section: "furniture", shape: "chair",
    name: "Стулья и диваны",
    line: "С чехлами и бантами для торжества",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "corporate", "expo"],
    specs: [["Виды", "нужно от вас"]],
    pros: ["Чехлы и банты для свадьбы"],
    needs: "Виды и цены",
    status: "in", src: "beta.shater23.ru, меню «Мебель»; shater23.ru"
  },
  {
    id: "beanbag", section: "furniture", shape: "beanbag",
    name: "Кресло-мешок",
    line: "Лаунж-зона на открытом воздухе",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["corporate", "expo"],
    specs: [["Цвета", "нужно от вас"]],
    pros: ["Зона отдыха без громоздкой мебели"],
    needs: "Цвета и цена",
    status: "few", src: "beta.shater23.ru, меню «Мебель»"
  },
  {
    id: "heater", section: "comfort", shape: "heater",
    name: "Обогреватели",
    line: "Тепло в шатре весной и осенью",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "corporate", "trade"],
    specs: [["Тип и мощность", "нужно от вас"]],
    pros: ["Мероприятие в шатре — и в прохладный вечер"],
    needs: "Тип, мощность, цена",
    status: "in", src: "beta.shater23.ru, меню «Удобства»; shater23.ru"
  },
  {
    id: "aircon", section: "comfort", shape: "aircon",
    name: "Кондиционеры",
    line: "Прохлада в шатре в краснодарскую жару",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "expo", "corporate"],
    specs: [["Тип и мощность", "нужно от вас"]],
    pros: ["Летом шатёр без кондиционера нагревается"],
    needs: "Тип, мощность, цена",
    status: "few", src: "beta.shater23.ru, меню «Удобства»; shater23.ru"
  },
  {
    id: "light", section: "comfort", shape: "light",
    name: "Освещение",
    line: "Свет в шатре и вокруг",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "corporate", "trade"],
    specs: [["Виды", "нужно от вас"]],
    pros: ["Проведём свет в шатёр"],
    needs: "Виды и цены",
    status: "in", src: "beta.shater23.ru, меню «Удобства»; shater23.ru"
  },
  {
    id: "generator", section: "comfort", shape: "generator",
    name: "Генераторы",
    line: "Электричество там, где нет розетки",
    price: null, unit: "сутки",
    capacity: "нужно от вас",
    purposes: ["banquet", "trade", "expo"],
    specs: [["Мощность", "нужно от вас"]],
    pros: ["Свет, музыка и кофемашина в поле"],
    needs: "Мощность и цена",
    status: "in", src: "beta.shater23.ru, меню «Удобства»"
  }
];

window.REVIEWS = [
  { name: "Кристина Валеева", date: "22.04.2016", role: "оформитель свадеб", text: "Работаю оформителем на свадьбах, постоянно сотрудничаю с Шатер23. Большой выбор текстиля, очень надежная хорошая мебель. И с доставкой ни разу не подводили, сами знаете, какие невесты бывают нервные, так вот ни разу не подавали повода моим клиентам понервничать!" },
  { name: "Виктория", date: "08.04.2016", role: "выставка", text: "Хотим поблагодарить компанию Шатер23.ру за то, что помогли организовать выставку. Заказывали 10 столов и гору стульев. Всё привезли, как договаривались. Вся мебель в очень хорошем состоянии. Было очень представительно и, конечно, удобно. Спасибо!" }
];

/* Условия — shater23.ru, блоки «Доставка» и «Оплата» */
window.TERMS = { deliveryCity: 1000, perKm: 25, prepay: 50 };

/* Фото с беты (beta.shater23.ru/img) и со старого сайта (shater23.ru/pics) */
window.IMG = {
  pavilion34: "img/old-1.jpg",
  pagoda5: "img/shater5x5pagoda.png",
  pagoda3: "img/shater3x3pagoda.png",
  arch6: "img/shater6x6arochny.png",
  flagpole: "img/flags.png",
  winder: "img/winders.png"
};

/* Полное меню беты — 19 позиций; у кого нет карточки в выборке, ссылка ведёт в раздел */
window.MENU = [
  { id: "promo", name: "Привлечь внимание", items: [["Флагштоки и флаги", "flagpole"], ["Виндеры", "winder"], ["Стойки", ""], ["Буклетницы", ""]] },
  { id: "tents", name: "Шатры", items: [["Шатёр Малый 3×3 м, бежевый", ""], ["Шатёр Пагода 5×5 м, белый, стенки окна", "pagoda5"], ["Шатёр Пагода 3×3 м, белый", "pagoda3"], ["Шатёр Арочный 6×6 м, белый", "arch6"], ["Остекление шатров", ""]] },
  { id: "furniture", name: "Мебель", items: [["Столы", "tables"], ["Стулья / Диваны", "chairs"], ["Полки и стеллажи", ""], ["Кресло-мешок", "beanbag"]] },
  { id: "comfort", name: "Удобства", items: [["Кондиционеры", "aircon"], ["Обогреватели", "heater"], ["Кулеры с водой", ""], ["Кофемашина", ""], ["Освещение", "light"], ["Генераторы", "generator"]] }
];

window.WORKS = ["img/old-2.jpg", "img/old-3.jpg", "img/old-5.jpg", "img/old-6.jpg", "img/old-7.jpg", "img/old-8.jpg"];
