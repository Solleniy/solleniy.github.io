const main=document.querySelector('main')
const rub=n=>n.toLocaleString('ru-RU')+' ₽'
const arrow='<svg viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const button=(text,action,style='')=>'<button class="'+style+'" data-act="'+action+'">'+text+'</button>'
const row=(a,b)=>'<div class="flex"><span>'+a+'</span><strong>'+b+'</strong></div>'
const bag='<svg class="bags" viewBox="0 0 480 360" aria-hidden="true"><defs><linearGradient id="side"><stop stop-color="#ffa781"/><stop offset="1" stop-color="#ffe8d9"/></linearGradient><linearGradient id="front" x2=".9" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#ffb799"/></linearGradient><linearGradient id="red"><stop stop-color="#870a00"/><stop offset="1" stop-color="#ff5139"/></linearGradient></defs><g transform="rotate(-17 177 180)"><path fill="url(#red)" d="M48 100H255L278 307H21Z"/><path stroke="#760800" stroke-width="12" d="M94 123V84a53 53 0 0 1 106 0v39"/></g><g transform="rotate(14 300 200)"><path d="M163 99H388l39 197-52 28-219-8Z" fill="url(#side)"/><path fill="url(#front)" d="M163 99h190l22 225-219-8Z"/><path stroke="#fa552d" stroke-width="13" stroke-linecap="round" d="M206 133V84a52 52 0 0 1 104 0v49"/><g fill="none" stroke="#ed3824" stroke-width="15" stroke-linecap="round"><path d="M222 272l82-101"/><circle cx="224" cy="192" r="19"/><circle cx="305" cy="255" r="19"/></g></g></svg>'
function draw(brand,control,html){
 main.innerHTML='<nav><span class="brand"><b>А</b> '+brand+'</span>'+control+'</nav>'+html
 scrollTo(0,0)
}
const stores=[['Lamoda','Одежда и обувь',7,'#171719','ламода'],['Книги','Книжный магазин',5,'#3854d8','книги'],['Кофе','Кофейни',3,'#8c4123','кофе']]
let purchases=[]
const logo=s=>'<div class="logo" style="--bg:'+s[3]+'">'+s[0][0]+'</div>'
function home(){
 draw('Выгода',button('История','history','soft'),'<section class="hero"><div><h1>Кешбэк за покупки</h1><p>Выберите магазин и проверьте условия акции перед покупкой.</p>'+button('К предложениям '+arrow,'list')+'</div>'+bag+'</section><section class="offers"><div class="flex"><h2>Партнёры</h2><input type="search" placeholder="Найти магазин" aria-label="Найти магазин"></div><div class="list" aria-live="polite"></div></section><small class="note">Учебная версия. Проценты и условия придуманы для демонстрации.</small>')
 const search=main.querySelector('input')
 search.oninput=()=>{
 const q=search.value.trim().toLowerCase()
 main.querySelector('.list').innerHTML=stores.map((s,i)=>s.join(' ').toLowerCase().includes(q)?button(logo(s)+'<div class="flex"><h3>'+s[0]+'</h3><span class="rate">'+s[2]+'%</span></div><small>'+s[1]+'</small>',i):'').join('')||'<p>Магазин не найден. Попробуйте «Lamoda».</p>'
 }
 search.oninput()
}
function offer(i){
 const s=stores[i]
 draw('Выгода',button('К партнёрам','home','soft'),'<section class="paper">'+logo(s)+'<h1>'+s[0]+'</h1><h2>'+s[2]+'% кешбэка</h2><ol><li>Перейдите в магазин из приложения.</li><li>Оплатите заказ картой банка.</li><li>Проверьте статус в истории покупок.</li></ol>'+row('Пример покупки',rub(2000))+row('Ожидаемый кешбэк',rub(20*s[2]))+button('Смоделировать покупку','buy'+i)+'<small class="note">Условная акция. Деньги не списываются.</small></section>')
}
function historyView(){
 draw('Выгода',button('К партнёрам','home','soft'),'<section class="paper"><h1>История покупок</h1>'+(purchases.length?purchases.map(s=>row(s[0]+' / '+rub(2000),rub(20*s[2])+' на проверке')).join('')+'<p>Покупка учтена. После проверки здесь появится итоговый кешбэк.</p>'+button('Сначала','reset','soft'):'<p>Покупок пока нет.</p>'+button('Выбрать магазин','home'))+'</section>')
}
let step=0,sum=400000,price=520000
const stages=['Новая заявка','Проверка банком','Уточнение цены','Проверка данных','На рассмотрении']
function render(){
 const bank=step===1||step===3
 const field=(name,min,value,label)=>'<form><label>'+name+', ₽<input type="number" inputmode="numeric" required min="'+min+'" max="999999999" value="'+value+'"></label><button>'+label+' '+arrow+'</button></form>'
 const amount=row('Сумма кредита',rub(sum))
 const content=[
 '<h1>Покупка оборудования</h1><p>Укажите сумму, которую хотите получить на покупку оборудования.</p>'+field('Сумма кредита',1,sum,'Отправить в демо'),
 '<h1>Входящая заявка</h1><p>Предприниматель покупает оборудование. Для расчёта доли собственных средств не хватает полной стоимости.</p>'+amount+row('Цена оборудования','Не указана')+button('Запросить уточнение','next'),
 '<h1>Уточните стоимость</h1><p>Банк запросил полную цену оборудования. Укажите сумму не меньше размера кредита.</p>'+amount+field('Цена оборудования',sum,Math.max(sum,price),'Передать уточнение'),
 '<h1>Уточнение получено</h1><p>Сверьте стоимость оборудования и источники финансирования.</p>'+row('Цена оборудования',rub(price))+'<div class="ratio"><i style="width:'+100*sum/price+'%"></i></div>'+amount+row('Собственные средства',rub(price-sum))+button('Принять в работу','next'),
 '<h1>На рассмотрении</h1><p>Банк получил уточнение и принял заявку в работу. Решение по кредиту ещё не принято.</p>'+amount+row('Цена оборудования',rub(price))+button('Новая заявка','start')
 ][step]
 draw('Альфа-Хак',button('Сначала','start','soft'),'<div class="workspace"><aside><h2>Заявка № 012</h2><ol class="steps">'+stages.map((s,i)=>'<li class="'+(i===step?'now':i<step?'past':'')+'"><i aria-label="'+s+'">'+(i+1)+'</i><span>'+s+'</span></li>').join('')+'</ol></aside><section class="paper"><small>Кабинет / '+(bank?'Сотрудник банка':'Предприниматель')+'</small>'+content+(step&&step<4?button('Назад','back','soft'):'')+'</section></div><small class="note">Учебная симуляция. Роли меняются автоматически. Реальная заявка не создаётся.</small>')
 const form=main.querySelector('form')
 if(form)form.onsubmit=e=>{e.preventDefault();if(step===0)sum=form.elements[0].valueAsNumber;else price=form.elements[0].valueAsNumber;step++;render()}
}
main.onclick=e=>{
 const a=e.target.closest('[data-act]')?.dataset.act
 if(!a)return
 if(a==='list'){main.querySelector('input').focus();main.querySelector('.offers').scrollIntoView();return}
 if(a==='home')return home()
 if(a==='reset'){purchases=[];return home()}
 if(a.startsWith('buy'))purchases.unshift(stores[+a.slice(3)])
 if(a.startsWith('buy')||a==='history')return historyView()
 if(!isNaN(+a))return offer(+a)
 if(a==='start'){step=0;sum=400000;price=520000}
 else step+=a==='next'?1:-1
 render()
}
document.body.classList.contains('alpha')?home():render()
