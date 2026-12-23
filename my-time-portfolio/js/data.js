/* Выборка из каталога gesundfood.pro, собрано 09.11.2026.
   Названия, цены, составы — дословно с карточек сайта, источник в поле src.
   КБЖУ на 100 г — из карточки Wildberries 257017375 (ассорти, 12 пакетиков). */
var BASE = 'https://gesundfood.pro/nashi-kashi/';
var NUTRITION = { protein: 36, fat: 3, carbs: 46, kcal: 355, portion: 55 };

var GROUPS = {
  mono:    { name: 'Моновкусы',       lead: 'Одна крупа, один вкус. 9 порций в боксе.' },
  assorti: { name: 'Ассорти-боксы',   lead: 'Разные крупы и вкусы в одной коробке.' },
  kit:     { name: 'Наборы на пробу', lead: 'Три пакетика, чтобы найти свой вкус.' },
  cup:     { name: 'Каши в стакане',  lead: 'Шесть стаканов, удобно взять с собой.' }
};

var CEREALS = [
  { id: 'oat',   name: 'Овсяная' },
  { id: 'rice',  name: 'Рисовая' },
  { id: 'buck',  name: 'Гречневая' },
  { id: 'millet',name: 'Пшённая' },
  { id: 'corn',  name: 'Кукурузная' }
];

var BASEMIX = 'концентрат молочного белка, концентрат сывороточного белка, соль, подсластитель (сукралоза)';

var PRODUCTS = [
  { id: 'ovs-klass', group: 'mono', cereals: ['oat'], name: 'Овсяная — Классическая', short: 'Овсяная', flavor: 'Классическая',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1150, color: 'oat', img: 'img/products/ovs-klass.webp', bg: '#fff0c4', frame: '#ffc845', star: '#ff7247', starInk: 1, badge: ['36%', 'белка'], note: 'Овсяные хлопья с молочным белком. Без сахара.',
    composition: 'Овсяные хлопья, ' + BASEMIX, src: 'mono/ovsyanaya-klassicheskaya.html' },
  { id: 'ovs-kokos', group: 'mono', cereals: ['oat'], name: 'Овсяная — Нежный кокос', short: 'Овсяная', flavor: 'Нежный кокос',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1150, color: 'oat', img: 'img/products/ovs-kokos.webp', bg: '#ffd6ec', frame: '#ff5cb1', star: '#ffc845', starInk: 1, badge: ['Без', 'сахара'], note: 'Овсяные хлопья с молочным белком и кокосом.', ask: 'Состав вкусовой добавки',
    composition: 'Овсяные хлопья, ' + BASEMIX, src: 'mono/ovsyanaya-nezhnyj-kokos.html' },
  { id: 'grech', group: 'mono', cereals: ['buck'], name: 'Гречневая — Классическая', short: 'Гречневая', flavor: 'Классическая',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1250, color: 'buck', hit: true, img: 'img/products/grech.webp', bg: '#e9f7c6', frame: '#b9e45c', star: '#ff3ea5', badge: ['Хит', 'продаж'], note: 'Гречневые хлопья с молочным белком. Без сахара.',
    composition: 'Гречневые хлопья, ' + BASEMIX, src: 'mono/grechnevaya-klassicheskaya.html' },
  { id: 'ris-klass', group: 'mono', cereals: ['rice'], name: 'Рисовая — Классическая', short: 'Рисовая', flavor: 'Классическая',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1150, color: 'rice', img: 'img/products/ris-klass.webp', bg: '#ffd9cb', frame: '#ff7247', star: '#ffc845', starInk: 1, badge: ['Хит', 'продаж'], note: 'Рисовые хлопья с молочным белком. Без сахара.', hit: true,
    composition: 'Рисовые хлопья, ' + BASEMIX, src: 'mono/risovaya-klassicheskaya.html' },
  { id: 'kukur', group: 'mono', cereals: ['corn'], name: 'Кукурузная — Классическая', short: 'Кукурузная', flavor: 'Классическая',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1150, color: 'corn', img: 'img/products/kukur.webp', bg: '#e9f7c6', frame: '#b9e45c', star: '#ff3ea5', badge: ['36%', 'белка'], note: 'Кукурузные хлопья с молочным белком. Без сахара.',
    composition: 'Кукурузные хлопья, ' + BASEMIX, src: 'mono/kukuruznaya-klassicheskaya.html' },

  { id: 'shtrudel', group: 'mono', cereals: ['oat'], name: 'Овсяная — Яблочный штрудель', short: 'Овсяная', flavor: 'Яблочный штрудель',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1250, color: 'berry', img: 'img/products/shtrudel.webp', bg: '#fff0c4', frame: '#ffc845', star: '#ff7247', starInk: 1, badge: ['Хит', 'продаж'], note: 'Овсяные хлопья с молочным белком и яблоком.', hit: true, ask: 'Состав вкусовой добавки',
    composition: 'Овсяные хлопья, ' + BASEMIX, src: 'mono/ovsyanaya-yablochnyj-shtrudel.html' },

  { id: 'boks', group: 'assorti', cereals: ['oat','rice','millet','buck','corn'], name: 'Ассорти: пять круп', short: 'Ассорти', flavor: 'Пять круп',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1250, color: 'mix', img: 'img/products/boks.webp', bg: '#ffd6ec', frame: '#ff5cb1', star: '#ffc845', starInk: 1, badge: ['Хит', 'продаж'], note: 'Овсяная, рисовая, пшённая, гречневая и кукурузная.', hit: true,
    composition: 'Овсяные хлопья; рисовые хлопья; пшенные хлопья; гречневые хлопья; кукурузные хлопья, ' + BASEMIX, src: 'assorty/boks-assorti.html' },
  { id: 'boks-bez', group: 'assorti', cereals: ['rice','buck','millet','corn'], noOat: true, name: 'Ассорти без овсянки', short: 'Без овсянки', flavor: 'Четыре крупы',
    pack: '9 пакетиков по 55 г', n: 9, weight: 495, price: 1250, color: 'rice', img: 'img/products/boks-bez.webp', bg: '#fff0c4', frame: '#ffc845', star: '#ff7247', starInk: 1, badge: ['Без', 'овсянки'], note: 'Рисовая, гречневая, пшённая и кукурузная.',
    composition: 'Рисовые хлопья; гречневые хлопья; пшенные хлопья; кукурузные хлопья; ' + BASEMIX, src: 'assorty/boks-assorti-bez-ovsyanki.html' },
  { id: 'polnoe', group: 'assorti', cereals: ['oat','rice','millet','buck','corn'], name: 'Полное ассорти', short: 'Полное ассорти', flavor: 'Вся линейка',
    pack: '12 пакетиков по 55 г', n: 12, weight: 660, price: 1600, color: 'mix', img: 'img/products/polnoe.webp', bg: '#ffd9cb', frame: '#ff7247', star: '#ffc845', starInk: 1, badge: ['Вся', 'линейка'], note: 'Все каши и вкусы в одной коробке, внутри подарок.', gift: 'В подарок порционный пакет протеинового картофельного пюре',
    composition: 'Овсяные хлопья; рисовые хлопья; пшенные хлопья; гречневые хлопья; кукурузные хлопья; ' + BASEMIX, src: 'assorty/proteinovaya-kasha-polnoe-assorti1.html' },

  { id: 'kit-mix', group: 'kit', cereals: ['oat','rice','millet'], name: 'MIX ассорти', short: 'MIX', flavor: 'Кокос, ананас, яблоко',
    pack: '3 пакетика по 55 г', n: 3, weight: 165, price: 450, color: 'corn', img: 'img/products/kit-mix.webp', bg: '#e9f7c6', frame: '#b9e45c', star: '#ff3ea5', badge: ['3', 'вкуса'], note: 'Кокос, ананас и яблоко с корицей.', title: ['MIX', 'ассорти'],
    composition: 'Овсяные хлопья; рисовые хлопья; пшенные хлопья; ' + BASEMIX + '; мякоть кокоса; ананас; яблоко сушеное; корица', src: 'assorty/proteinovaya-kasha-mix-assorti-v-paketikah.html' },
  { id: 'kit-yagod', group: 'kit', cereals: ['oat'], name: 'Ягодное ассорти', short: 'Ягодное', flavor: 'Смородина, вишня, клубника',
    pack: '3 пакетика по 55 г', n: 3, weight: 165, price: 450, color: 'berry', img: 'img/products/kit-yagod.webp', bg: '#ffd6ec', frame: '#ff5cb1', star: '#ffc845', starInk: 1, badge: ['3', 'вкуса'], note: 'Чёрная смородина, вишня и клубника.', title: ['Ягодное', 'ассорти'],
    composition: 'Овсяные хлопья; ' + BASEMIX + '; черная смородина; вишня; клубника', src: 'assorty/proteinovaya-kasha-yagodnoe-assorti.html' },
  { id: 'kit-klass', group: 'kit', cereals: ['oat','buck','rice'], name: 'Классические вкусы', short: 'Классика', flavor: 'Овсяная, гречневая, рисовая',
    pack: '3 пакетика по 55 г', n: 3, weight: 165, price: 450, color: 'oat', img: 'img/products/kit-klass.webp', bg: '#ffd9cb', frame: '#ff7247', star: '#ffc845', starInk: 1, badge: ['3', 'вкуса'], note: 'Овсяная, гречневая и рисовая.', title: ['Классические', 'вкусы'],
    composition: 'Овсяные хлопья, гречневые хлопья, рисовые хлопья, ' + BASEMIX, src: 'assorty/proteinovaya-kasha-klassichskie-vkusy.html' },

  { id: 'cup-ovs', group: 'cup', cereals: ['oat'], name: 'Овсяное ассорти в стакане', short: 'Овсяное', flavor: 'Шесть стаканов',
    pack: '6 стаканов по 55 г', n: 6, weight: 330, price: 1195, color: 'oat', img: 'img/products/cup-ovs.webp', bg: '#fff0c4', frame: '#ffc845', star: '#ff7247', starInk: 1, badge: ['6', 'стаканов'], note: 'Шесть овсяных каш, удобно взять с собой.', title: ['Овсяное ассорти', 'в стакане'], cup: true,
    composition: 'Овсяные хлопья; ' + BASEMIX, src: 'assorty/proteinovaya-kasha-ovsyanoe-assorti-v-stakane.html' },
  { id: 'cup-bez', group: 'cup', cereals: ['rice','buck','millet','corn'], noOat: true, name: 'Ассорти без овсянки в стакане', short: 'Без овсянки', flavor: 'Шесть стаканов',
    pack: '6 стаканов по 55 г', n: 6, weight: 330, price: 1195, color: 'buck', img: 'img/products/cup-bez.webp', bg: '#e9f7c6', frame: '#b9e45c', star: '#ff3ea5', badge: ['6', 'стаканов'], note: 'Рисовая, гречневая, пшённая и кукурузная.', title: ['Без овсянки', 'в стакане'], cup: true,
    composition: 'Рисовые хлопья; гречневые хлопья; пшенные хлопья; кукурузные хлопья; ' + BASEMIX, src: 'assorty/proteinovaya-kasha-assorti-bez-ovsyanki-v-stakane1.html' }
];

/* Отзывы — дословно, Wildberries, карточка 257017375, собрано 09.11.2026 */
var REVIEWS = [
  { name: 'Евгения', date: '26 сентября', pack: '12 пакетиков', text: 'Восторг! Вкусы, оформление, разнообразие. И масса 55 г, это больше чем у других производителей (40 г. обычно).' },
  { name: 'Елена', date: '22 сентября', pack: '9 пакетиков', text: 'Взяла бокс с разными вкусами — и не пожалела! Смородина вкусная, ягода прям целиковая, а маршмеллоу в подарок делают любую кашу десертом. Пробую разные — не надоедает. Рекомендую!' },
  { name: 'Елена', date: '7 июля', pack: '12 пакетиков', text: 'Каши очень вкусные и сытные, мне хватает этого завтрака на весь день.' },
  { name: 'Валерия', date: '29 сентября', pack: '9 пакетиков', text: 'Идеальный завтрак, обожаю молочный оттенок в этих кашах.' }
];

var FAQ = [
  { q: 'Сколько воды нужно и как готовить?', a: 'Высыпать содержимое пакетика (55 г) в ёмкость, добавить 150 мл горячей воды, хорошо перемешать, накрыть крышкой и дать постоять 5 минут.' },
  { q: 'Насколько каша сладкая?', a: 'Сахара в составе нет, подсластитель — сукралоза. Покупатели на Wildberries оценивают по-разному: одни пишут «чуть сладкая», другие «сладковаты». Если любите менее сладкое, начните с набора из трёх пакетиков.' },
  { q: 'С чего начать, если не пробовали?', a: 'С набора на три пакетика разных вкусов за 450 ₽. Понравившуюся кашу потом можно взять в боксе на 495 г.' },
  { q: 'Есть каши без овсянки?', a: 'Есть: бокс из 9 пакетиков и 6 стаканов на рисовых, гречневых, пшённых и кукурузных хлопьях.' },
  { q: 'Как хранить каши?', a: 'Каждая порция в отдельном пакетике, поэтому бокс можно открывать сразу. Хранить при температуре не выше 25 °C и влажности не более 75%, срок годности 12 месяцев.' },
  { q: 'Как оформить и получить заказ?', a: 'После оформления с вами свяжется менеджер и предложит условия оплаты и способы доставки. Каши также продаются на Wildberries и Ozon.' }
];

var SHOPS = {
  wb: 'https://www.wildberries.ru/seller/1171054',
  ozon: 'https://www.ozon.ru/seller/kachestvennye-produkty-1004046/produkty-pitaniya-9200/?miniapp=seller_1004046'
};
