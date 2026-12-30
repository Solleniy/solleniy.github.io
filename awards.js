(()=>{
 const data=[
  ['Форум «Наследие»','Самая активная команда','В составе команды №7 победил в этой номинации студенческого конкурса IX молодёжного форума «Наследие».'],
  ['Техническая эстетика и дизайн','Усадьба «Михайловское»','Диплом конкурса по технической эстетике и дизайну за разработку концепции визуального образа усадьбы.'],
  ['Хакатон «Открой#Моспром»','Шоурум ЛАССАРД','Диплом участника хакатона. Задача кейса — разработать концепцию шоурума компании ЛАССАРД.']
 ];
 const main=document.querySelector('#awards'), viewer=document.createElement('dialog');
 const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
 const src=i=>'./media/award-'+(i+1)+'.jpg';
 const image=i=>'<img draggable="false" loading="lazy" src="'+src(i)+'" alt="Диплом Ильи Хузина. '+data[i][1]+'">';
 viewer.className='award-view';
 viewer.setAttribute('aria-label','Просмотр дипломов');
 viewer.innerHTML='<div class="award-bar"><div class="award-nav"></div><button class="award-close" aria-label="Закрыть">'+icon('M6 6l12 12M18 6 6 18')+'</button></div><div class="award-track"></div><div class="award-bottom"><strong></strong><a target="_blank" rel="noopener">В полном размере</a></div>';
 document.body.append(viewer);
 const tabs=main.querySelector('.award-tabs');
 const rail=host=>host.querySelector('.award-track');
 data.forEach(([kind,title,text],i)=>{
  rail(main).insertAdjacentHTML('beforeend','<article class="award-card"><button class="award-photo" aria-haspopup="dialog" aria-label="Увеличить диплом. '+title+'">'+image(i)+'<span class="award-expand">'+icon('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6')+'</span></button><div><small>'+kind+'</small><h3>'+title+'</h3><p>'+text+'</p></div></article>');
  tabs.insertAdjacentHTML('beforeend','<button aria-label="'+title+'"></button>');
  rail(viewer).insertAdjacentHTML('beforeend','<a class="award-full" href="'+src(i)+'" target="_blank" rel="noopener">'+image(i)+'</a>');
 });
 function setup(host){
  const track=rail(host), nav=host.querySelector('.award-nav');
  nav.innerHTML='<span aria-live="polite"></span><button aria-label="Предыдущий диплом">'+icon('M20 12H4m7-7-7 7 7 7')+'</button><button aria-label="Следующий диплом">'+icon('M4 12h16m-7-7 7 7-7 7')+'</button>';
  let pos=0;
  function update(i){
   pos=i;
   nav.firstChild.textContent='0'+(i+1)+' / 03';
   Array.from(track.children).forEach((c,j)=>c.querySelector('button,a')?c.querySelector('button,a').tabIndex=j===i?0:-1:c.tabIndex=j===i?0:-1);
   if(host===main)Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
   else{
    viewer.querySelector('strong').textContent=data[i][1];
    viewer.querySelector('.award-bottom a').href=src(i);
   }
  }
  function go(n,instant=false){
   const i=(n+data.length)%data.length;
   track.scrollTo({left:i*track.clientWidth,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   update(i);
  }
  track.addEventListener('scroll',()=>{
   if(track.clientWidth)update(Math.max(0,Math.min(data.length-1,Math.round(track.scrollLeft/track.clientWidth))));
  },{passive:true});
  nav.children[1].onclick=()=>go(pos-1);
  nav.children[2].onclick=()=>go(pos+1);
  host.addEventListener('keydown',e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();go(pos+(e.key==='ArrowLeft'?-1:1))}
  });
  update(0);
  return {go,index:()=>pos};
 }
 const small=setup(main), big=setup(viewer);
 Array.from(tabs.children).forEach((b,i)=>b.onclick=()=>small.go(i));
 main.querySelectorAll('.award-photo').forEach((b,i)=>b.onclick=()=>{viewer.showModal();big.go(i,true)});
 viewer.querySelector('.award-close').onclick=()=>viewer.close();
 viewer.onclose=()=>small.go(big.index(),true);
})();
