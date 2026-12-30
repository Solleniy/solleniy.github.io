const get=s=>document.querySelector(s);
const resources=['Пространство команды','База знаний'];
const notes=['Рабочие задачи и обсуждения','Инструкции и материалы для старта'];
let role='intern',stage='home',index=0;
const content=get('#content');
const intern=get('#intern'), mentor=get('#mentor');
const switchRole=r=>{role=r;draw()};
intern.onclick=()=>switchRole('intern');
mentor.onclick=()=>switchRole('mentor');
get('#reset').onclick=()=>{index=0;role='intern';go('home')};
function go(next){stage=next;draw()}
function draw(){
 const reviewing=role==='mentor';
 const waiting=stage==='waiting';
 const progress=stage==='finish'?3:['open','team'].includes(stage)?2:1;
 get('#caption').textContent=reviewing?'Наставник / Заявки':'Стажёр / Адаптация';
 intern.setAttribute('aria-pressed',!reviewing);
 mentor.setAttribute('aria-pressed',reviewing);
 mentor.classList.toggle('alert',waiting&&!reviewing);
 get('#progress').textContent='Выполнено '+progress+' из 3 шагов';
 document.querySelectorAll('li,.line b').forEach((el,i)=>{
  el.classList.toggle('done',i%3<progress);
  el.classList.toggle('active',i%3===progress);
 });
 const item='<div class="item">'+resources[index]+'<small>'+notes[index]+'</small></div>';
 const toIntern=['Вернуться к стажёру',()=>switchRole('intern')];
 function show(label,title,text,html,...buttons){
  content.innerHTML='<div class="tag '+(progress>1?'good':'')+'">'+label+'</div><h2>'+title+'</h2><p>'+text+'</p>'+html+'<div class="actions"></div>';
  for(const [name,fn] of buttons){
   const b=document.createElement('button');b.textContent=name;b.onclick=fn;get('.actions').append(b);
  }
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)content.animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:210});
 }
 if(reviewing){
  if(waiting)return show('Новая заявка','Запрос от стажёра','Проверьте, подходит ли ресурс для начала работы. Если нужен другой, верните заявку на уточнение.',item,['Согласовать',()=>go('open')],['Вернуть на уточнение',()=>go('edit')]);
  if(stage==='edit'||progress>1)return show('Решение принято',stage==='edit'?'Заявка возвращена':'Доступ согласован','Переключитесь на роль стажёра, чтобы увидеть результат.',item,toIntern);
  return show('Входящие','Новых заявок нет','Когда стажёр отправит запрос, здесь появится заявка на согласование.','',toIntern);
 }
 if(stage==='home'){
  show('Шаг 2 из 3','К чему нужен доступ?','Выберите ресурс для первой задачи. Я подготовлю запрос и покажу его перед отправкой.','<div class="options"></div>',['Подготовить запрос',()=>go('draft')]);
  resources.forEach((resource,i)=>{
   const button=document.createElement('button');
   button.setAttribute('aria-pressed',i===index);
   button.innerHTML='<span>'+resource+'<small>'+notes[i]+'</small></span>';
   button.onclick=()=>{index=i;document.querySelectorAll('.options button').forEach((b,j)=>b.setAttribute('aria-pressed',j===index))};
   get('.options').append(button);
  });
 }else if(stage==='draft')show('Черновик','Проверьте запрос','Заявку получит ваш наставник. После согласования я сообщу, что можно начинать работу.',item,['Отправить наставнику',()=>go('waiting')],['Изменить',()=>go('home')]);
 else if(waiting)show('На согласовании','Заявка отправлена','Наставник получил запрос. Доступ пока закрыт. Чтобы рассмотреть заявку в демо, смените роль.',item,['Перейти к наставнику',()=>switchRole('mentor')]);
 else if(stage==='edit')show('Нужно уточнение','Проверьте ресурс','Наставник просит уточнить, какое пространство вам нужно для первой задачи.',item,['Исправить',()=>go('home')]);
 else if(stage==='open')show('Согласовано','Доступ открыт','Наставник подтвердил запрос. Теперь можно переходить к знакомству с командой.',item,['К следующему шагу',()=>go('team')]);
 else if(stage==='team')show('Шаг 3 из 3','Знакомство с командой','В командном чате представьтесь и расскажите о том, чем хотите заниматься. Вот пример для первого сообщения.','<div class="item">Всем привет! Я на стажировке в дизайне. Буду работать над первым днём новых сотрудников. Рад знакомству!</div>',['Завершить знакомство',()=>go('finish')]);
 else show('Все шаги выполнены','Первый день пройден','Профиль заполнен, доступ получен, знакомство с командой отмечено. Можно браться за первую задачу.',item,['Пройти заново',()=>get('#reset').click()]);
}
draw();
