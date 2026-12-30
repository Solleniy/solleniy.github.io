(() => {
  'use strict';
  const examples = {
    alpha: {
      theme: ['#ffbaa9','#ffede3','#872e27'],
      title: 'Два пути к одной акции',
      steps: [
        ['Через «Выгоду»','Участник 1','Главная / Выгода / Lamoda','Нашёл акцию в разделе с предложениями. Остался вопрос, как заранее узнать, подойдёт ли покупка.','Идея для проверки','Выделить партнёрский кешбэк в отдельный раздел и добавить поиск по магазину.'],
        ['Через поиск','Участник 2','Главная / Поиск / Lamoda','Другой участник начал с поиска. После открытия карточки ему тоже нужно было убедиться, что покупку засчитают.','Идея для проверки','Рядом с кнопкой перехода в магазин показать краткий список условий покупки.'],
        ['После покупки','Общий вывод','Где проверить начисление?','В одной из двух сессий участник обратился в поддержку за уточнением условий. Двух наблюдений достаточно для гипотезы, но оценить частоту проблемы по ним нельзя.','Идея для проверки','В истории операций показать участие в акции, сумму и ожидаемую дату начисления.']
      ]
    },
    buddy: {
      theme: ['#c2abff','#eee7ff','#6133aa'],
      title: 'Один запрос глазами двух ролей',
      steps: [
        ['Запрос','Стажёр','Нужен доступ к проекту','AI Buddy подсказывает, как получить доступ. Перед отправкой можно проверить, что именно запрашиваешь и кто рассмотрит заявку.','Черновик заявки','Доступ к рабочему пространству команды','Подтвердить запрос'],
        ['Согласование','Наставник','Новая заявка стажёра','В очереди наставника появляется запрос. Стажёр видит, что заявка уже у наставника, и может вернуться к чек-листу.','Статус заявки','Ожидает решения наставника','Согласовать в демо'],
        ['Результат','Стажёр','Доступ открыт','В этом примере после согласования доступ уже выдан. Результат остаётся в разделе «Мои заявки», даже если закрыть переписку с помощником.','Что изменилось','Можно приступать к работе в пространстве команды.']
      ]
    },
    vtb: {
      theme: ['#9ecbff','#e7f0ff','#163ca4'],
      title: 'От перевода до журнала решений',
      steps: [
        ['Перевод','Синтетические данные','2 500 ₽','В примере клиент проверяет получателя и сумму. Проследите, как эта же операция выглядит со стороны аналитика.','Анна К., СБП','Комиссия 0 ₽','Проверить в демо'],
        ['Проверка','Операция № 014','Нужен разбор','В выбранном примере операция попадает в очередь аналитика. Карточка сохраняет исходные данные перевода.','Очередь аналитика','Анна К., 2 500 ₽, СБП','Завершить разбор'],
        ['Журнал','Операция № 014','Решение записано','Из журнала можно восстановить последовательность действий и увидеть, кто завершил проверку.','История операции','Проверка / Разбор аналитиком / Решение']
      ]
    },
    hack: {
      theme: ['#ffafbf','#ffe9ef','#982951'],
      title: 'Заявка с двух сторон',
      steps: [
        ['Предприниматель','Кредитный кабинет','Покупка оборудования','Предприниматель указывает сумму кредита и проверяет черновик. Пока он не отправил заявку, у банка её нет.','Заявка № 012','Черновик виден только заявителю','Передать в демо'],
        ['Сотрудник банка','Входящие заявки','Сколько стоит оборудование?','Сотрудник видит сумму кредита, но для проверки нужна полная стоимость оборудования. Он возвращает вопрос в ту же заявку.','Заявка № 012','На рассмотрении у банка','Запросить уточнение'],
        ['Уточнение','Кредитный кабинет','Уточните стоимость','Предприниматель видит, какое поле дополнить. Сумма кредита уже указана, начинать заново не нужно.','Заявка № 012','Банк ждёт ответа заявителя']
      ]
    },
    lassard: {
      theme: ['#b2e1bb','#e1f5e9','#205c4c'],
      title: 'Маршруты по шоуруму площадью 626 м²',
      steps: [
        ['Клиенты','План визита','50 минут','Пять минут на задачу клиента, двенадцать на компоненты, пятнадцать на технику и галерею. Ещё десять минут на демонстрацию и восемь на обсуждение.','Финальная точка','Разбор образцов и согласование следующего шага.'],
        ['Студенты','План визита','30 минут','В учебном маршруте группа начинает со знакомства с профессиями. Следующая остановка — учебный стенд, затем симулятор.','Финальная точка','Обсуждение профессий и вопросов группы.'],
        ['СМИ','План визита','20 минут','Короткий маршрут связывает согласованные точки съёмки и образцы продукции. Участникам важно получить понятное объяснение увиденного.','Финальная точка','Комментарий инженера для материала.']
      ]
    }
  };
  const booking = {
    theme:['#ffce90','#fff2df','#814018'], title:'Выбор времени для съёмки'
  };

  const takeaways = {
    alpha:['Вывод исследования','Оба участника нашли магазин. Труднее оказалось понять условия акции. Проверить гипотезу можно на следующем тесте, попросив человека до покупки объяснить, когда он получит кешбэк.'],
    buddy:['Решение в прототипе','Разделить приём заявки и выдачу доступа. Пока наставник не ответил, стажёр видит, у кого заявка, а после ответа может найти решение без поиска по чату.'],
    vtb:['Решение в прототипе','Оставить сумму и получателя видимыми при переходе от перевода к проверке. По номеру операции аналитик может сопоставить данные с записью в журнале.'],
    hack:['Решение в прототипе','Сохранить одну заявку для обеих ролей. Когда сотрудник просит уточнение, предприниматель видит вопрос рядом с данными, которые нужно дополнить.'],
    lassard:['Итог концепции','У каждого маршрута своя последняя точка. Клиент обсуждает образцы, студенты задают вопросы о профессиях, журналист получает комментарий инженера.'],
    cadr:['Решение в прототипе','Показать зал, дату и время вместе до подтверждения. Если час не подходит, можно вернуться к расписанию, сохранив зал и дату.']
  };
  function frame(container, project, id) {
    const section = document.createElement('section');
    section.className='uxdemo';
    ['--accent','--paper','--tone'].forEach((key,i)=>section.style.setProperty(key,project.theme[i]));
    section.innerHTML='<div class="uxdemo-label">Интерактивная реконструкция</div><h3>'+project.title+'</h3><div class="uxdemo-tabs" role="group" aria-label="Этапы примера"></div><div class="uxdemo-scene" aria-live="polite" aria-atomic="true"></div>';
    section.dataset.project=id;
    const [label,summary]=takeaways[id];
    const note=document.createElement('div');
    note.className='uxdemo-note';
    note.innerHTML='<strong>'+label+'</strong>'+summary;
    section.append(note);
    const tabs=section.querySelector('.uxdemo-tabs');
    tabs.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      const enabled=[...tabs.querySelectorAll('button:enabled')];
      const i=enabled.indexOf(e.target);
      const n={Home:0,End:enabled.length-1,ArrowLeft:i-1,ArrowRight:i+1}[e.key];
      if(i<0||typeof n!=='number')return;
      e.preventDefault();
      e.stopPropagation();
      const target=enabled[(n+enabled.length)%enabled.length];
      target.focus();
      target.click();
    });
    container.replaceChildren(section);
    return section;
  }
  function button(text, action, css='') {
    const el=document.createElement('button');
    el.type='button';
    el.className=css;
    el.textContent=text;
    el.onclick=action;
    return el;
  }
  // Compact diagrams of the demonstrated states. All instructions are also in text.
  function diagram(id, step){
    const path=d=>'<path class="ux-trace" pathLength="1" d="'+d+'"/>';
    const pin=(x,y,active)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(active?6:4)+'" fill="'+(active?'currentColor':'white')+'"/>';
    const box=(x,y,w,h,active=false)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+(active?'var(--paper)':'white')+'"/>';
    let art='';
    if(id==='alpha'){
      art='<path opacity=".2" d="M12 32H48L74 12H146L172 32H208M48 32L74 52H146L172 32"/>';
      if(step!==1)art+=path('M12 32H48L74 12H146L172 32H208');
      if(step!==0)art+=path('M12 32H48L74 52H146L172 32H208');
      art+=pin(12,32,false)+pin(110,12,step===0)+pin(110,52,step===1)+pin(208,32,step===2);
    }else if(id==='buddy'){
      art=path('M25 32H195')+box(5,12,40,40,step!==1)+box(88,16,44,32,true)+box(175,12,40,40,step===1);
      for(const x of [25,195])art+='<circle cx="'+x+'" cy="26" r="6"/>'+path('M'+(x-10)+' 43q10-17 20 0');
      art+=path(step===2?'M100 32l7 7 13-15':step===1?'M110 23v10l6 4':'M99 27h22m-22 10h13');
      art+=pin([65,154,65][step],32,true);
    }else if(id==='vtb'){
      for(let i=0;i<3;i++){
        const y=4+i*20;
        art+=box(5,y,210,16,i===step)+pin(17,y+8,i===step);
        art+=path('M33 '+(y+8)+'h'+[72,105,89][i]+'m'+[47,14,30][i]+' 0h23');
        if(i<=step)art+=path('M192 '+(y+8)+'l4 4 8-9');
      }
    }else if(id==='hack'){
      art=box(10,6,48,52,step!==1)+box(162,6,48,52,step===1);
      for(const x of [20,172])art+=path('M'+x+' 19h16m-16 12h28m-28 12h20');
      art+=path(step===2?'M155 32H66l9-9M66 32l9 9':'M66 32H155l-9-9M155 32l-9 9');
      art+=pin(step===1?134:87,32,true);
    }else if(id==='lassard'){
      const lines=['M10 51H54V12H115V51H164V12H210','M10 51H54V12H115V51H164','M10 51H54V12H115'];
      art='<path opacity=".2" d="'+lines[0]+'"/>'+path(lines[step])+pin(10,51,false)+pin([210,164,115][step],[12,51,12][step],true);
    }else{
      for(let i=0;i<4;i++){
        const x=4+i*55;
        art+=box(x,12,46,40,i===step);
        art+=path(i===step?'M'+(x+11)+' 32l8 8 16-17':'M'+(x+14)+' 32h18');
      }
    }
    return '<svg aria-hidden="true" class="uxdemo-diagram" viewBox="0 0 220 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
  }
  function renderPanel(region, caption, value, body, key, detail, step) {
    region.innerHTML='<div class="uxdemo-info"><span>'+caption+'</span><strong>'+value+'</strong><div>'+body+'</div></div>'+
      '<div class="uxdemo-ticket">'+diagram(region.closest('.uxdemo').dataset.project,step)+'<span>'+key+'</span><strong>'+detail+'</strong></div>';
    return region.lastElementChild;
  }
  function mountSteps(section, steps) {
    const tabs=section.querySelector('.uxdemo-tabs');
    const scene=section.querySelector('.uxdemo-scene');
    function show(index, focus=false) {
      [...tabs.children].forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
      const [,caption,value,body,key,detail,cta]=steps[index];
      const ticket=renderPanel(scene,caption,value,body,key,detail,index);
      const next=(index+1)%steps.length;
      const action=button(cta || (next===0?'Сначала':steps[next][0]),()=>show(next,true),'uxdemo-action');
      action.insertAdjacentHTML('beforeend',' <svg width="18" height="18" style="vertical-align:middle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>');
      ticket.append(action);
      if(focus) action.focus();
    }
    steps.forEach(([label],index)=>tabs.append(button(label,()=>show(index))));
    show(0);
  }
  function mountBooking(section) {
    const tabs=section.querySelector('.uxdemo-tabs');
    const scene=section.querySelector('.uxdemo-scene');
    const filters=document.createElement('div');
    filters.className='uxdemo-options';
    filters.innerHTML='<label>Пространство<select><option>Дневной свет</option><option>Циклорама</option><option>Лофт</option><option>Апартаменты</option></select></label>'+
      '<label>Дата съёмки<select><option>14 декабря</option><option>15 декабря</option></select></label>';
    tabs.before(filters);
    tabs.setAttribute('aria-label','Начало съёмки');
    const [room,date]=filters.querySelectorAll('select');
    const photo=document.createElement('img');
    photo.style.cssText='display:block;width:100%;height:clamp(125px,22vw,260px);object-fit:cover;border-radius:14px;margin:16px 0';
    filters.before(photo);
    const slots=['10:00','12:00','14:00','16:00'];
    let current=0;
    function choose(i) {
      current=i;
      [...tabs.children].forEach((tab,j)=>tab.setAttribute('aria-pressed',String(i===j)));
      const end=(parseInt(slots[i],10)+2)+':00';
      const period=slots[i]+'–'+end;
      const ticket=renderPanel(scene,'Пример расписания',period,'Выберите начало двухчасовой съёмки. Зачёркнутое время уже занято.',room.value,date.value+', 2 часа',i);
      ticket.append(button('Проверить выбор',()=>{
        tabs.hidden=filters.hidden=true;
        const review=renderPanel(scene,'Проверка выбора',room.value,'Проверьте зал, дату и время съёмки. Бронь в этой демонстрации не создаётся.',date.value,period,i);
        const change=button('Изменить выбор',()=>{tabs.hidden=filters.hidden=false;choose(i);room.focus()},'uxdemo-action');
        review.append(change);
        change.focus();
      },'uxdemo-action'));
    }
    slots.forEach((slot,i)=>{
      const option=button(slot,()=>choose(i));
      tabs.append(option);
    });
    function updateSlots() {
      photo.src='./media/room'+room.selectedIndex+'.png';
      photo.alt=room.value;
      const busy=(room.selectedIndex*2+date.selectedIndex+1)%slots.length;
      [...tabs.children].forEach((option,i)=>{
        option.disabled=i===busy;
        option.setAttribute('aria-label',slots[i]+(option.disabled?' занято':' свободно'));
      });
      choose(current===busy?(busy+1)%slots.length:current);
    }
    room.onchange=date.onchange=updateSlots;
    updateSlots();
  }
  window.mountCase=(container,id)=>{
    const project=id==='cadr'?booking:examples[id];
    if(!project||!container)return;
    const section=frame(container,project,id);
    if(id==='cadr') mountBooking(section);
    else mountSteps(section,project.steps);
  };
})();
