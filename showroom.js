const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const video=$('video'),tour=$('.tour'),chapters=all('.timeline button')
function launchTour(at){
 tour.classList.add('playing')
 video.controls=true
 window.playChapter(video,at)
}
$('#play').onclick=()=>launchTour(0)
chapters.forEach(b=>b.onclick=()=>launchTour(+b.dataset.time))
function setChapter(){
 const current=chapters.filter(b=>video.currentTime>=Number(b.dataset.time)).pop()
 chapters.forEach(b=>b.setAttribute('aria-current',b===current))
}
video.ontimeupdate=setChapter
setChapter()
video.onended=()=>{tour.classList.remove('playing');video.controls=false}
const routes=[
 [50,['Обсудить задачу клиента','Изучить компоненты','Посмотреть технику и галерею','Увидеть демонстрацию','Разобрать образцы и согласовать следующий шаг']],
 [30,['Познакомиться с профессиями','Изучить учебный стенд','Попробовать симулятор','Задать вопросы о профессиях']],
 [20,['Выбрать согласованные точки съёмки','Рассмотреть образцы продукции','Получить комментарий инженера']]
]
const tabs=all('#routes .tabs button')
function group(i){
 tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 const [duration,labels]=routes[i]
 $('#duration').textContent='Время визита — '+duration+' мин'
 const stops=labels.map((label,n)=>{
  const li=document.createElement('li'),button=document.createElement('button')
  button.innerHTML='<span>0'+(n+1)+'</span>'+label
  button.onclick=()=>step(n)
  li.append(button)
  return li
 })
 $('ol').replaceChildren(...stops)
 function step(n){
  const done=n===labels.length
  $('#position').textContent=done?'Все этапы пройдены':'Этап '+(n+1)+' из '+labels.length
  $('h3').textContent=done?'Маршрут завершён':labels[n]
  stops.forEach((li,k)=>li.firstChild.setAttribute('aria-current',k===n))
  $('#prev').disabled=n===0
  $('#prev').onclick=()=>step(n-1)
  $('#next span').textContent=done?'Пройти заново':n===labels.length-1?'Завершить':'Следующий этап'
  $('#next').onclick=()=>step(done?0:n+1)
 }
 step(0)
}
tabs.forEach((b,i)=>b.onclick=()=>group(i))
group(0)
const gallery=all('#gallery .tabs button'),slide=$('.slide img'),modal=$('dialog')
gallery.forEach((b,i)=>b.onclick=()=>{
 gallery.forEach((el,n)=>el.setAttribute('aria-pressed',n===i))
 slide.src='./media/lassard'+(i?'-'+(i+1):'')+'.jpg'
 slide.alt=['Галерея оборудования','Концепция открытого цикла','Исходная площадка'][i]
})
gallery[0].click()
$('.slide').onclick=()=>{
 $('dialog img').src=slide.src
 $('dialog img').alt=slide.alt
 modal.showModal()
 modal.scrollTo(0,0)
}
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
