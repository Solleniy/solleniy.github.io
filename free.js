(()=>{
const q=s=>document.querySelector(s);
const start=document.createElement('button');
start.className='free-open';
start.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4"/></svg>Холст';
q('header .reach').before(start);
const desk=document.createElement('section');
desk.hidden=true;desk.id='desk';desk.setAttribute('role','dialog');desk.setAttribute('aria-label','Свободный холст');desk.setAttribute('aria-modal','true');
desk.innerHTML='<div class="plane"><div class="world"></div></div><div class="strip upper"><select aria-label="Выбрать блок"></select><a class="visit">Открыть</a><span class="hint">Тяните блок за центр, меняйте размер за края. ПКМ двигает холст</span><button class="finish">Готово</button></div><div class="strip lower"><button class="undo" aria-label="Отменить последнее действие">Отменить</button><button class="less" aria-label="Уменьшить">−</button><button class="fit" title="Показать все блоки"></button><button class="more" aria-label="Увеличить">+</button><button class="restore">Сбросить</button></div>';
document.body.append(desk);
const find=s=>desk.querySelector(s),plane=find('.plane'),world=find('.world'),menu=find('select'),visit=find('.visit');
const sources=[q('#top'),...document.querySelectorAll('.film .shot:not([data-project="estate"])'),...document.querySelectorAll('.canvas>.frame:not(.profile)'),q('.film [data-project="estate"]')];
const storage='khuzin.desk.1.'+(innerWidth<=740?'compact':'wide');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let items=[],initial,boxes,active=0,x=0,y=0,k=1,drag,returnTo;
const history=[];
function init(){
 const cw=q('.canvas').clientWidth;
 let row=0;
 items=sources.map((src,i)=>{
  const key=src.dataset.project,name=key?works[key][0]:src.getAttribute('aria-label');
  const tile=document.createElement('div');
  tile.className='piece';tile.dataset.index=i;
  tile.style.setProperty('--tint',getComputedStyle(src).getPropertyValue('--accent'));
  tile.innerHTML='<div class="content"></div><span class="piece-name"></span><span class="measure"></span>';
  tile.querySelector('.piece-name').textContent=name;
  const copy=src.cloneNode(true);
  copy.classList.remove('selected','chosen');copy.inert=true;
  [copy,...copy.querySelectorAll('[id]')].forEach(el=>el.removeAttribute('id'));
  if(key)tile.firstChild.append(copy);
  else{
   const replica=document.createElement('div');replica.className='replica';
   replica.style.width=cw+'px';copy.style.width=src.offsetWidth+'px';copy.style.height=src.offsetHeight+'px';
   replica.append(copy);tile.firstChild.append(replica);
  }
  for(const dir of ['nw','n','ne','e','se','s','sw','w']){
   const grip=document.createElement('i');grip.className='grip';grip.dataset.edge=dir;
   grip.style.cssText='left:'+(dir.includes('w')?0:dir.includes('e')?100:50)+'%;top:'+(dir.includes('n')?0:dir.includes('s')?100:50)+'%;cursor:'+dir+'-resize';
   tile.append(grip);
  }
  world.append(tile);menu.add(new Option(name,i));
  const w=key?500:i===0||i===7||src.id==="awards"?1080:500;
  const h=key?245:Math.round(w*src.offsetHeight/src.offsetWidth);
  if(i===1)row=itemsHeight+105;
  const left=i<7?(i%2?0:i?580:0):1220+(i>7&&(i%2)?580:0);
  const top=i===0?0:i<7?row+Math.floor((i-1)/2)*345:0;
  if(!i)itemsHeight=h;
  return {key,tile,copy,w0:src.offsetWidth,h0:src.offsetHeight,box:{left,top,w,h,z:i}};
 });
 initial=items.map(o=>o.box);
 for(let i=8;i<items.length;i++)initial[i].top=i<10?initial[7].h+105:Math.max(...initial.slice(8,10).map(b=>b.top+b.h))+100;
 initial.at(-2).top=Math.max(...initial.slice(8,-2).map(b=>b.top+b.h))+105;
 initial.at(-1).left=0;initial.at(-1).top=initial[6].top+345;
 boxes=structuredClone(initial);
 try{
  const data=JSON.parse(localStorage.getItem(storage));
  if(data?.length===boxes.length-2)data.push({...initial.at(-2),top:Math.max(...data.map(b=>b.top+b.h))+105});
  if(data?.length===boxes.length-1)data.push({...initial.at(-1),top:Math.max(...data.filter(b=>b.left<510).map(b=>b.top+b.h),0)+105});
  if(data?.length===boxes.length&&data.every(b=>['left','top','w','h','z'].every(p=>Number.isFinite(b[p]))&&b.w>=160&&b.h>=90))boxes=data;
 }catch{}
}
let itemsHeight;
function draw(i){
 const {tile,copy,w0,h0,key}=items[i],{left,top,w,h,z}=boxes[i];
 Object.assign(tile.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px',zIndex:z});
 tile.querySelector('.measure').textContent=Math.round(w)+' × '+Math.round(h);
 if(!key){
  const scale=Math.min(w/w0,h/h0);
  copy.parentElement.style.transform='translate('+(w-w0*scale)/2+'px,'+(h-h0*scale)/2+'px) scale('+scale+')';
 }
}
function camera(){
 world.style.transform='translate('+x+'px,'+y+'px) scale('+k+')';
 world.style.setProperty('--inv',1/k);
 find('.fit').textContent=Math.round(k*100)+'%';
}
function choose(i,center=false){
 active=i;menu.value=i;
 const {key}=items[i];
 items.forEach(({tile},j)=>{tile.classList.toggle('active',i===j);tile.style.zIndex=i===j?100000:boxes[j].z});
 visit.hidden=!key;visit.href=key?projectURL(key):'#';
 if(center){
  const {left,top,w,h}=boxes[i];
  k=Math.min(1,(innerWidth-60)/w,(innerHeight-200)/h);
  x=innerWidth/2-k*(left+w/2);y=innerHeight/2-k*(top+h/2);
  if(!i&&innerHeight>600&&h*k<innerHeight-210)y=110-top*k;
  camera();
 }
}
function paint(){items.forEach((_,i)=>draw(i));choose(active);find('.undo').disabled=!history.length}
function store(){try{localStorage.setItem(storage,JSON.stringify(boxes))}catch{}}
function checkpoint(){history.push(structuredClone(boxes));if(history.length>50)history.shift();find('.undo').disabled=false}
function open(i){
 returnTo=document.activeElement;
 desk.hidden=false;document.body.classList.add('editing');
 if(!items.length)init();
 for(const el of document.querySelectorAll('body>header,.layout,.dock'))el.inert=true;
 paint();choose(i,true);menu.focus({preventScroll:true});
}
function close(){
 drag=null;desk.hidden=true;document.body.classList.remove('editing');
 for(const el of document.querySelectorAll('body>header,.layout,.dock'))el.inert=false;
 returnTo?.focus({preventScroll:true});
}
start.onclick=()=>open(0);
q('.pan-mode').onclick=()=>open(1+[...document.querySelectorAll('.film .shot')].findIndex(el=>el.classList.contains('selected')));
find('.finish').onclick=close;
menu.onchange=()=>choose(+menu.value,true);
find('.restore').onclick=()=>{checkpoint();boxes=structuredClone(initial);paint();choose(active,true);store()};
find('.undo').onclick=()=>{if(history.length){boxes=history.pop();paint();store()}};
function zoom(next,cx=innerWidth/2,cy=innerHeight/2){
 const level=clamp(next,.06,3);
 x=cx-(cx-x)*level/k;y=cy-(cy-y)*level/k;k=level;camera();
}
find('.less').onclick=()=>zoom(k/1.25);
find('.more').onclick=()=>zoom(k*1.25);
find('.fit').onclick=()=>{
 const l=Math.min(...boxes.map(b=>b.left)),r=Math.max(...boxes.map(b=>b.left+b.w)),t=Math.min(...boxes.map(b=>b.top)),b=Math.max(...boxes.map(b=>b.top+b.h));
 k=Math.min((innerWidth-64)/(r-l),(innerHeight-220)/(b-t));
 k=Math.max(.04,k);x=(innerWidth-(r+l)*k)/2;y=(innerHeight-(b+t)*k)/2;camera();
};
plane.onwheel=e=>{e.preventDefault();if(!drag)zoom(k*Math.exp(-e.deltaY*.0014),e.clientX,e.clientY)};
plane.oncontextmenu=e=>e.preventDefault();
plane.onpointerdown=e=>{
 if(drag)return;
 e.preventDefault();plane.setPointerCapture(e.pointerId);
 const tile=e.button===0&&e.target.closest('.piece');
 if(tile)choose(+tile.dataset.index);
 drag={id:e.pointerId,a:e.clientX,b:e.clientY,x,y,move:!!tile,edge:e.target.dataset.edge||'',box:{...boxes[active]}};
};
plane.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.a,dy=e.clientY-drag.b;
 if(!drag.move){x=drag.x+dx;y=drag.y+dy;camera();return}
 if(!drag.changed){
  if(Math.hypot(dx,dy)<3)return;
  checkpoint();drag.changed=true;
  boxes[active].z=Math.max(...boxes.map(b=>b.z))+1;
 }
 const b=boxes[active],o=drag.box,d=drag.edge;
 if(!d){b.left=o.left+dx/k;b.top=o.top+dy/k}
 if(/[we]/.test(d))b.w=clamp(o.w+(d.includes('w')?-dx:dx)/k,160,4096);
 if(/[ns]/.test(d))b.h=clamp(o.h+(d.includes('n')?-dy:dy)/k,90,4096);
 if(d.includes('w'))b.left=o.left+o.w-b.w;
 if(d.includes('n'))b.top=o.top+o.h-b.h;
 draw(active);
};
plane.onpointerup=plane.onlostpointercapture=plane.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return;
 if(drag.changed)store();
 drag=null;
};
desk.onkeydown=e=>{
 if(e.key==='Escape'){close();return}
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();find('.undo').click()}
};
window.addEventListener('resize',()=>{if(!desk.hidden)choose(active,true)});
if(location.hash==='#canvas')document.fonts.ready.then(()=>open(0));
window.addEventListener('hashchange',()=>{if(location.hash==='#canvas'&&desk.hidden)open(0)});
})();
