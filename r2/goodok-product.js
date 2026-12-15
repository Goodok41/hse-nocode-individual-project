/* Goodok first visit: educational catalog, local reviews and metrics. */
const GoodokProduct = (function productFactory(){
  'use strict';
  // Educational examples only, not verified claims about actual studios.
  const examples={
    1:[true,true,true,true,90,true,'Доплата за дополнительное изделие — уточняется','Одежда, которую не жалко испачкать','Таганский','Таганская',['create','learn']],
    2:[true,true,true,true,60,null,null,'Спортивная одежда и обувь','Дорогомилово','Киевская',['move','learn']],
    3:[null,null,true,true,60,null,null,'Наушники и интернет',null,null,['learn']],
    4:[true,true,true,true,60,null,null,'Удобная одежда','Аэропорт','Аэропорт',['move','learn']],
    5:[true,null,true,null,45,null,null,null,'Арбат','Арбатская',['learn']],
    6:[true,true,true,true,120,true,'Дополнительные напитки — уточняется',null,'Тверской','Тверская',['create','learn']],
    7:[true,true,true,true,60,null,null,'Удобная спортивная одежда','Фили-Давыдково','Славянский бульвар',['move']],
    8:[true,true,true,true,90,true,null,null,'Сокол','Сокол',['create','learn']],
    9:[true,null,true,true,60,null,null,'Камера или смартфон',null,null,['create','learn']],
    10:[true,true,true,true,75,null,null,'Удобная обувь','Пресненский','Улица 1905 года',['move','learn']],
    11:[true,true,true,true,90,false,'Доплат нет; камера своя','Смартфон или камера, удобная обувь','Тверской','Тверская',['create','learn']],
    12:[true,true,true,true,60,true,'Без дополнительных расходов','Компьютер и интернет',null,null,['learn']],
    13:[true,true,true,true,90,true,'Без дополнительных расходов','Удобная одежда','Сокол','Сокол',['create','learn']],
    14:[true,true,true,true,120,true,'Материалы входят в стоимость','Ничего: набор выдаётся','Дорогомилово','Киевская',['create','learn']],
    15:[true,true,true,true,60,true,'Без дополнительных расходов','Спортивная одежда и сменная обувь','Фили-Давыдково','Славянский бульвар',['move','learn']],
    16:[true,true,true,true,120,false,'Продукты около 500 ₽, покупаются самостоятельно','Мука, дрожжи, молоко, масло, сахар, корица; духовка',null,null,['create','learn']],
    17:[true,true,true,true,60,true,'Без дополнительных расходов','Вода и удобная одежда','Аэропорт','Аэропорт',['create','learn']],
    18:[true,true,true,true,90,true,'Цветы и упаковка входят в стоимость','Ничего: инструменты выдаются','Пресненский','Улица 1905 года',['create','learn']],
    19:[true,true,true,true,90,false,'Свои бумага и карандаш','Бумага, карандаш, ластик и интернет',null,null,['create','learn']],
    20:[true,true,true,true,90,true,'Без дополнительных расходов','Ничего: доски предоставляются','Таганский','Таганская',['learn']]

  };
  const keys=['beginner','friend','solo','group','duration','materials','extra','bring','district','metro','interests'];
  function enrich(items){return items.map(a=>({...Object.fromEntries(keys.map((k,i)=>[k,examples[a.id]?.[i]??null])),walkMinutes:null,routeSource:null,...a,firstPrice:Number.isFinite(a.price)?a.price:null,specialPrice:null,cancellation:a.id > 10 ? "Демо-план можно удалить в любой момент; реальная запись не создаётся" : null,venue:a.venue || ({11:"Учебная фотопрогулка",12:"Демо-шахматный клуб онлайн",13:"Учебная театральная студия",14:"Демо-мастерская вышивки",15:"Учебный танцевальный зал",16:"Демо-кухня онлайн",17:"Учебная вокальная студия",18:"Демо-мастерская цветов",19:"Демо-урок рисования онлайн",20:"Учебный шахматный клуб"})[a.id],bookingUrl:null,demoSeats:a.id===20?0:1+(a.id%5),demo:true,interests:a.interests||examples[a.id]?.[10]||[]}));}
  function start(a){return Date.parse(`${a.date}T${a.time}:00+03:00`)}
  function future(a,now=Date.now()){return Number.isFinite(start(a))&&start(a)>=now;}
  function locations(items){return [...new Set(items.filter(a=>a.format==='Очно').flatMap(a=>[a.location,a.district,a.metro]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru'));}
  const normalize = value => String(value || '').toLocaleLowerCase('ru-RU').replace(/ё/g,'е').trim();
  const timePeriod = time => Number(time.split(':')[0]) < 12 ? 'morning' : Number(time.split(':')[0]) < 18 ? 'afternoon' : 'evening';
  function filter(items,f={},now=Date.now()){
    const words = normalize(f.query).split(/\s+/).filter(Boolean);
    return items.filter(a=>future(a,now)&&(!f.exactDate||a.date===f.exactDate)&&(!f.two||a.friend===true&&a.group===true&&a.demoSeats>=2)&&(!f.weekday||new Date(a.date).getUTCDay()===+f.weekday)&&(!f.walk||a.format==='Очно'&&(a.routeSource&&Number.isFinite(a.walkMinutes)&&a.walkMinutes>=0?a.walkMinutes<=+f.walk:f.walk==='unknown'))&&words.every(word=>normalize(`${a.title} ${a.description} ${a.category}`).includes(word))&&(!f.timePeriod||timePeriod(a.time)===f.timePeriod)&&(!f.weekendsOnly||[0,6].includes(new Date(a.date+'T12:00:00Z').getUTCDay()))&&(f.categories ? !f.categories.length||f.categories.includes(a.category) : !f.category||a.category===f.category)&&(!f.format||a.format===f.format)&&(!f.location||f.format==='Онлайн'||(a.format==='Очно'&&[a.location,a.district,a.metro].includes(f.location)))&&(!f.date||a.date>=f.date)&&Number.isFinite(a.firstPrice)&&a.firstPrice<=(f.maxPrice??Infinity)&&(!f.trialOnly||a.trial===true)&&(!f.friendOnly||a.friend===true));
  }
  function preference(a,q){return q.favorites?.includes(a.category)?1:0}
  function recommend(items,q,now=Date.now()){
    if(q.where==='near'&&!q.location)return [];
    const reason={create:'Можно создать что-то своими руками',move:'Подходит для активного отдыха',learn:'Поможет освоить новый навык',surprise:'Новое впечатление вне привычного выбора'};
    return filter(items,{maxPrice:q.maxPrice,friendOnly:q.company==='friend',format:q.where==='online'?'Онлайн':['center','near'].includes(q.where)?'Очно':'',location:q.where==='center'?'Центральный':q.where==='near'?q.location:''},now)
      .filter(a=>!q.booked?.includes(a.id)&&a.demoSeats!==0&&(!q.date||a.date===q.date)&&(q.company!=='solo'||a.solo===true)&&(q.company!=='group'||a.group===true)&&(q.interest==='surprise'||a.interests.includes(q.interest)))
      .sort((a,b)=>preference(b,q)-preference(a,q)||Number(b.beginner===true)-Number(a.beginner===true)||start(a)-start(b)||a.firstPrice-b.firstPrice||a.id-b.id).slice(0,3)
      .map(a=>({activity:a,reason:[preference(a,q)?"В избранном есть направление «"+a.category+"»":"",reason[q.interest],q.company==='friend'?'можно с другом':q.company==='solo'?'можно одному':q.company==='group'?'групповой формат':'',q.where==='online'?'онлайн':q.where==='center'?'в центре Москвы':q.where==='near'?`район или метро: ${q.location}`:'',Number.isFinite(q.maxPrice)?`в пределах ${q.maxPrice.toLocaleString('ru-RU')} ₽`:null,a.beginner===true?'подходит новичкам':null].filter(Boolean).join(' · ')}));
  }
  const art={'Творчество':'creative','Спорт':'sport','Танцы':'dance','Музыка':'music','Кулинария':'cooking','Языки':'language','Фотография':'photo','Шахматы':'chess','Театр':'theatre','Рукоделие':'craft','Флористика':'flowers'};
  const image=a=>`assets/goodok-${(a.id === 9 ? 'photo' : [8,19].includes(a.id) ? 'drawing' : art[a.category])||'creative'}.svg`;
  const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const yesNo=v=>v===true?'Да':v===false?'Нет':'Уточняется';
  const money=v=>Number.isFinite(v)?`${v.toLocaleString('ru-RU')} ₽`:'Уточняется';
  function badges(a){return `<div class="visit-badges"><span>${a.beginner===true?'Для новичков':a.beginner===false?'Нужен опыт':'Уровень: уточняется'}</span><span>${a.friend===true?'Можно с другом':a.friend===false?'Индивидуально':'Вдвоём: уточняется'}</span><span>${a.materials===true?'Материалы включены':a.materials===false?'Материалы отдельно':'Материалы: уточняются'}</span>${a.duration?`<span>${a.duration} мин</span>`:''}</div>`;}
  function detailFields(a){
    const fields=[['Стоимость первого посещения',money(a.firstPrice)],['Пробное занятие',yesNo(a.trial)],['Специальная цена первого посещения',yesNo(a.specialPrice)],['Подходит новичкам',yesNo(a.beginner)],['Можно с другом',yesNo(a.friend)],['Материалы и оборудование включены',yesNo(a.materials)],['Дополнительные расходы',a.extra??'Уточняются'],['Продолжительность',a.duration?`${a.duration} мин`:'Уточняется'],['Что взять с собой',a.bring??'Уточняется'],['Отмена или перенос',a.cancellation??'Уточняется'],['Формат',a.format],['Район / метро',a.format==='Онлайн'?'Не требуется':[a.district,a.metro].filter(Boolean).join(' / ')||'Уточняется'],['Адрес и контакт студии','Не указаны — учебный каталог']];
    return `<dl class="visit-fields">${fields.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
  }
  const memory=new Map();
  function read(key,fallback,validate){if(memory.has(key))return memory.get(key);try{const raw=localStorage.getItem(key);if(raw!==null){const v=JSON.parse(raw);if(validate(v))return v;}}catch{}return fallback;}
  function write(key,v){try{localStorage.setItem(key,JSON.stringify(v));memory.delete(key);return true;}catch{memory.set(key,v);return false;}}
  const statsKey=owner=>'goodok.product.stats.v1:'+encodeURIComponent(owner||'guest');
  const validStats=x=>x&&Number.isInteger(x.total)&&Number.isInteger(x.success)&&x.success>=0&&x.total>=x.success;
  const stats=owner=>read(statsKey(owner),{total:0,success:0},validStats);
  function track(owner,success){const s=stats(owner);return write(statsKey(owner),{total:s.total+1,success:s.success+(success===true?1:0)});}
  const resetStats=owner=>write(statsKey(owner),{total:0,success:0});
  const ratingKeys=['overall','beginner','teacher','atmosphere','value'];
  const ratingLabels=['Общая оценка','Подходит новичкам','Понятность объяснений','Атмосфера','Соответствие цены ожиданиям'];
  const validReview=r=>r&&Number.isInteger(r.activityId)&&typeof r.owner==='string'&&typeof r.comment==='string'&&r.comment.length<=600&&ratingKeys.every(k=>Number.isInteger(r[k])&&r[k]>=1&&r[k]<=5);
  const reviewKey='goodok.product.reviews.v1';
  let shared=null;const reviews=()=>shared??read(reviewKey,[],v=>Array.isArray(v)&&v.every(validReview));
  function saveReview(owner,activityId,values){
    const r={activityId,owner:owner||'guest',comment:String(values.comment||'').trim(),verified:false,createdAt:new Date().toISOString()};
    for(const k of ratingKeys)r[k]=Number(values[k]);
    if(!validReview(r))return {ok:false,persisted:false};
    return {ok:true,persisted:write(reviewKey,[...reviews().filter(x=>x.owner!==r.owner||x.activityId!==r.activityId),r])};
  }
  function reviewMarkup(a,owner){
    if(shared)owner='mine';
    const all=reviews().filter(r=>r.activityId===a.id),mine=all.find(r=>r.owner===(owner||'guest'));
    const avg=all.length?(all.reduce((s,r)=>s+r.overall,0)/all.length).toLocaleString('ru-RU',{maximumFractionDigits:1}):null;
    return `<section class="panel local-reviews"><h2>Отзывы и рейтинг</h2><p class="hint">${shared?'Общие отзывы · для изменения войдите в профиль':'Отзывы этого браузера'} · посещение не подтверждено.</p><p><strong>${avg?`${avg} / 5 · оценок: ${all.length}`:'Пока нет отзывов'}</strong></p>${all.map(r=>`<article class="local-review"><strong>${r.overall} / 5</strong><p>${escape(r.comment||'Без комментария')}</p><p class="hint">Посещение не подтверждено · ${ratingKeys.slice(1).map((k,i)=>`${ratingLabels[i+1]}: ${r[k]}/5`).join(' · ')}</p></article>`).join('')}${mine?'<button class="button secondary" id="removeReview">Удалить свой отзыв</button>':''}<form id="review-form" data-activity="${a.id}"><h3>${mine?'Изменить свой отзыв':'Оставить отзыв'}</h3>${ratingKeys.map((k,i)=>`<label>${ratingLabels[i]}<select name="${k}" required><option value="">Выберите оценку</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${mine?.[k]===n?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}<label>Комментарий<textarea name="comment" maxlength="600" rows="3">${escape(mine?.comment||'')}</textarea></label><button class="button primary" type="submit">Сохранить отзыв</button></form></section>`;
  }
  function related(items,activity,now=Date.now(),q={}) {
    const score = other => preference(other,q)*5+(other.category===activity.category?4:0)+(other.format===activity.format?1:0)+(Math.abs(other.firstPrice-activity.firstPrice)<=700?2:0);
    return filter(items,q,now).filter(a=>!q.booked?.includes(a.id)&&a.demoSeats!==0&&a.id!==activity.id&&future(a,now)&&score(a)>0).sort((a,b)=>score(b)-score(a)||a.id-b.id).slice(0,3);
  }
  const historyKey = owner => 'goodok.history.v1:'+encodeURIComponent(owner||'guest');
  const history = owner => read(historyKey(owner),[],v=>Array.isArray(v)&&v.every(Number.isInteger));
  const remember = (owner,id) => write(historyKey(owner),[id,...history(owner).filter(value=>value!==id)].slice(0,6));
  const clearHistory = owner => write(historyKey(owner),[]);
  return {setShared:rows=>shared=rows,remove:(owner,id)=>write(reviewKey,reviews().filter(r=>r.owner!==owner||r.activityId!==id)),related,history,remember,clearHistory,timePeriod,enrich,start,future,locations,filter,recommend,image,escape,yesNo,money,badges,detailFields,stats,track,resetStats,saveReview,reviews,reviewMarkup};
})();
if(typeof module==='object'&&module.exports)module.exports=GoodokProduct;
