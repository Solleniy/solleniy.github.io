(()=>{
const board=document.querySelector('.board'),film=board.querySelector('.film');
const shots=[...film.querySelectorAll('.shot')];
const mobile=matchMedia('(max-width:740px)'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
const scenes={
 alpha:'<b>Начислят ли кешбэк?</b><span class="track">Выгода<i></i><em>Lamoda</em></span><span class="track">Поиск<i></i><em>Lamoda</em></span>',
 buddy:'<b><i></i> AI Buddy</b><span>Как попасть в проект?</span><span>Запрос у наставника</span><span>Доступ открыт</span>',
 vtb:'<small>КОНТУР / СБП</small><b>2 500 ₽</b><span><i></i>Перевод</span><span><i></i>Проверка</span><span><i></i>Журнал</span>',
 hack:'<em>Заявка № 012</em><b>Кредитный<br>кабинет</b><span>Бизнес</span><span>Банк</span><i><strong>А</strong><small>БИЗНЕС</small></i>',
 lassard:'<video muted playsinline preload="none" poster="./media/showroom-v11.jpg" src="./media/intro-v11.mp4"></video><span>Шоурум LASSARD</span><b>Открытый цикл</b>',
 cadr:'<b>CADR</b><span>Фотостудия в Москве</span>'
};
for(const shot of shots){
 const id=shot.dataset.project;
 if(id==='estate')continue;
 const surface=shot.querySelector('.shot-frame');
 surface.replaceChildren();
 const art=document.createElement('span');
 art.className='art art-'+id;
 art.setAttribute('aria-hidden','true');
 art.innerHTML=scenes[id];
 surface.append(art);
}
const info=board.querySelector('.board-info');
const play=document.createElement('a');
play.className='try';play.textContent='Открыть сайт';
info.append(play);
const meter=document.createElement('div');meter.className='meter';meter.innerHTML='<i></i>';film.after(meter);
const all=board.querySelector('.show-all'),bar=board.querySelector('.zoom-bar');
const role=document.querySelector('.profile .role'),wideRole=role.textContent;
const title=board.querySelector('h2');
const dot=document.createElement('button');
dot.className='mobile-grid';
dot.setAttribute('aria-label','Все проекты');
dot.innerHTML=all.querySelector('svg').outerHTML;
board.querySelector('.board-actions').prepend(dot);
dot.onclick=()=>all.click();
function device(){
 role.textContent=mobile.matches?'Продуктовый дизайнер UX/UI':wideRole;
 title.textContent=mobile.matches?'Работы':'Доска проектов';
 if(mobile.matches&&space)toggleSpace();
}
const movie=film.querySelector('video');
let movieTimer,visible=false;
function preview(){
 clearTimeout(movieTimer);
 if(!visible||quiet.matches||!movie.closest('.shot').classList.contains('selected')||document.hidden||navigator.connection?.saveData||document.querySelector('dialog[open]')){movie.pause();return}
 movieTimer=setTimeout(()=>{
  movie.muted=true;movie.currentTime=0;
  movie.play().then(()=>{movieTimer=setTimeout(()=>movie.pause(),4500)}).catch(()=>{});
 },450);
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;preview()},{threshold:.3}).observe(movie);
new MutationObserver(preview).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',preview);
quiet.addEventListener('change',preview);
function update(){
 const i=shots.findIndex(s=>s.classList.contains('selected'));
 const id=shots[i].dataset.project;
 meter.style.setProperty('--offset',i*100+'%');
 play.href=projectURL(id);
 play.setAttribute('aria-label','Открыть сайт проекта '+works[id][0]);
 dot.setAttribute('aria-pressed',all.getAttribute('aria-pressed'));
 dot.setAttribute('aria-label',board.classList.contains('overview')?'Вернуться к ленте':'Все проекты');
 mini.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
 preview();
}
const map=document.createElement('div');
map.className='mini';map.setAttribute('aria-label','Мини-карта работ');map.setAttribute('role','group');
const mini=shots.map((s,i)=>{
 const key=s.dataset.project,btn=document.createElement('button');
 btn.style.setProperty('--mark',works[key][2]);
 btn.setAttribute('aria-label',works[key][0]);btn.title=works[key][0];
 btn.onclick=()=>board.focusProject(i);map.append(btn);return btn;
});
const pan=document.createElement('button');
pan.className='pan-mode';pan.innerHTML='<svg class="direction" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4"/></svg>Холст';
pan.setAttribute('aria-pressed','false');
bar.querySelector('.swipe-note').before(pan);
pan.after(map);
let space=false;
function toggleSpace(){
 space=!space;
 if(space&&board.classList.contains('overview'))all.click();
 board.classList.toggle('space',space);
 pan.setAttribute('aria-pressed',space);
 pan.lastChild.textContent=space?'Лента':'Холст';
 board.focusProject(shots.findIndex(s=>s.classList.contains('selected')),true);
 if(!space)film.scrollTop=0;
}
pan.onclick=toggleSpace;
all.addEventListener('click',()=>{if(space)toggleSpace()},true);
board.addEventListener('keydown',e=>{if(space&&e.key==='Escape')toggleSpace()});
new MutationObserver(update).observe(board.querySelector('.board-position'),{childList:true});
mobile.addEventListener('change',device);
device();update();
if(matchMedia('(hover:hover)').matches){
 for(const el of [play,document.querySelector('.reach'),board.querySelector('.read-case')]){
  el.onpointermove=e=>{
   if(quiet.matches||e.pointerType==='touch')return;
   const r=el.getBoundingClientRect();
   el.style.translate=((e.clientX-r.left-r.width/2)*.09)+'px '+((e.clientY-r.top-r.height/2)*.13)+'px';
  };
  el.onpointerleave=()=>el.style.translate='';
 }
}
})();
