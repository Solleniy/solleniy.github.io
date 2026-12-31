window.works={
 estate:['Михайловское','Связать три эпохи усадьбы в одном маршруте с помощью графики и навигации.','#f2c5a1','#751f31'],
 alpha:['Альфа-Банк','Выяснить, где человек теряется по пути к кешбэку и как помочь ему проверить условия покупки заранее.','#ff9789','#c82e22'],
 buddy:['Авито — AI Buddy','Помочь стажёру запросить доступ и понять, кто рассматривает заявку и когда можно начать работу.','#bca5ff','#5036b3'],
 vtb:['ВТБ — Контур','Связать перевод клиента с проверкой аналитика, чтобы ход принятия решения можно было восстановить по журналу.','#89bdff','#154cc0'],
 hack:['Альфа-Хак','Дать предпринимателю и сотруднику банка единое представление о заявке и показать, кому предстоит следующий шаг.','#ff97ad','#af2044'],
 lassard:['LASSARD','Показать производство клиентам, студентам и журналистам в одном шоуруме, подобрав маршрут под интересы каждой группы.','#85dcc0','#12634c'],
 cadr:['CADR','Помочь выбрать свободное время в нужном зале и проверить детали съёмки до бронирования.','#ffc086','#924318']
};
window.labURL='https://antifraud-lab-sollen.dcj7jqs7zb.chatgpt.site/';
window.projectURL=id=>id==='vtb'?window.labURL:'./'+id+'.html';
window.mediaCounts={estate:3,alpha:3,buddy:3,vtb:2,hack:3,lassard:3,cadr:3};
// Some static hosts return the full MP4 even for a range request.
window.playChapter=async (video,seconds)=>{
 const token=video.chapterRequest=(video.chapterRequest||0)+1;
 const tour=video.closest('.tour');
 tour.setAttribute('aria-busy','true');
 try{
  if(location.protocol==='https:' && !video.src.startsWith('blob:')){
   video.pause();
   video.downloaded??=fetch(video.src).then(r=>{
    if(!r.ok)throw Error('video');
    return r.blob();
   }).then(blob=>URL.createObjectURL(blob));
   const url=await video.downloaded;
   if(token!==video.chapterRequest||!tour.isConnected)return;
   video.src=url;
  }
  if(!video.readyState)await new Promise((resolve,reject)=>{
   video.addEventListener('loadedmetadata',resolve,{once:true});
   video.addEventListener('error',reject,{once:true});
   video.load();
  });
  if(token!==video.chapterRequest||!tour.isConnected||tour.closest('dialog:not([open])'))return;
  video.currentTime=seconds;
  await video.play();
 }catch{
  if(token===video.chapterRequest){video.downloaded=null;video.controls=true;video.focus()}
 }finally{
  if(token===video.chapterRequest)tour.removeAttribute('aria-busy');
 }
};
