(() => {
  const select = (name, items, current) =>
    '<label>'+name+'<select>'+items.map((item,i)=>'<option '+(i===current?'selected':'')+'>'+item+'</option>').join('')+'</select></label>';
  function screen(root, caption, title, body, actions) {
    const initial=!root.hasChildNodes();
    root.innerHTML='<section style="display:grid;gap:12px;min-width:0"><small>'+caption+'</small><h2 tabindex="-1" style="margin:0">'+title+'</h2>'+body+'</section>';
    const panel=root.firstElementChild;
    for(const [i,[text,click]] of actions.entries()){
      const btn=document.createElement('button');
      btn.type='button';
      if(i) btn.className='alt';
      btn.textContent=text;
      btn.onclick=click;
      panel.append(btn);
    }
    if(!initial)panel.querySelector('h2').focus({preventScroll:true});
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      [...panel.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:270,delay:i*30,easing:'ease-out',fill:'backwards'}));
  }
  window.drawPanel=screen;
  function hack(root) {
    let sum=400000, cost=520000;
    const rub=n=>n.toLocaleString('ru-RU')+' ₽';
    const render=(role,...args)=>screen(root,role+' / Заявка № 012',...args);
    const client='Предприниматель', bank='Сотрудник банка';
    function edit(clarify=false){
      const min=clarify?sum:1;
      render(client,clarify?'Уточните стоимость':'Покупка оборудования',
        (clarify?'<p>Банк запрашивает цену оборудования. Вы запросили '+rub(sum)+'.</p>':'')+
        '<aside>Финансирование<div class="money" aria-hidden="true">'+[27,46,58,75,99].map((h,n)=>'<i style="--h:'+h+'%;--o:'+(n+1)/5+'"></i>').join('')+'</div></aside><label>'+(clarify?'Стоимость оборудования':'Сумма кредита')+', ₽<input type="number" inputmode="numeric" required min="'+min+'" max="999999999" value="'+(clarify?Math.max(sum,cost):sum)+'"></label>',
        [[clarify?'Передать уточнение':'Отправить в демо',()=>{
          const input=root.querySelector('input');
          if(!input.reportValidity())return;
          if(clarify) cost=input.valueAsNumber;
          else sum=input.valueAsNumber;
          review(clarify);
        }],...(clarify?[['К запросу банка',()=>review(false)]]:[])]);
    }
    function review(ready){
      render(bank,ready?'Уточнение получено':'Входящая заявка',
        '<p>Покупка оборудования</p><strong>'+rub(sum)+'</strong>'+
        (ready?'<p>Стоимость оборудования — '+rub(cost)+'<br>Собственные средства — '+rub(cost-sum)+'</p>':'<p>Стоимость оборудования не указана.</p>'),
        [[ready?'Принять в работу':'Запросить уточнение',()=>ready?
          render(client,'На рассмотрении','<p>Банк получил уточнение по заявке на '+rub(sum)+'. Решение ещё не принято.</p>',[['Сначала',()=>hack(root)]]):edit(true)],
        ['Вернуться к заявке',()=>edit(ready)]]);
    }
    edit();
  }
  function cadr(root){
    let room=0, day=0, slot=0;
    const rooms=['Зал 01','Зал 02'],days=['14 декабря','15 декабря'],hours=[10,12,14,16];
    const time=()=>hours[slot]+':00–'+(hours[slot]+2)+':00';
    const info=()=>'<div class="receipt"><p>'+rooms[room]+'<br>'+days[day]+'</p><strong>'+time()+'</strong></div>';
    function start(){
      screen(root,'CADR / 01','Где снимаем?','<aside class="studio"><i></i>Фотостудия CADR</aside>'+select('Пространство',rooms,room)+select('Дата съёмки',days,day),
        [['Выбрать время',()=>{
          [room,day]=[...root.querySelectorAll('select')].map(el=>el.selectedIndex);
          schedule();
        }]]);
    }
    function schedule(){
      const busy=(room*2+day+1)%4;
      if(slot===busy) slot=(busy+1)%4;
      screen(root,rooms[room]+' / '+days[day],'Начало съёмки',
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+hours.map((h,i)=>
          '<button type="button" data-slot="'+i+'" '+(i===busy?'disabled style="opacity:.45;text-decoration:line-through" aria-label="'+h+':00 занято"':'')+'>'+h+':00</button>').join('')+'</div><output></output>',
        [['Проверить выбор',review],['Изменить зал или дату',start]]);
      const slots=[...root.querySelectorAll('[data-slot]')];
      function choose(i){
        slot=i;
        slots.forEach((el,n)=>{el.className=i===n?'':'alt';el.setAttribute('aria-pressed',String(i===n))});
        root.querySelector('output').textContent='Съёмка с '+time().replace('–',' до ');
      }
      slots.forEach((el,i)=>el.onclick=()=>choose(i));
      choose(slot);
    }
    function review(){
      screen(root,'CADR / 03','Всё верно?',info(),[['Подтвердить в демо',()=>
        screen(root,'CADR / Готово','Время выбрано',info()+'<p>Это пример. Реальная бронь не создаётся.</p>',[['Сначала',()=>cadr(root)]])],['Изменить время',schedule],['Изменить зал или дату',start]]);
    }
    start();
  }
  function lassard(root){
    const paths=[
      ['Клиенты',50,['Обсудить задачу клиента','Изучить компоненты','Посмотреть технику и галерею','Увидеть демонстрацию','Разобрать образцы и согласовать следующий шаг']],
      ['Студенты',30,['Познакомиться с профессиями','Изучить учебный стенд','Попробовать симулятор','Задать вопросы о профессиях']],
      ['СМИ',20,['Выбрать согласованные точки съёмки','Рассмотреть образцы продукции','Получить комментарий инженера']]
    ];
    function start(){
      screen(root,'LASSARD / 626 м²','Кто в группе?','<div class="route" role="img" aria-label="Визуализация шоурума"></div>',
        paths.map(([name,minutes,steps])=>[name+' — '+minutes+' минут',()=>stop(name,steps,0)]));
    }
    function stop(name,steps,i){
      screen(root,name+' / '+(i+1)+' из '+steps.length,steps[i],
        '<progress style="width:100%;accent-color:#205c4c" max="'+steps.length+'" value="'+(i+1)+'"></progress><div class="route" style="background-position:right '+Math.round(100*i/(steps.length-1))+'%"><span>'+name+' / '+(i+1)+' из '+steps.length+'</span></div>',
        [[i===steps.length-1?'Завершить маршрут':'Следующая точка',()=>i===steps.length-1?start():stop(name,steps,i+1)],
        ...(i?[['Назад',()=>stop(name,steps,i-1)]]:[]),['Сменить группу',start]]);
    }
    start();
  }
  window.flows={...window.flows,hack,cadr,lassard};
})();
