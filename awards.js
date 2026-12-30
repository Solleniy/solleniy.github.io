(()=>{
 const data=[
  '«Наследие» — победа в номинации «Самая активная команда»',
  'Усадьба «Михайловское» — диплом за дизайн-проект',
  'ЛАССАРД — диплом участника хакатона «Открой#Моспром»'
 ];
 const main=document.querySelector('#awards'), viewer=document.createElement('dialog');
 const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
 const src=i=>'./media/award-'+(i+1)+'.jpg';
 const image=i=>'<img draggable="false" loading="lazy" src="'+src(i)+'" alt="Диплом Ильи Хузина. '+data[i]+'">';
 viewer.className='award-view';
 viewer.setAttribute('aria-label','Просмотр дипломов');
 viewer.innerHTML='<div class="award-bar"><div class="award-nav"></div><button class="award-close" aria-label="Закрыть">'+icon('M6 6l12 12M18 6 6 18')+'</button></div><div class="award-track"></div><div class="award-bottom"><strong aria-live="polite"></strong><a target="_blank" rel="noopener">В полном размере</a></div>';
 document.body.append(viewer);
 const rail=host=>host.querySelector('.award-track');
 data.forEach((title,i)=>{
  rail(main).insertAdjacentHTML('beforeend','<figure class="award-card"><button class="award-photo" aria-haspopup="dialog" aria-label="Увеличить диплом. '+title+'">'+image(i)+'</button><figcaption>'+title+'</figcaption></figure>');
  rail(viewer).insertAdjacentHTML('beforeend','<a class="award-full" href="'+src(i)+'" target="_blank" rel="noopener">'+image(i)+'</a>');
 });
 function setup(host){
  const track=rail(host), nav=host.querySelector('.award-nav');
  nav.innerHTML='<button aria-label="Предыдущий диплом">'+icon('M20 12H4m7-7-7 7 7 7')+'</button><button aria-label="Следующий диплом">'+icon('M4 12h16m-7-7 7 7-7 7')+'</button>';
  let pos=0;
  function update(i){
   pos=i;
   Array.from(track.children).forEach((c,j)=>c.querySelector('button,a')?c.querySelector('button,a').tabIndex=j===i?0:-1:c.tabIndex=j===i?0:-1);
   if(host===viewer){
    viewer.querySelector('strong').textContent=data[i];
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
  nav.children[0].onclick=()=>go(pos-1);
  nav.children[1].onclick=()=>go(pos+1);
  host.addEventListener('keydown',e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();go(pos+(e.key==='ArrowLeft'?-1:1))}
  });
  update(0);
  return {go,index:()=>pos};
 }
 const small=setup(main), big=setup(viewer);
 document.querySelectorAll('#experience .award-result').forEach(link=>link.addEventListener('click',()=>small.go(link.id==='estate-diploma'?1:0,true)));
 main.querySelectorAll('.award-photo').forEach((b,i)=>b.onclick=()=>{viewer.showModal();big.go(i,true)});
 viewer.querySelector('.award-close').onclick=()=>viewer.close();
 viewer.onclose=()=>small.go(big.index(),true);
})();
