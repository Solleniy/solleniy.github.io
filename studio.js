const motion=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.profile'),grids=document.querySelector('#grids');
grids.onclick=()=>{
 const on=document.body.classList.toggle('gridded');
 grids.setAttribute('aria-pressed',on);
 grids.setAttribute('aria-label',on?'Скрыть сетку':'Показать сетку');
};
hero.insertAdjacentHTML('beforeend','<span class="signature" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#41adff" stroke="#17171c" d="M1 1 22 11 12 13 9 22Z"/></svg><span>Илья</span></span>');
const signature=hero.querySelector('.signature');
hero.onpointermove=e=>{
 if(e.pointerType==='touch'||motion.matches)return;
 const r=hero.getBoundingClientRect();
 signature.style.transform='translate('+(e.clientX-r.left-r.width/2)*.09+'px,'+(e.clientY-r.top-r.height/2)*.23+'px)';
};
hero.onpointerleave=()=>signature.style.transform='';
const appear=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  appear.unobserve(target);
  if(!motion.matches){
   target.animate([{opacity:.35,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:500,easing:'cubic-bezier(.2,.7,.2,1)'});
   target.querySelectorAll('.bar').forEach((bar,i)=>bar.animate([{scale:'0 1'},{scale:'1 1'}],{duration:580,delay:i*60,fill:'backwards'}));
  }
 }
});
frames.slice(1).forEach(f=>appear.observe(f));
const places=dock.map(link=>document.querySelector(link.hash));
function setActive(){
 const near=scrollY<12?hero:places.filter(el=>el.getBoundingClientRect().top<=innerHeight*.36).pop()||hero;
 dock.forEach((link,i)=>link.classList.toggle('active',near===places[i]));
}
addEventListener('scroll',setActive,{passive:true});
setActive();
function present(article,index){
 const id=cards[index].dataset.id;
 dialog.style.setProperty('--caseTone',works[id][2]);
 const screen=article.querySelector('.screen-link');
 const intro=document.createElement('div');
 intro.className='intro';
 const copy=document.createElement('div');
 copy.className='intro-copy';
 article.prepend(intro);
 for(const child of [...article.children]){
  if(child===intro||child===screen||child.matches('.details,.demo'))continue;
  copy.append(child);
 }
 intro.append(copy);
 if(screen)intro.append(screen);
 const link=document.querySelector('.full-demo').cloneNode(true);
 link.className='launch';
 copy.append(link);
 const notes=article.querySelector('.details>div');
 if(notes)[...notes.querySelectorAll('h3')].forEach((h,i)=>{
   const section=document.createElement('section');
   const p=h.nextElementSibling;
   section.className='note';
   section.innerHTML='<span>0'+(i+1)+'</span>';
   section.append(h,p);
   notes.append(section);
 });
 if(id==='lassard'){
  const tour=document.createElement('section');
  tour.className='tour';
  tour.innerHTML='<h3>Прогулка по шоуруму</h3><video controls playsinline muted preload="none" aria-label="Проход по виртуальному шоуруму LASSARD" poster="./media/showroom-v11.jpg" src="./media/showroom-v11.mp4"></video>';
  const video=tour.querySelector('video');
  for(const [time,label] of [[0,'Вход'],[15,'Стойка'],[35,'Галерея'],[65,'Обзор зала'],[95,'Оборудование']]){
   const b=document.createElement('button');b.textContent=label;
   b.onclick=()=>playChapter(video,time);
   tour.append(b);
  }
  intro.after(tour);
 }
 if(!motion.matches)intro.animate([{opacity:.1,translate:'12px 0'},{opacity:1,translate:'0 0'}],{duration:340});
 history.replaceState(null,'','#case-'+id);
}
dialog.addEventListener('close',()=>{
 dialog.querySelector('video')?.pause();
 if(location.hash.startsWith('#case-'))history.replaceState(null,'',location.pathname+location.search);
});
const requested=cards.findIndex(c=>location.hash==='#case-'+c.dataset.id);
if(requested>=0)showCase(requested);
