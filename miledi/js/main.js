const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=s=>typeof typo==='function'?typo(s):s;
const rub=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';

/* платья: четыре на витрине и полный список с фильтром */
const wish=new Set(), STAG=[4,1,2,5];
const card=i=>{const d=DRESSES[i],on=wish.has(i);return `<li class="dress"><div class="im"><img src="img/${d.img}.jpg" alt="" loading="lazy" width="600" height="800"></div><h3>${T(d.t)}</h3><small>${TAGS[d.tag]}</small><button class="pick" data-i="${i}" aria-pressed="${on}" aria-label="${on?'В списке':'Хочу примерить'}: ${d.t}">${on?'В списке':'Хочу примерить'}</button></li>`;};
let filter='all';
function drawDresses(){
  $('#stag').innerHTML=STAG.map(card).join('');
  $('#dresses').innerHTML=DRESSES.map((d,i)=>filter==='all'||d.tag===filter?card(i):'').join('');
}
drawDresses();
$$('.filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawDresses();});
$('#platya').addEventListener('click',e=>{
  const b=e.target.closest('.pick'); if(!b) return; const i=+b.dataset.i, box=b.closest('ul').id;
  wish.has(i)?wish.delete(i):wish.add(i); drawDresses(); sync(); $(`#${box} [data-i="${i}"]`).focus({preventScroll:true});
});
$('#all-btn').onclick=e=>{const a=$('#all');a.hidden=!a.hidden;e.target.setAttribute('aria-expanded',!a.hidden);e.target.textContent=a.hidden?'Показать все платья':'Свернуть';};

/* строчка прорисовывается при прокрутке */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const th=$('.thread'), dr=$('.draw');
  const f=()=>{const r=th.getBoundingClientRect();dr.style.setProperty('--o',Math.min(1,Math.max(0,1-(innerHeight-r.top+innerHeight*.12)/(innerHeight*.75))));};
  addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
}

/* прайс и расчёт */
const flat=PRICE.flatMap(g=>g.items);
$('#price').innerHTML=PRICE.map(g=>`<fieldset><legend>${g.h}</legend>${g.items.map(it=>{
  const id=flat.indexOf(it);
  const p=it.to?`<i>от</i> ${rub(it.p)} <i>до</i>&nbsp;${rub(it.to)}`:`${it.from?'<i>от</i> ':''}${rub(it.p)}`;
  return `<label class="row"><input type="checkbox" value="${id}"><span class="row-t">${T(it.t)}${it.n?`<em>${T(it.n)}</em>`:''}</span><span class="row-p">${p}</span></label>`;
}).join('')}</fieldset>`).join('');
const chosen=()=>$$('#price input:checked').map(c=>flat[c.value]);
function calc(){
  const c=chosen(), k=$('#urgent').checked?1.5:1;
  const sum=c.reduce((s,i)=>s+i.p*(i.pack?1:k),0), from=c.some(i=>i.from);
  $('#sum').textContent=c.length?(from?'от ':'')+rub(sum):'0\u00a0₽';
  $('#calc-list').innerHTML=c.length?c.map(i=>`<li>${T(i.t)}</li>`).join(''):'<li class="empty">Отметьте услуги в\u00a0прайсе, сумма посчитается сама</li>';
  $('#calc-go').textContent=c.length?'Записаться с этим списком':'Записаться в ателье';
  sync();
}
$('#price').onchange=calc; $('#urgent').onchange=calc;
$('#calc-go').onclick=()=>{ $('input[name=what][value="Подгонка в ателье"]').checked=true; };

/* список в форме */
function sync(){
  const parts=[]; const c=chosen();
  if(wish.size) parts.push('Примерить: '+[...wish].map(i=>DRESSES[i].t).join('; '));
  if(c.length) parts.push('Ателье: '+c.map(i=>i.t).join('; ')+'. Расчёт '+$('#sum').textContent+($('#urgent').checked?', срочно':''));
  $('#picked').hidden=!parts.length; $('#picked-text').innerHTML=parts.map(p=>`<span>${T(p)}</span>`).join('');
}
calc();

/* открыто сейчас: пн–пт 11–19 по Москве */
(()=>{
  const m=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Moscow'})), d=m.getDay(), h=m.getHours();
  const el=$('#open');
  el.textContent = d===0||d===6 ? 'Сегодня по предварительному звонку' : h>=11&&h<19 ? 'Сейчас открыто, до 19:00' : 'Сейчас закрыто, откроемся в 11:00';
  if(d===5&&h>=19) el.textContent='Сейчас закрыто. Завтра по предварительному звонку';
})();

/* форма: в прототипе ничего не отправляет */
$('#form').onsubmit=e=>{
  e.preventDefault(); $('#form').hidden=true; const ok=$('#ok'); ok.hidden=false; ok.focus();
};

/* мобильное меню */
const mb=$('#menu-btn'), nav=$('#nav');
mb.onclick=()=>{const o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o); mb.textContent=o?'Закрыть':'Меню';};
nav.onclick=e=>{if(e.target.closest('a')&&nav.classList.contains('open')) mb.click();};
