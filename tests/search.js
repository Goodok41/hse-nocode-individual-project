// Run: node tests/search.js. Integration with a DOM/localStorage harness, not a browser.
const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
function harnessTests(app,product,profile,accounts){
 let count=0;const logs=[];function check(ok,msg){if(!ok)throw Error(msg);count++;logs.push(msg);}
 function harness(storage={},date="2026-12-06T15:00:00+03:00"){
  const elements=new Map();const callbacks={};const wcb={};
  class FixedDate extends Date{constructor(...a){super(...(a.length?a:[date]));}static now(){return Date.parse(date);}}
  const nodes=[];
  const doc={createElement(tag){
    const node={tag,checked:false,dataset:{},children:[],append(...items){this.children.push(...items)},
      replaceChildren(){this.children=[];this.textContent=""},setAttribute(k,v){this[k]=v},
      addEventListener(k,f){(this.events??={})[k]=f}};
    nodes.push(node);
    return node;
  },querySelectorAll(){return[]},querySelector(sel){if(!elements.has(sel))elements.set(sel,Object.assign(doc.createElement("div"),{type:sel.endsWith("-only")?"checkbox":"text",value:"",checked:false,hidden:false,innerHTML:"",textContent:"",options:[],addEventListener(k,f){(this.events??={})[k]=f},add(o){this.options.push(o)},reportValidity(){return true},reset(){for(const node of nodes)node.checked=false;for(const id of ["#category","#location","#format","#date","#max-price","#query","#time-period"])doc.querySelector(id).value="";for(const id of ["#trial-only","#friend-only","#weekends-only"])doc.querySelector(id).checked=false},classList:{add(){},remove(){}},focus(){},scrollIntoView(){}}));return elements.get(sel)},addEventListener(k,f){(callbacks[k]??=[]).push(f)}};
  const ls={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v)};
  const win={location:{hash:"#search",href:"http://localhost/"},addEventListener:(k,f)=>wcb[k]=f,setTimeout(){},scrollTo(){},confirm(){return true}};
  const api=new Function("Date","document","localStorage","window","Option",product+"\n"+app+`\nreturn {activities,GoodokProduct,state,applyProfile,changeActivity,submitSearch,showSurprise,renderPage,route,resultWord,upcomingActivities,isUpcoming,sortedResults,renderDetail,getResults:()=>currentResults,ownerKey,wait:()=>accountWrites};`)(FixedDate,doc,ls,win,function Option(t,v){this.text=t;this.value=v;});
  return {...api,doc,win,storage,el:id=>doc.querySelector("#"+id),search(f={}){doc.querySelector("#search-form").reset();for(const [k,v] of Object.entries(f)){if(k==="category"){
    for(const input of nodes.filter(n=>n.tag==="input"))input.checked=[v].flat().includes(input.value);
    continue;
   }
   const e=doc.querySelector("#"+k);if(typeof v==="boolean")e.checked=v;else e.value=String(v);}api.submitSearch({preventDefault(){}})},go(hash){win.location.hash="#"+hash;api.renderPage()},click(k,id){if(k==="booking"){api.changeActivity("bookings",id,true);return;}const ev={target:{closest:s=>s==="."+k+"-button"?{dataset:{id:String(id)}}:null},button:0};for(const f of callbacks.click??[])f(ev)},quiz(f){for(const [k,v] of Object.entries(f))doc.querySelector("#quiz-"+k).value=v;const el=doc.querySelector("#quiz-form");el.events.submit({preventDefault(){},currentTarget:el})}};
 }
 new Function(profile);new Function(accounts);
 const a=harness(),ids=()=>a.getResults().map(x=>x.id).join();check(a.activities.length===20&&a.activities.every(x=>a.isUpcoming(x)),"initial 20 future sessions");
 check(a.activities.find(x=>x.id===2).date==="2026-12-13","past same-day slot moved to next week");
 check([0,5,11,14,25].every(n=>a.resultWord(n)==="вариантов")&&a.resultWord(21)==="вариант"&&a.resultWord(22)==="варианта","Russian declension");
 a.search({category:"Спорт",format:"Очно",location:"Славянский бульвар","max-price":"1200","friend-only":true,"trial-only":true});check(ids()==="7","combined filters");
 a.go("activity-7");check(a.el("detail-title").textContent==="Йога для начинающих"&&a.el("detail-body").innerHTML.includes("Условия первого посещения"),"detail route and conditions");
 a.click("save",7);a.click("booking",7);check(a.state.saved.join()==="7"&&a.state.bookings.join()==="7","save and plan");
 a.click("booking",7);check(a.state.bookings.length===1,"no duplicate plans");
 a.go("search");check(ids()==="7"&&a.el("location").value==="Славянский бульвар","return retains filters");
 a.search({"max-price":0,category:"Спорт"});check(ids()===""&&a.el("results-grid").innerHTML.includes("изменить условия"),"empty result");
 const advice=a.el("recovery").children;
 check(advice[0].textContent==="Убрать ограничение по цене · 2 занятия","ranked price recovery");
 advice[0].events.click();check(ids()==="2,7","promised sports count");
 a.search({category:["Спорт","Шахматы"],format:"Очно"});
 check(ids()==="2,7,20","OR with shared format");
 a.el("active-filters").children[0].events.click();check(ids()==="20","remove one direction");
 a.el("active-filters").children[0].events.click();check(a.getResults().length===15,"remove last direction");
 a.search({query:"неттакогослова",date:"2099-12-01"});
 check(!a.el("recovery").children.length&&a.el("recovery").textContent.includes("несколько"),"two blockers");
 const empty=harness();empty.activities.length=0;empty.search();
 check(empty.el("recovery").textContent.includes("пока нет")&&!empty.el("recovery").children.length,"empty catalog");
 check(a.GoodokProduct.filter(a.activities,{category:"Спорт"},Date.parse("2026-12-06")).length===2,"legacy category");
 a.search({"max-price":0});check(ids()==="12","free only");
 a.search({format:"Онлайн",location:"Западный"});check(a.el("location").disabled&&!a.el("location").value,"online clears location");check(ids()==="3,9,12,16,19","online filter");
 a.search({"friend-only":true});check(a.getResults().every(x=>x.friend===true)&&!ids().split(",").includes("3"),"unknown friend excluded");
 a.search({date:"2026-02-30"});check(a.el("form-message").textContent.includes("дат"),"invalid date");
 a.search({"max-price":-1});check(a.el("form-message").textContent.includes("цен"),"invalid budget");
 let prev;for(let i=0;i<20;i++){a.showSurprise();check(a.getResults().length===1&&a.getResults()[0].id!==prev&&a.isUpcoming(a.getResults()[0]),"surprise "+(i+1));prev=a.getResults()[0].id;}
 a.el("back-to-results").events.click();check(a.getResults().every(x=>x.friend===true),"restore last filtered results");
 a.go("quiz");a.quiz({interest:"move",budget:"1500",company:"friend",where:"any",location:""});check(a.el("quiz-results").innerHTML.includes("Йога")&&a.el("quiz-results").innerHTML.includes("Почему подходит")&&!a.el("quiz-results").innerHTML.includes("Падел"),"quiz rules and explanation");
 a.quiz({interest:"move",budget:"1500",company:"friend",where:"near",location:"Тверская"});check(a.el("quiz-message").textContent.includes("Не нашли"),"quiz empty");
 a.go("workshops");check((a.el("collection-grid").innerHTML.match(/<article class="card"/g)||[]).length===4,"creative collection");
 a.go("trials");check((a.el("collection-grid").innerHTML.match(/<article class="card"/g)||[]).length===11,"trial collection");
 a.go("hot");const now=Date.parse("2026-12-06T15:00:00+03:00"),weekly=a.activities.filter(x=>a.GoodokProduct.start(x)>=now&&a.GoodokProduct.start(x)<now+7*86400000).map(x=>x.id).sort((a,b)=>a-b);const shown=[...a.el("collection-grid").innerHTML.matchAll(/<article class="card" data-id="(\d+)"/g)].map(m=>Number(m[1])).sort((a,b)=>a-b);check(weekly.length>0&&weekly.join()===shown.join(),"weekly collection exact 7-day window");
 const p=a.GoodokProduct;check(p.reviewMarkup(a.activities[0],"guest").includes("Пока нет отзывов"),"no fake ratings");
 check(!p.saveReview("guest",1,{overall:6,beginner:4,teacher:4,atmosphere:4,value:4}).ok,"invalid rating");
 check(p.saveReview("guest",1,{overall:4,beginner:4,teacher:4,atmosphere:4,value:4,comment:"<script>alert(1)</script>"}).ok,"review persisted");
 check(p.reviewMarkup(a.activities[0],"guest").includes("&lt;script&gt;")&&!p.reviewMarkup(a.activities[0],"guest").includes("<script>"),"review escaping");
 check(p.stats("guest").total>p.stats("guest").success&&p.stats("profile:a").total===0,"actual success metric and profile isolation");
 const b=harness(a.storage);check(b.state.saved.join()==="7"&&b.state.bookings.join()==="7"&&b.GoodokProduct.reviews().length===1,"reinitialization persists local data");
 b.click("cancel-booking",7);check(b.state.bookings.length===0&&b.state.saved.join()==="7","cancel preserves favorites");
 b.click("remove-saved",7);check(b.state.saved.length===0,"remove favorite");
 const c=harness({savedActivities:"{broken",bookedActivities:"null",searchCount:"bad"});check(c.state.saved.length===0&&c.state.bookings.length===0&&c.state.searches===0,"corrupt storage fallback");
 const d=harness({},"2027-03-01T13:00:00+03:00");check(d.activities.every(x=>d.isUpcoming(x))&&d.activities.length===20,"catalog survives beyond fixture");
 a.search({date:"2026-12-10"});check(a.getResults().every(x=>x.date>="2026-12-10"),"date lower bound");
 a.search({});a.el("sort-order").value="price-asc";check(a.sortedResults(a.getResults()).every((x,i,arr)=>!i||arr[i-1].price<=x.price),"sort ascending");
 a.el("sort-order").value="price-desc";check(a.sortedResults(a.getResults()).every((x,i,arr)=>!i||arr[i-1].price>=x.price),"sort descending");
 a.el("sort-order").value="date";check(a.sortedResults(a.getResults()).every((x,i,arr)=>!i||p.start(arr[i-1])<=p.start(x)),"sort date");
 a.el("reset-filters").events.click();check(!a.el("friend-only").checked&&a.el("format").value==="","reset filter controls");
 a.applyProfile({email:"a@example.test",saved:[2],bookings:[3],searches:5});check(a.state.saved.join()==="2"&&a.state.bookings.join()==="3"&&a.ownerKey()==="profile:a@example.test","switch profile state");
 a.applyProfile(null);check(a.state.saved.join()==="7"&&a.state.bookings.join()==="7","restore guest state");

 a.applyProfile(null);
 a.search({query:"  РИСОВАНИЕ  "});check(ids()==="8,19","keyword in title and description, case and whitespace");
 a.search({query:"рисование",format:"Онлайн",date:"2026-12-20","max-price":600,"time-period":"morning","weekends-only":true,"trial-only":true,"friend-only":true});check(ids()==="19","new and existing filters combined");
 a.search({query:"рисование","time-period":"evening"});check(ids()==="","keyword and time empty state");
 check(p.timePeriod("11:59")==="morning"&&p.timePeriod("12:00")==="afternoon"&&p.timePeriod("17:59")==="afternoon"&&p.timePeriod("18:00")==="evening","time period boundaries");
 a.search({"weekends-only":true});check(a.getResults().every(x=>[0,6].includes(new Date(x.date+"T12:00:00Z").getUTCDay())),"weekends based on session dates");
 const related=p.related(a.activities,a.activities[18]);check(related.length===3&&related.every(x=>x.id!==19),"related excludes current and limits count");
 for(const id of [1,2,3,4,5,6,7,1])a.go("activity-"+id);
 check(p.history("guest").join()==="1,7,6,5,4,3","recent unique newest first, limit six");
 const historyReload=harness(a.storage);check(historyReload.GoodokProduct.history("guest").join()==="1,7,6,5,4,3","history survives reload");
 check(p.history("profile:another").length===0,"history profile isolation");
 p.clearHistory("guest");check(harness(a.storage).GoodokProduct.history("guest").length===0,"history clearing persists");
 const snapshot=a.state.bookingDates[7].date;
 const future=harness(a.storage,"2027-03-01T13:00:00+03:00");check(future.state.bookingDates[7].date===snapshot&&future.activities.find(x=>x.id===7).date!==snapshot,"saved plan date never follows rolling catalog");
 const legacy=harness({bookedActivities:"[7]"});check(legacy.state.bookingDates[7].date==="2026-12-10"&&JSON.parse(legacy.storage.bookingDates)[7].date==="2026-12-10","legacy guest plan date captured once");
 a.go("activity-9999");check(a.el("detail-title").textContent==="Занятие не найдено","missing deep link");
 return {status:"PASS",count,logs};
}
const result=harnessTests(read('app.js'),read('goodok-product.js'),read('profile.js'),read('accounts.js'));console.log(`${result.status}: ${result.count} assertions`);for(const line of result.logs)console.log('PASS '+line);
