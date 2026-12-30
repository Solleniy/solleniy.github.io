const $=s=>document.querySelector(s),keys=Object.keys(works);
const param=new URLSearchParams(location.search).get('case'),id=keys.includes(param)?param:keys[0];
const [title,goal,color,brand]=works[id];
document.title=$('h1').textContent=title;
$('header span').textContent=goal;
document.body.style.cssText='--a:'+color+';--brand:'+brand;
document.body.dataset.project=id;
$('footer a').textContent='Разбор проекта';
$('footer a').href='./index.html#case-'+id;
$('nav a').href='./index.html#board-'+id;
$('#next').href='?case='+keys[(keys.indexOf(id)+1)%keys.length];
keys.forEach((key,i)=>{
 const a=document.createElement('a');
 a.href='?case='+key;a.textContent=String(i+1).padStart(2,'0');a.title=works[key][0];
 a.setAttribute('aria-label',a.title);if(id===key)a.setAttribute('aria-current','page');
 $('#pages').append(a);
});
const ui=$('#ui'),modal=$('dialog'),film=$('#film');
const notes={
 alpha:[['Карта пути','Два участника искали одну акцию разными путями. Один начал с «Выгоды», другой с поиска.'],['Где теряется уверенность','Найти акцию оказалось недостаточно. Участникам важно заранее знать, засчитают ли покупку.'],['Что проверить','Гипотеза для следующего теста — вынести условия к кнопке перехода и добавить статус в историю операций.']],
 buddy:[['Рабочее пространство','Чек-лист показывает ближайшее действие. Запрос доступа можно начать прямо из задачи.'],['Жизненный цикл заявки','Подача, согласование и выдача доступа — разные события. Стажёру важно видеть, на каком из них он находится.'],['Две роли','Стажёр выбирает ресурс и следит за статусом. Наставник получает запрос и принимает решение.']],
 vtb:[['Очередь операций','Отдельный список помогает аналитику найти переводы, которые требуют разбора.'],['Сценарии проверки','В лаборатории можно выбрать сценарий и проследить путь операции до решения.']],
 hack:[['Кредитный кабинет','Предприниматель начинает с задачи бизнеса. Здесь можно пройти путь заявки на покупку оборудования.'],['Выбор роли','У клиента и сотрудника банка разные задачи. У каждого свой вход в кабинет.'],['Работа с заявками','Когда банк запрашивает уточнение, клиент добавляет стоимость в ту же заявку.']],
 lassard:[['Галерея оборудования','Знакомство с оборудованием — одна из точек клиентского маршрута.'],['Открытый цикл','Шоурум связывает рассказ о производстве с демонстрацией технологий и образцов.'],['Исходная площадка','На схеме показано пространство для трёх маршрутов. Это предпроектная концепция.']],
 cadr:[['Последовательность экранов','Сначала зал и дата, затем время и проверка. Экраны воссозданы для портфолио.'],['Свободные интервалы','Недоступное время перечёркнуто. При смене зала или даты набор доступных интервалов обновляется.'],['Проверка выбора','Зал, дата и длительность собраны вместе. До подтверждения можно вернуться к любому параметру.']]
}[id];
let ix=0;
const pics=Array.from({length:window.mediaCounts[id]},(_,i)=>'./media/'+id+(i?'-'+(i+1):'')+'.jpg');
const zoom=$('#zoom'),photo=$('.photo'),full=$('dialog img');
function select(n){
 zoom.style.setProperty('--dx',n>=ix?'12px':'-12px');
 ix=(n+pics.length)%pics.length;
 const [label,description]=notes[ix];
 $('#count').textContent=(ix+1)+' / '+pics.length;
 $('#note').innerHTML='<div><b>'+label+'</b>'+description+'</div>';
 const img=new Image();img.src=pics[ix];img.alt=title+', '+label;
 zoom.querySelector('img')?.remove();zoom.append(img);
 full.className='';full.src=pics[ix];full.alt=img.alt;
 photo.scrollTo(0,0);
 $('#dialogName').textContent=label;
 [...film.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===ix));
}
pics.forEach((src,i)=>{
 const el=document.createElement('button');el.innerHTML='<img src="'+src+'" alt="'+notes[i][0]+'">';el.onclick=()=>select(i);film.append(el);
});
select(0);
zoom.onclick=()=>modal.showModal();
function toggleScale(event){
 const box=full.getBoundingClientRect(),x=event.target===full?(event.clientX-box.left)/box.width:.5,y=event.target===full?(event.clientY-box.top)/box.height:.5;
 if(full.classList.toggle('big'))photo.scrollTo(x*full.offsetWidth-photo.clientWidth/2,y*full.offsetHeight-photo.clientHeight/2);
}
full.onclick=$('#scale').onclick=toggleScale;
$('#close').onclick=()=>modal.close();
modal.onclose=()=>full.className='';
$('#prev').onclick=$('#left').onclick=()=>select(ix-1);
$('#forward').onclick=$('#right').onclick=()=>select(ix+1);
document.onkeydown=e=>{if(e.target.closest('#ui,video')||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft')select(ix-1);if(e.key==='ArrowRight')select(ix+1)};
for(const el of [zoom,photo]){
 let start;
 el.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
 el.ontouchend=e=>{
  if(!start||full.classList.contains('big'))return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))){if(e.cancelable)e.preventDefault();select(ix-Math.sign(dx))}
  start=null;
 };
}
if(id==='cadr')$('#kind').textContent='Реконструкция';
if(id==='lassard'){
 const block=document.createElement('section');
 block.className='tour';
 block.innerHTML='<div class="bar">Видеоэкскурсия по шоуруму</div><video aria-label="Обход шоурума LASSARD" playsinline controls muted preload="none" poster="./media/showroom-v11.jpg" src="./media/showroom-v11.mp4"></video><div></div>';
 $('main').append(block);
 const movie=block.querySelector('video');
 const marks=[0,15,35,65,95];
 const chapters=['Вход','Стойка','Галерея','Обзор зала','Оборудование'].map((caption,i)=>{
  const btn=document.createElement('button');btn.textContent=Math.floor(marks[i]/60)+':'+String(marks[i]%60).padStart(2,'0')+' '+caption;
  btn.onclick=()=>playChapter(movie,marks[i]);block.lastChild.append(btn);return btn;
 });
 movie.ontimeupdate=()=>chapters.forEach((btn,i)=>btn.setAttribute('aria-pressed',movie.currentTime>=marks[i]&&movie.currentTime<(marks[i+1]??Infinity)));
}
function view(role,headline,body,...actions){window.drawPanel(ui,role,headline,body,actions)}
flows.alpha=()=>{
 const home=()=>view('Альфа-Банк / Главная','Кешбэк','<aside class="cards">Мои предложения<span>Партнёры</span></aside><p>Найдите предложение Lamoda и проверьте условия.</p>',['Выгода',offers],['Поиск',search]);
 const offers=()=>view('Выгода','Партнёрские акции','<aside>Одежда и обувь<span>Lamoda</span></aside>',['Открыть предложение',terms],['Назад',home]);
 function search(){
 view('Поиск','Найти магазин','<label>Магазин<input type="search" placeholder="Название"></label><p></p>',['Lamoda',terms],['Назад',home]);
 $('#ui input').oninput=e=>{const found=['lamoda','ламода'].some(x=>x.includes(e.target.value.trim().toLowerCase()));$('#ui button').hidden=!found;$('#ui p').textContent=found?'':'Нет результатов. Попробуйте «Lamoda».'}
 }
 const terms=()=>view('Карточка акции','Lamoda','<aside>Условия примера</aside><p>Перейдите в магазин из приложения и оплатите покупку картой банка.</p>',['Смоделировать покупку',done],['К предложениям',offers]);
 const done=()=>view('История операций','Покупка учтена','<aside class="proof">Lamoda<span>На проверке</span></aside><p>После проверки здесь появится сумма кешбэка.</p>',['Сначала',home]);
 home()
};
flows.buddy=()=>{
 let item='';
 const home=()=>{
  view('AI Buddy / Стажёр','Первый день','<aside class="beam"><i></i>Чек-лист адаптации<progress aria-label="Прогресс адаптации" style="width:100%" value="1" max="3"></progress>Получить доступ</aside><label>К чему нужен доступ?<select><option>Пространство команды</option><option>База знаний</option></select></label>',['Подготовить запрос',()=>{item=$('#ui select').value;review()}]);
  if(item)$('#ui select').value=item;
 };
 const review=()=>view('Стажёр / Черновик','Проверить запрос','<aside>'+item+'</aside><p>Заявку получит ваш наставник.</p>',['Отправить наставнику',mentor],['Изменить',home]);
 const mentor=()=>view('Наставник / Входящие','Новый запрос','<aside>'+item+'</aside><p>Заявка ожидает вашего решения.</p>',['Согласовать',()=>result(true)],['Вернуть на уточнение',()=>result(false)]);
 const result=ok=>view('Стажёр / Мои заявки',ok?'Доступ открыт':'Уточните ресурс','<aside class="'+(ok?'proof':'')+'">'+item+'</aside><p>'+(ok?'Шаг выполнен. Можно продолжать знакомство с командой.':'Наставник просит проверить выбор рабочего пространства.')+'</p>',[ok?'Сначала':'Исправить',home]);
 home()
};
flows.vtb=()=>{
 const transfer='<aside class="ledger">Анна К. / СБП<span>2 500 ₽</span>Комиссия 0 ₽</aside>';
 const start=()=>view('Контур / Клиент','Проверка перевода',transfer+'<p>Проверьте сумму и получателя. В демо деньги не переводятся.</p>',['Проверить в демо',queue],['Посмотреть сценарии',()=>{select(1);modal.showModal()}]);
 const queue=()=>view('Контур / Аналитик','Очередь операций','<aside>Операция № 014<span>Нужен разбор</span></aside><p>Анна К. / СБП / 2 500 ₽</p>',['Открыть операцию',review],['Вернуться к переводу',start]);
 const review=()=>view('Аналитик / Операция № 014','Проверка данных',transfer+'<p>Завершите разбор и откройте запись в журнале.</p>',['Завершить разбор',record],['К очереди',queue]);
 const record=()=>view('Контур / Журнал','Разбор завершён','<aside class="proof">Операция № 014<span>2 500 ₽</span></aside><p>1. Клиент проверил перевод<br>2. Операция попала в очередь<br>3. Аналитик завершил проверку</p>',['Сначала',start]);start()
};
if(id==='buddy'||id==='vtb'){
 $('#external').href=id==='buddy'?'https://github.com/solennniy/aibuddyavito':labURL;
 $('#external').textContent=id==='buddy'?'Код на GitHub':'Полное демо «Контур»';
 if(id==='vtb'){const link=$('#external').cloneNode(true);link.removeAttribute('id');$('.preview').append(link)}
}
$('#reset').onclick=()=>flows[id](ui);
flows[id](ui);
