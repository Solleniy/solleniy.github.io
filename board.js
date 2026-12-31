(() => {
  const board = document.querySelector('.board');
  const film = board.querySelector('.film');
  const prev = board.querySelector('.prev-card');
  const next = board.querySelector('.next-card');
  const status = board.querySelector('.board-position');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const projects = [
    ['alpha','Альфа-Банк','./media/alpha.jpg','#ffa293'],
    ['buddy','Авито — AI Buddy','./media/buddy.jpg','#c2a5ff'],
    ['vtb','ВТБ — Контур','./media/vtb.jpg','#85beff'],
    ['hack','Альфа-Хак','./media/hack.jpg','#ff92b2'],
    ['lassard','LASSARD','./media/lassard.jpg','#91d6ac'],
    ['cadr','CADR','./media/room0.png','#ffbf81'],
    ['estate','Михайловское','./media/estate-stage.webp','#f2c5a1']
  ];
  const outbound = document.querySelector('.full-demo svg');
  let current = 0;
  let drag;
  let programmatic = false;
  let settled;
  let suppressClick = false;

  function imgFor(index) {
    const img = document.createElement('img');
    img.src = projects[index][2];
    img.alt = '';
    img.draggable = false;
    return img;
  }
  window.addBoardPreview = (article,index) => {
    const [id, name] = projects[index];
    const anchor = document.createElement('a');
    const full = document.querySelector('.full-demo');
    full.href = projectURL(id);
    full.firstChild.textContent=id==='vtb'?'Открыть лабораторию ':'Открыть сайт ';
    const goal=document.createElement('div');
    goal.style.cssText='font-size:clamp(17px,2vw,22px);line-height:1.45;margin:20px 0';
    goal.innerHTML='<strong style="display:block;font-size:14px;margin-bottom:6px;color:'+works[id][2]+'">Цель работы</strong>'+works[id][1];
    article.querySelector('.lead').before(goal);
    anchor.href = full.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    anchor.className = 'screen-link';
    anchor.setAttribute('aria-label','Открыть демо проекта «'+name+'» в новой вкладке');
    const label = document.createElement('span');
    label.className = 'open-screen';
    label.append('Смотреть демо',outbound.cloneNode(true));
    anchor.append(imgFor(index),label);
    goal.after(anchor);
  };
  const icons={
    minus:'M5 12h14',plus:'M5 12h14M12 5v14',
    all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    fit:'M9 3H3v6m12-6h6v6m0 6v6h-6m-6 0H3v-6',
    frame:'M8 3 6 21M18 3l-2 18M3 8h18M3 16h18',
    drag:'M3 12h18M7 8l-4 4 4 4m10-8 4 4-4 4',
    layers:'M12 3 2 8l10 5 10-5zM3 12l9 5 9-5M3 16l9 5 9-5'
  };
  const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="direction"><path d="'+icons[name]+'"/></svg>';
  const topics=['UX-исследование','Онбординг','Антифрод','Кредитный кабинет','Шоурум','Бронирование','Айдентика'];
  const tools=document.createElement('div');
  tools.className='zoom-bar';
  tools.innerHTML='<button class="show-all">'+icon('all')+'Все</button><span class="swipe-note">'+icon('drag')+'Тяните ПКМ</span><button class="shrink" aria-label="Уменьшить масштаб">'+icon('minus')+'</button><button class="zoom-value" aria-label="Вернуть исходный масштаб" title="Исходный масштаб">100%</button><button class="grow" aria-label="Увеличить масштаб">'+icon('plus')+'</button>';
  const info=document.createElement('div');
  info.className='board-info';
  info.innerHTML='<p><strong>Цель</strong> <span></span></p><button class="read-case" aria-haspopup="dialog">'+icon('layers')+'Разбор</button>';
  film.after(tools,info);
  const all=tools.querySelector('.show-all'),shrink=tools.querySelector('.shrink'),grow=tools.querySelector('.grow'),zoom=tools.querySelector('.zoom-value');
  const purpose=info.querySelector('span');
  const levels=[55,75,100,120,140];
  let scale=2, overview=false;
  const shots = projects.map(([id,name,src,color],i) => {
    const card = document.createElement('button');
    card.className = 'shot';
    card.type = 'button';
    card.dataset.project = id;
    card.setAttribute('aria-label', name+' — смотреть экраны');
    card.style.setProperty('--accent',color);
    const pointer = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="'+color+'" stroke="#171719" stroke-width="1.2" d="M1 1 22 11 12 13 9 22Z"/></svg>';
    card.style.setProperty('--cursor','url("data:image/svg+xml,'+encodeURIComponent(pointer)+'") 1 1,pointer');
    const pic = document.createElement('span');
    pic.className = 'shot-pic';
    const total=window.mediaCounts[id];
    for(let j=0;j<total;j++){
      const frame=document.createElement('span');
      frame.className='shot-frame';
      const img=imgFor(i);
      if(id==='estate')img.src='./media/estate-'+['stage','sign','book'][j]+'.webp';else if(id==='cadr')img.src='./media/room'+j+'.png';else if(j)img.src=src.replace('.jpg','-'+(j+1)+'.jpg');
      frame.append(img);
      pic.append(frame);
    }
    if(total===2)pic.classList.add('two');
    pic.insertAdjacentHTML('beforeend','<i class="corners"></i><i class="corners low"></i><span class="canvas-pointer" aria-hidden="true">'+pointer+'<span>Открыть</span></span>');
    const title = document.createElement('span');
    title.className = 'shot-name';
    title.innerHTML=icon('frame')+'<span>'+String(i+1).padStart(2,'0')+'</span> '+name+'<small>'+topics[i]+'</small>';
    title.append(outbound.cloneNode(true));
    card.append(title,pic);
    film.append(card);
    card.addEventListener('click',event=>{
      if(suppressClick && event.detail) return;
      select(i);
      location.href=projectURL(id);
    });
    card.addEventListener('focus',()=>{
      if(!drag && card.matches(':focus-visible')&&current!==i)go(i);
    });
    return card;
  });
  function select(i) {
    current = i;
    shots.forEach((shot,n)=>shot.classList.toggle('selected',n===i));
    status.textContent = String(i+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0');
    prev.disabled = i===0;
    next.disabled = i===shots.length-1;
    board.style.setProperty('--current',projects[i][3]);
    const [id,name]=projects[i];
    purpose.textContent=works[id][1];
    info.querySelector('button').setAttribute('aria-label','Разбор проекта «'+name+'»');
    if(!reduce.matches)purpose.animate([{opacity:0},{opacity:1}],{duration:250});
  }
  function go(i,focus=false,instant=false) {
    i = Math.min(shots.length-1, Math.max(0,i));
    select(i);
    programmatic=true;
    if(focus && document.activeElement!==shots[i]) shots[i].focus({preventScroll:true});
    if(overview)return;
    const space=board.classList.contains('space');
    film.scrollTo({left:space?shots[i].offsetLeft+(shots[i].offsetWidth-film.clientWidth)/2:shots[i].offsetLeft-shots[0].offsetLeft,top:space?shots[i].offsetTop+(shots[i].offsetHeight-film.clientHeight)/2:0,behavior:instant||reduce.matches?'instant':'smooth'});
    clearTimeout(settled);
    settled=setTimeout(()=>{ programmatic=false },700);
  }
  function nearest() {
    if(board.classList.contains('space')){
      const d=shots.map(s=>Math.hypot(s.offsetLeft+s.offsetWidth/2-film.scrollLeft-film.clientWidth/2,s.offsetTop+s.offsetHeight/2-film.scrollTop-film.clientHeight/2));
      return d.indexOf(Math.min(...d));
    }
    const end = film.scrollWidth-film.clientWidth;
    if(end > 0 && film.scrollLeft>=end-1) return shots.length-1;
    return Math.max(0,Math.min(shots.length-1,Math.round(film.scrollLeft/(shots[1].offsetLeft-shots[0].offsetLeft))));
  }
  function layout(){
    board.classList.toggle('overview',overview);
    all.setAttribute('aria-pressed',String(overview));
    all.innerHTML=overview?icon('fit')+'Лента':icon('all')+'Все';
    all.setAttribute('aria-label',overview?'Вернуться к ленте':'Показать все проекты');
    zoom.textContent=overview?'Сетка':levels[scale]+'%';
    grow.disabled=!overview&&scale===levels.length-1;
    shrink.disabled=overview||scale===0;
    film.style.setProperty('--zoom',levels[scale]/100);
    go(current,false,true);
    if(!reduce.matches)film.animate([{opacity:.55,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:260,easing:'ease-out'});
  }
  function resize(delta){
    scale=overview||delta===0?2:Math.min(levels.length-1,Math.max(0,scale+delta));
    overview=false;layout();
  }
  all.onclick=()=>{overview=!overview;layout()};
  grow.onclick=()=>resize(1);
  shrink.onclick=()=>resize(-1);
  zoom.onclick=()=>resize(0);
  info.querySelector('button').onclick=()=>projects[current][0]==='estate'?location.assign(projectURL('estate')):showCase(current);
  prev.onclick=()=>go(current-1);
  next.onclick=()=>go(current+1);
  board.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    if(['+','=','-','0'].includes(event.key)){
      event.preventDefault();resize(event.key==='-'?-1:event.key==='0'?0:1);return;
    }
    if(event.key==='Escape'&&overview){all.click();return}
    if((overview||board.classList.contains('space'))&&['ArrowUp','ArrowDown'].includes(event.key)){
      event.preventDefault();
      go(current+(event.key==='ArrowUp'?-1:1)*getComputedStyle(film).gridTemplateColumns.split(' ').length,true);
      return;
    }
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const target = event.key==='Home' ? 0 : event.key==='End' ? shots.length-1 :
      current+(event.key==='ArrowRight'?1:-1);
    go(target,true);
  });
  film.addEventListener('wheel',()=>{programmatic=false},{passive:true});
  film.addEventListener('scroll',()=>{
    if(!overview && !programmatic && !drag && current!==nearest()) select(nearest());
  },{passive:true});
  film.addEventListener('contextmenu',event=>{if(event.pointerType!=='touch')event.preventDefault()});
  film.addEventListener('pointerdown',event=>{
    if(event.button===2 && event.pointerType!=='touch'){event.preventDefault();if(overview)all.click();film.setPointerCapture(event.pointerId)}
    suppressClick=false;
    programmatic=false;
    if(overview || event.pointerType==='touch' || ![0,2].includes(event.button)) return;
    drag={x:event.clientX,y:event.clientY,left:film.scrollLeft,top:film.scrollTop,id:event.pointerId};
  });
  film.addEventListener('pointermove',event=>{
    if(!drag || drag.id!==event.pointerId) return;
    const delta=event.clientX-drag.x;
    const space=board.classList.contains('space');
    if(!suppressClick && Math.hypot(delta,space?event.clientY-drag.y:0)<8) return;
    if(!suppressClick){
      film.setPointerCapture(event.pointerId);
      film.classList.add('is-dragging');
      suppressClick=true;
    }
    film.scrollLeft=drag.left-delta;
    if(space)film.scrollTop=drag.top+drag.y-event.clientY;
  });
  function release(event){
    if(!drag || drag.id!==event.pointerId) return;
    const offset=event.clientX-drag.x;
    drag=null;
    if(!suppressClick) return;
    const nearestIndex=nearest();
    film.classList.remove('is-dragging');
    if(board.classList.contains('space')){select(nearestIndex);return}
    go(nearestIndex===current && Math.abs(offset)>40 ? current-Math.sign(offset):nearestIndex);
  }
  film.addEventListener('pointerup',release);
  film.addEventListener('pointercancel',release);
  film.addEventListener('lostpointercapture',release);
  film.addEventListener('pointerleave',()=>{if(!suppressClick) drag=null});
  board.focusProject=(i,instant=false)=>go(i,false,instant);
  new ResizeObserver(()=>{if(!drag)go(current,false,true)}).observe(film);
  const initial=projects.findIndex(([id])=>location.hash==='#board-'+id);
  if(initial>=0)current=initial;
  layout();
  if(initial>=0)requestAnimationFrame(()=>board.scrollIntoView({behavior:'instant'}));
})();

