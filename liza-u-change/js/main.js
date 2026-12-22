const $ = s => document.querySelector(s);
const NB = '\u00a0';
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, NB) + NB + '₽';
let zones = 1;

function update() {
  const val = n => $(`input[name=${n}]:checked`).value;
  const tape = $('#t').checked;
  const brand = $('input[name=brand]:checked');
  $('#tsub').hidden = !tape;
  $('#n').textContent = zones;

  let sum = 0, min = 0;
  const list = [];
  if ($('#m').checked) { sum += 3000; min += 60; list.push('спортивный массаж'); }
  if ($('#p').checked) { sum += 1000; min += 30; list.push('прессотерапия'); }
  if (tape) { sum += zones * brand.dataset.p; list.push(`тейпирование ${brand.value}, зон: ${zones}`); }

  $('#sum').textContent = rub(sum);
  const time = { 0: '', 30: `30${NB}минут`, 60: `1${NB}час`, 90: `1${NB}час 30${NB}минут` }[min];
  $('#time').textContent = !list.length ? 'Выберите хотя бы одну услугу'
    : min ? time + (tape ? ' и время на тейпы' : '') : 'Время зависит от зоны';

  const z = [...document.querySelectorAll('input[name=zone]:checked')].map(i => i.value);
  $('#msg').textContent = `Елизавета, здравствуйте! Хочу записаться на приём ${val('place')}.\n`
    + `Запрос: ${val('why')}${z.length ? ', зона: ' + z.join(', ') : ''}.\n`
    + (list.length ? `Нужно: ${list.join('; ')}.` : '');
  $('#copy').disabled = !list.length;
  $('#hint').textContent = val('place') === 'на старте'
    ? 'Расчёт по ценам приёма в Сириусе, апрель 2026.'
    : 'Расчёт по ценам приёма в Сириусе, апрель 2026. Цены для Анапы нужны от тебя.';
}

$('#form').addEventListener('change', update);
$('#form').addEventListener('submit', e => e.preventDefault());
$('#plus').onclick = () => { zones = Math.min(6, zones + 1); update(); };
$('#minus').onclick = () => { zones = Math.max(1, zones - 1); update(); };
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#msg').textContent); b.textContent = 'Скопировано'; }
  catch { b.textContent = 'Выделите текст и скопируйте'; }
  setTimeout(() => b.textContent = 'Скопировать сообщение', 2200);
};
update();

/* бегун: выбранная зона заклеивается тейпом и сразу попадает в сборку приёма */
const boxes = [...document.querySelectorAll('input[name=zone]')];
function show(z) {
  document.querySelectorAll('.tape').forEach(g => g.classList.toggle('on', g.dataset.z === z));
  document.querySelectorAll('.zones button').forEach(b => b.setAttribute('aria-pressed', b.dataset.z === z));
}
document.querySelectorAll('.zones button').forEach(b => b.onclick = () => {
  show(b.dataset.z);
  boxes.forEach(i => i.checked = i.value === b.dataset.z);
  update();
});
requestAnimationFrame(() => setTimeout(() => show('колено'), 250));
