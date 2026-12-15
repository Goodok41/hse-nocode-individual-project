const activities = GoodokProduct.enrich([
  { id: 1, venue: "Гончарная мастерская", workshop: true, title: "Керамика для начинающих", category: "Творчество", location: "Центральный", format: "Очно", date: "2026-12-05", time: "12:00", price: 2400, trial: true, description: "Слепите первую чашку под руководством мастера." },
  { id: 2, surpriseReason: "В паделе мяч можно вернуть в игру после отскока от стены корта.", venue: "Падел-корт", title: "Падел: первое знакомство", category: "Спорт", location: "Западный", format: "Очно", date: "2026-12-06", time: "11:00", price: 1800, trial: true, description: "Групповая тренировка для тех, кто впервые держит ракетку." },
  { id: 3, venue: "Видеовстреча клуба", title: "Разговорный английский", category: "Языки", location: "Онлайн", format: "Онлайн", date: "2026-12-06", time: "19:00", price: 900, trial: false, description: "Практика речи в небольшой группе с преподавателем." },
  { id: 4, venue: "Студия современного танца", title: "Танцы: contemporary", category: "Танцы", location: "Северный", format: "Очно", date: "2026-12-07", time: "20:00", price: 1500, trial: true, description: "Мягкое занятие для знакомства с современной хореографией." },
  { id: 5, venue: "Гитарная студия", title: "Гитара с нуля", category: "Музыка", location: "Центральный", format: "Очно", date: "2026-12-08", time: "18:30", price: 2200, trial: false, description: "Освойте первые аккорды и сыграйте простую песню." },
  { id: 6, surpriseReason: "Здесь вы сами приготовите свежую пасту для своего ужина.", venue: "Кулинарная мастерская", workshop: true, title: "Паста своими руками", category: "Кулинария", location: "Центральный", format: "Очно", date: "2026-12-09", time: "19:00", price: 2900, trial: false, description: "Приготовьте свежую пасту и поужинайте результатом." },
  { id: 7, venue: "Зал йоги", title: "Йога для начинающих", category: "Спорт", location: "Западный", format: "Очно", date: "2026-12-10", time: "08:30", price: 1200, trial: true, description: "Спокойная практика для знакомства с основами йоги." },
  { id: 8, surpriseReason: "Попробуйте передать характер города несколькими акварельными штрихами.", venue: "Арт-мастерская", workshop: true, title: "Акварельный скетчинг", category: "Творчество", location: "Северный", format: "Очно", date: "2026-12-11", time: "15:00", price: 1700, trial: true, description: "Рисование: создайте городской скетч акварелью с преподавателем." },
  { id: 9, venue: "Онлайн-фотошкола", workshop: true, title: "Основы фотографии", category: "Творчество", location: "Онлайн", format: "Онлайн", date: "2026-12-12", time: "13:00", price: 1300, trial: false, description: "Разберитесь с композицией и настройками камеры." },
  { id: 10, surpriseReason: "За одно занятие вы попробуете два танца — сальсу и бачату.", venue: "Танцевальный зал", title: "Социальные латиноамериканские танцы", category: "Танцы", location: "Центральный", format: "Очно", date: "2026-12-13", time: "17:00", price: 1600, trial: true, description: "Первый шаг в salsa и bachata в дружелюбной группе." },
  { id: 11, title: "Фотопрогулка: город в кадре", category: "Фотография", location: "Центральный", format: "Очно", date: "2026-12-19", time: "10:00", price: 1400, trial: true, description: "Учимся замечать свет и композицию. Подойдёт камера смартфона." },
  { id: 12, title: "Шахматы: первая партия", category: "Шахматы", location: "Онлайн", format: "Онлайн", date: "2026-12-20", time: "11:00", price: 0, trial: true, description: "Правила, простые тактики и первая учебная партия для новичков." },
  { id: 13, title: "Театральная импровизация", category: "Театр", location: "Северный", format: "Очно", date: "2026-12-21", time: "19:00", price: 1900, trial: false, description: "Упражнения на внимание, сценическую речь и свободное общение." },
  { id: 14, title: "Вышивка: ботанические мотивы", category: "Рукоделие", location: "Западный", format: "Очно", date: "2026-12-19", time: "14:00", price: 1100, trial: false, description: "Освойте базовые стежки и создайте маленькую вышивку. Материалы включены." },
  { id: 15, title: "Танцы: основы хип-хопа", category: "Танцы", location: "Западный", format: "Очно", date: "2026-12-22", time: "18:00", price: 800, trial: true, description: "Ритм, базовые движения и короткая связка для начинающих." },
  { id: 16, title: "Домашняя выпечка: булочки с корицей", category: "Кулинария", location: "Онлайн", format: "Онлайн", date: "2026-12-20", time: "15:00", price: 700, trial: false, description: "Замесите тесто и испеките ароматные булочки на своей кухне. Продукты приобретаются отдельно." },
  { id: 17, title: "Вокал: знакомство со своим голосом", category: "Музыка", location: "Северный", format: "Очно", date: "2026-12-23", time: "18:30", price: 1600, trial: true, description: "Дыхание, мягкая распевка и первые вокальные упражнения без опыта." },
  { id: 18, title: "Флористика: сезонный букет", category: "Флористика", location: "Центральный", format: "Очно", date: "2026-12-26", time: "12:00", price: 3200, trial: false, description: "Соберите букет и узнайте основы сочетания цветов. Материалы включены." },
  { id: 19, title: "Рисование карандашом с нуля", category: "Творчество", location: "Онлайн", format: "Онлайн", date: "2026-12-26", time: "09:00", price: 600, trial: true, description: "Линия, форма и светотень: нарисуйте свой первый натюрморт. Нужны бумага и карандаш." },
  { id: 20, title: "Шахматы: тактика для начинающих", category: "Шахматы", location: "Центральный", format: "Очно", date: "2026-12-27", time: "16:00", price: 950, trial: false, description: "Разберите двойной удар, связку и короткие комбинации за игровой доской." },
  ...extraActivities,
]);

function readStoredValue(key, fallback, validate) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    return validate(value) ? value : fallback;
  } catch {
    return fallback;
  }
}
function validActivityIds(value) {
  return Array.isArray(value) && value.every((id) => Number.isInteger(id) && activities.some((activity) => activity.id === id));
}
// Weekly recurring educational templates; never a confirmed studio timetable.
const DEMO_WEEK = 7 * 86400000;
const demoAnchors = new Map(activities.map(a=>[a.id,a.date]));
const moscowDay = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Moscow",year:"numeric",month:"2-digit",day:"2-digit"});
function getTodayISO(now = Date.now()) {
  const p = Object.fromEntries(moscowDay.formatToParts(new Date(now)).map(x=>[x.type,x.value]));
  return p.year+"-"+p.month+"-"+p.day;
}
function startMs(a) { return Date.parse(a.date+"T"+a.time+":00+03:00"); }
function isUpcoming(a, now=Date.now()) { return Number.isFinite(startMs(a)) && startMs(a)>=now; }
function nextDemoDate(anchor,time,now=Date.now()) {
  const start=Date.parse(anchor+"T"+time+":00+03:00");
  if(!Number.isFinite(start)||!Number.isFinite(now))return null;
  return getTodayISO(start+Math.max(0,Math.ceil((now-start)/DEMO_WEEK))*DEMO_WEEK);
}
function upcomingActivities(now=Date.now()) {
  for(const a of activities)a.date=nextDemoDate(demoAnchors.get(a.id),a.time,now);
  return activities.filter(a=>isUpcoming(a,now));
}
function isValidISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
function guestState() {
  return {
    saved: readStoredValue("savedActivities", [], validActivityIds),
    bookings: readStoredValue("bookedActivities", [], validActivityIds),
    bookingDates: readStoredValue("bookingDates", {}, value => value && typeof value === "object" && !Array.isArray(value)),
    searches: readStoredValue("searchCount", 0, (value) => Number.isInteger(value) && value >= 0)
  };
}
const state = guestState();
let activeProfile = null;
let accountLoading = false;
let sessionRestored = false;
function applyProfile(profile) {
  window.refreshShared?.();
  activeProfile = profile;
  sessionRestored = true;
  const {saved, bookings, searches, bookingDates} = profile || guestState();
  Object.assign(state, {saved, bookings, searches, bookingDates: bookingDates || {}});
  selectedPlanDay = "";
  restoreBookingDates();
  migrateProfileDates();
  if (route() === "bookings") focusPlanMonth();
  const viewedId = detailId(route());
  if (viewedId !== null) recordView(viewedId);
  renderCollections();
}

const $ = (selector) => document.querySelector(selector);
const resultsGrid = $("#results-grid");
const savedGrid = $("#saved-grid");

function renderHeroStats() {
  $("#hero-copy").textContent = "Открой новые занятия в Москве. Сравни цены, условия первого посещения и выбери, куда отправиться — одному или с друзьями.";
}
function formatDate(value) {
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function interval(a) {
  if(!a.duration) return a.time;
  const [h,m]=a.time.split(':').map(Number), end=h*60+m+a.duration;
  return a.time+'–'+String(Math.floor(end/60)%24).padStart(2,'0')+':'+String(end%60).padStart(2,'0');
}
function photoBlock(a,detail){
  const key=photoIndex[a.id-1], src=goodokSources[a.sourceId];
  if(detail && window.gallery)return window.gallery(a);const pictures=detail && a.id===2?[key,"38:3","38:2"]:[key];
  const images=pictures.map((k,i)=>{
    const [thumb,original,page]=photoUrls[k];
    const label=a.id===2?["Падел на корте","Игроки на корте","Турнир по паделу"][i]:a.title;
    const img=`<img class="activity-art" src="${thumb}" data-original="${original}" data-backup="${GoodokProduct.image(a)}" alt="${GoodokProduct.escape(label)}" referrerpolicy="no-referrer" loading="lazy" decoding="async" width="500" height="300">`;
    return detail?`<a href="${page}" target="_blank" rel="noopener noreferrer" aria-label="Фото на Wikimedia Commons · ${GoodokProduct.escape(label)}">${img}</a>`:img;
  }).join('');
  return `<div class="goodok-pictures">${images}</div>`+(detail?`<div class="photo-credit">Тематические фото · Wikimedia Commons, CC0. Место проведения может отличаться.${src?`<br>Пример программы · <a target="_blank" rel="noopener noreferrer" href="${src[1]}">${GoodokProduct.escape(src[0])} ↗</a>. Цена, время и место в Goodok учебные.`:''}</div>`:'');
}
document.addEventListener("error", event=>{
 const img=event.target;
 if(!img?.dataset?.backup)return;
 if(img.dataset.original && img.src!==img.dataset.original){
  img.src=img.dataset.original;delete img.dataset.original;
 }else{img.src=img.dataset.backup;delete img.dataset.backup;}
},true);
function card(activity, detailed = false, planned = false) {
  const schedule = state.bookingDates[activity.id];
  const usePlanDate = planned === true || detailed === true;
  if (usePlanDate && state.bookings.includes(activity.id) && validSchedule(schedule)) activity = {...activity, ...schedule};
  const isSaved = state.saved.includes(activity.id);
  const isBooked = state.bookings.includes(activity.id);
  const past = !isUpcoming(activity);
  return `<article class="card" data-id="${activity.id}">
    ${detailed === true ? "" : `<button class="button secondary share-button card-more" data-id="${activity.id}" type="button" aria-label="Действия с занятием: ${activity.title}" aria-haspopup="dialog">⋯</button>`}
    ${photoBlock(activity,detailed===true)}
    <span class="card-tag">${activity.category} · Учебный пример</span>
    <h3>${activity.title}</h3>
    <div class="tools"><button data-pick="${activity.id}">Сравнить</button> <span data-stars="${activity.id}"></span></div><p>${activity.description}</p>
    ${GoodokProduct.badges(activity)}
    <div class="card-meta">
      <span class="venue">${activity.venue} · ${activity.format === "Онлайн" ? "онлайн" : [activity.district || activity.location, activity.metro ? "м. " + activity.metro : ""].filter(Boolean).join(" · ")}</span>
      <time datetime="${activity.date}T${activity.time}:00+03:00">${formatDate(activity.date)} · ${interval(activity)} мск</time>
      ${isBooked && validSchedule(schedule) ? `<span class="hint">${usePlanDate ? 'Дата сохранена в ваших планах' : `В ваших планах: ${formatDate(schedule.date)} · ${schedule.time} мск`}</span>` : ""}
      ${isBooked&&usePlanDate?costText(activity,schedule?.people||1):""}
      ${activity.trial ? '<span class="trial">Пробное занятие</span>' : ""}
    </div>
    <div class="card-footer">
      <span class="price">${GoodokProduct.money(activity.firstPrice)}<small>первое посещение</small></span>
      <div class="card-actions">
        ${detailed === true ? `<button class="button secondary share-button" data-id="${activity.id}" type="button" aria-haspopup="dialog">Поделиться</button>` : ""}
        ${detailed === true ? "" : `<a class="button secondary detail-link" href="#activity-${activity.id}">Подробнее</a>`}
        <button class="button ${isSaved ? "secondary remove-saved-button" : "primary save-button"}" data-id="${activity.id}" type="button">${isSaved ? "Удалить из избранного" : "Сохранить"}</button>
        <button class="button ${isBooked ? "secondary cancel-booking-button" : "outline booking-button"}" data-id="${activity.id}" type="button" data-date="${activity.date}" data-time="${activity.time}" ${(past||!activity.demoSeats) && !isBooked ? "disabled" : ""}>${isBooked ? "Удалить из планов" : past ? "Занятие прошло" : "Записаться"}</button>
      </div>
    </div>
  </article>`;
}

function byDate(a, b) {
  return `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`);
}

function sortedResults(items) {
  const order = $("#sort-order").value;
  return [...items].sort((a, b) => {
    if (order === "price-asc") return a.price - b.price || byDate(a, b);
    if (order === "price-desc") return b.price - a.price || byDate(a, b);
    if (order === "date") return byDate(a, b);
    return 0;
  });
}

function resultWord(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return "вариантов";
  if (last === 1) return "вариант";
  if (last >= 2 && last <= 4) return "варианта";
  return "вариантов";
}
let visibleCount=12;
$("#more-activities").addEventListener("click",()=>{
 const old=visibleCount;
 visibleCount+=12;
 renderResults(currentResults);
 resultsGrid.children[old]?.querySelector?.(".detail-link")?.focus({preventScroll:true});
});
function renderResults(items) {
  const more=$("#more-activities");
  more.hidden=items.length<=visibleCount;
  more.textContent="Показать ещё "+Math.max(0,Math.min(12,items.length-visibleCount))+" · "+Math.min(visibleCount,items.length)+" из "+items.length;

  const count = `${items.length} ${resultWord(items.length)}`;
  $("#search-catalog-count").textContent = showingSurprise ? "Идея из каталога" : count;
  $("#result-count").textContent = count;
  let emptyMessage = "Подходящих занятий нет. Попробуйте изменить условия поиска или нажмите «Удиви меня».";
  if (!items.length && !upcomingActivities().length) emptyMessage = "В учебном расписании пока нет предстоящих занятий.";
  resultsGrid.innerHTML = items.length ? sortedResults(items).slice(0,visibleCount).map(card).join("") : `<div class="empty">${emptyMessage}</div>`;
}

function renderSaved() {
  const items = activities.filter((activity) => state.saved.includes(activity.id));
  savedGrid.innerHTML = items.length ? items.map(card).join("") : '<div class="empty">Вы ещё ничего не сохранили. Найдите занятие, которое захотите попробовать.</div>';
}

function renderBookings() {
  closeCalendarPreview();
  renderCalendar();
  const items = activities.filter(activity => state.bookings.includes(activity.id))
    .map(activity => ({...activity, ...state.bookingDates[activity.id]}))
    .filter(activity => !selectedPlanDay || activity.date === selectedPlanDay).sort((a,b)=>Number(isUpcoming(b))-Number(isUpcoming(a))||byDate(a,b));
  $("#selected-plan-day").textContent = selectedPlanDay ? `Занятия на ${formatDate(selectedPlanDay)}` : "Все мои занятия";
  $("#bookings-grid").innerHTML = items.length ? items.map(activity=>card(activity,false,true)).join("") : `<div class="empty">${selectedPlanDay ? 'На этот день занятий нет. Выберите другую дату или покажите все планы.' : 'У вас пока нет планов. Найдите интересное занятие и нажмите «Записаться».'}</div>`;
}

function renderCollections() {
  renderResults(currentResults);
  renderSaved();
  renderBookings();
  renderRecent();
  renderMetrics();
  if (Object.hasOwn(collections,route())) renderCollection();
  if (detailId(route()) !== null) renderDetail(detailId(route()));
  if (route() === "quiz" && quizParameters) {quizMatches=GoodokProduct.recommend(upcomingActivities(),{...quizParameters,...preferences()});renderQuizResults();}
}

function renderMetrics() {
  const savedCount = state.saved.length;
  const bookingCount = state.bookings.length;
  const byCategory = activities.reduce((acc, activity) => {
    if (state.saved.includes(activity.id)) acc[activity.category] = (acc[activity.category] || 0) + 1;
    return acc;
  }, {});
  const entries = Object.entries(byCategory).sort((a,b)=>b[1]-a[1]);
  const popular = entries.length ? entries.filter(e=>e[1]===entries[0][1]).map(e=>e[0]).join(", ") : "—";
  const prices = activities.map(a=>a.firstPrice).filter(Number.isFinite);
  const averagePrice = prices.length ? Math.round(prices.reduce((a,b)=>a+b,0)/prices.length) : null;
  const savesPerSearch = state.searches ? (savedCount / state.searches).toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2}) : "—";
  const tracked = GoodokProduct.stats(ownerKey());
  const successRate = tracked.total ? (100*tracked.success/tracked.total).toLocaleString("ru-RU",{maximumFractionDigits:1})+"% ("+tracked.success+"/"+tracked.total+")" : "—";
  const metrics = [[activities.length,"Занятий в учебном каталоге"],[state.searches,"Поисковых действий"],[savedCount,"Сейчас в избранном"],[bookingCount,"Сейчас в планах"],[successRate,"Результативные поисковые действия (с обновления, в этом браузере)"],[savesPerSearch,"Сохранений на поисковое действие (отношение)"],[popular,"Популярные направления по избранному"],[GoodokProduct.money(averagePrice),"Средняя стоимость первого посещения"]];
  $("#metrics-grid").innerHTML = metrics.map(([value, label]) => `<div class="metric"><div class="metric-value">${value}</div><div class="metric-label">${label}</div></div>`).join("");
}

function persist() {
  localStorage.setItem("savedActivities", JSON.stringify(state.saved));
  localStorage.setItem("bookedActivities", JSON.stringify(state.bookings));
  localStorage.setItem("bookingDates", JSON.stringify(state.bookingDates));
  localStorage.setItem("searchCount", String(state.searches));
}

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  window.setTimeout(() => element.classList.remove("show"), 2400);
}

let accountWrites = Promise.resolve();
function changeActivity(kind, id, add, success, chosenSchedule) {
  const activity = activities.find(a => a.id === id);
  const schedule = kind === "bookings" && add ? (chosenSchedule || (activity && {date:activity.date, time:activity.time})) : null;
  if (kind === "bookings" && add && !validSchedule(schedule)) return;
  if (accountLoading) { toast("Загружаем профиль. Повторите действие через секунду."); return; }
  if (activeProfile) {
    const owner = activeProfile.email;
    accountWrites = accountWrites.then(async () => {
      if (activeProfile?.email !== owner) return;
      const profile = await window.goodokAccounts.request("activity", {owner,kind,id,add,schedule});
      if (activeProfile?.email !== owner) return;
      Object.assign(state, {saved:profile.saved, bookings:profile.bookings, searches:profile.searches, bookingDates:profile.bookingDates || {}});
      restoreBookingDates();
      if (kind === "search") GoodokProduct.track(ownerKey(),add);
      if (kind === "reset") GoodokProduct.resetStats(ownerKey());
      renderCollections();
      if (success) toast(success);
    }).catch(error => toast(error.message || "Не удалось сохранить действие."));
    return;
  }
  if (kind === "reset") Object.assign(state, {saved:[], bookings:[], searches:0, bookingDates:{}});
  else if (kind === "search") state.searches++;
  else if (add && !state[kind].includes(id)) state[kind].push(id);
  else if (!add) state[kind] = state[kind].filter(value => value !== id);
  if (kind === "bookings") {
    if (add && !validSchedule(state.bookingDates[id])) state.bookingDates[id] = {...schedule};
    if (!add) delete state.bookingDates[id];
  }
  try {
    persist();
  } catch (error) {
    if (error.name !== "SecurityError" && error.name !== "QuotaExceededError") throw error;
    if (success) success += ". Данные доступны до перезагрузки страницы.";
  }
  if (kind === "search") GoodokProduct.track(ownerKey(),add);
  if (kind === "reset") GoodokProduct.resetStats(ownerKey());
  renderCollections();
  if (success) toast(success);
}

let lastSearchResults = upcomingActivities();
let currentResults = lastSearchResults;
const searchForm = $("#search-form");
let showingSurprise = false;
const formMessage = $("#form-message");
const seenSuggestions = new Set();
let lastSuggestionId = null;

function setResults(items, suggestion = null) {
  currentResults = items;
  showingSurprise = Boolean(suggestion);
  $("#results-title").textContent = showingSurprise ? "Идея из всего каталога" : "Подходящие занятия";
  $("#surprise-note").textContent = suggestion?.surpriseReason || "";
  $("#surprise-note").hidden = !showingSurprise;
  $("#surprise-actions").hidden = !showingSurprise;
  $("#sort-controls").hidden = showingSurprise;
  renderResults(items);
  if (showingSurprise) updateCatalog();
}

const directions = [];
const fields = [
  ["categories", "направления"],["walk","пешком"],["weekday","день"],["two","два места"], ["format", "формат"], ["location", "местоположение"],
  ["date", "дату начала"], ["maxPrice", "ограничение по цене"], ["query", "ключевое слово"],
  ["timePeriod", "время дня"], ["trialOnly", "условие «Только пробные»"],
  ["weekendsOnly", "условие «Только выходные»"], ["friendOnly", "условие «Можно с другом»"]
];
const fieldControl = key => $("#" + key.replace(/[A-Z]/g, c => "-" + c.toLowerCase()));
let appliedFilters;

function readFilters() {
  syncFormat();
  const values = {categories: directions.filter(input => input.checked).map(input => input.value)};
  for (const [key] of fields.slice(1)) {
    const control = fieldControl(key);
    values[key] = control.type === "checkbox" ? control.checked : control.value.trim();
  }
  const price = $("#max-price");
  values.maxPrice = price.value === "" ? Infinity : Number(price.value);
  const {date, maxPrice, location, format} = values;
  let error = "";
  if (price.validity?.badInput || (price.value !== "" && (!Number.isFinite(maxPrice) || maxPrice < 0))) {
    error = "Введите корректную максимальную цену — ноль или больше.";
  } else if ($("#date").validity?.badInput || (date && !isValidISODate(date))) {
    error = "Проверьте фильтры. Укажите полную дату.";
  } else if ((location && !GoodokProduct.locations(activities).includes(location)) || (format && !["Очно","Онлайн"].includes(format))) {
    error = "Проверьте формат и район.";
  }
  return {values, error};
}

function removeButton(key, label, name, category) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-label", name);
  button.dataset.track = (label === name ? "Подсказка " : "Фильтр ") + name.split(" · ")[0];
  button.addEventListener("click", () => {
    if (key === "categories") {
      for (const input of directions) if (!category || input.value === category) input.checked = false;
    } else {
      const control = fieldControl(key);
      if (control.type === "checkbox") control.checked = false;
      else control.value = "";
    }
    updateCatalog(true);
    $("#search-form button[type=submit]").focus({preventScroll:true});
  });
  return button;
}

function lessonCount(n) {
  const end = n % 10;
  const word = n % 100 >= 11 && n % 100 <= 14 ? "занятий" :
    end === 1 ? "занятие" : end >= 2 && end <= 4 ? "занятия" : "занятий";
  return n + " " + word;
}

function showRecovery(items, now, values, active) {
  const box = $("#recovery");
  if (!items.length) {
    box.textContent = "Предстоящих занятий пока нет.";
    return;
  }
  const options = active.map(([key, name]) => {
    const count = GoodokProduct.filter(items, {...values, [key]: undefined}, now).length;
    return {key, name, count};
  }).filter(option => option.count).sort((a,b) => b.count - a.count);
  box.textContent = "По этим условиям занятий нет. " + (options.length ?
    "Можно снять одно условие." : "Измените несколько условий или нажмите «Сбросить фильтры».");
  for (const {key, name, count} of options.slice(0,3)) {
    const label = "Убрать " + name + " · " + lessonCount(count);
    box.append(removeButton(key, label, label));
  }
}

function updateCatalog(apply = false, scroll = false, track = true) {
  const {values, error} = readFilters();
  const forecast = $("#forecast");
  const chips = $("#active-filters");
  chips.replaceChildren();
  $("#recovery").replaceChildren();
  formMessage.textContent = error;
  const active = fields.filter(([key]) => key === "categories" ? values.categories.length :
    key === "maxPrice" ? Number.isFinite(values.maxPrice) : values[key]);
  for (const [key, name] of active) {
    if (key === "categories") {
      for (const value of values.categories) chips.append(removeButton(key, value + " ×", "Убрать " + value, value));
      continue;
    }
    const value = values[key];
    const label = {walk:$("#walk").selectedOptions?.[0]?.text,weekday:$("#weekday").selectedOptions?.[0]?.text,two:"Два места",maxPrice:"До " + value + " ₽", date:"С " + value, query:"Поиск «" + value + "»",
      timePeriod:$("#time-period").selectedOptions?.[0]?.text, trialOnly:"Пробные",
      weekendsOnly:"Выходные", friendOnly:"С другом"}[key] || value;
    chips.append(removeButton(key, label + " ×", "Убрать " + name));
  }
  if (error) {
    forecast.textContent = "Исправьте ошибку и нажмите «Найти занятия».";
    return;
  }
  const now = Date.now();
  const items = upcomingActivities(now);
  const matches = GoodokProduct.filter(items, values, now);
  const signature = JSON.stringify(values);
  window.recordCatalogCount?.(matches.length,apply);
  if (apply) {
    visibleCount=12;
    appliedFilters = signature;
    lastSearchResults = matches;
    setResults(matches);
    if (track) changeActivity("search", null, matches.length > 0);
  }
  const pending = showingSurprise || appliedFilters !== signature;
  forecast.textContent = "По форме подходит " + lessonCount(matches.length) +
    (pending ? ". Нажмите «Найти занятия»." : "");
  if (!pending && !matches.length) showRecovery(items, now, values, active);
  if (scroll && matches.length) goToResults();
}

function submitSearch(event) {
  event.preventDefault();
  updateCatalog(true, true);
}

function goToResults() {
  $("#results-title").focus({preventScroll: true});
  $("#results").scrollIntoView({behavior: "smooth", block: "start"});
}

function showSurprise() {
  const future = upcomingActivities();
  const ideas = future.filter(a=>a.surpriseReason);
  const pool = ideas.length ? ideas : future;
  let choices = pool.filter(a=>!seenSuggestions.has(a.id));
  if(!choices.length){seenSuggestions.clear();choices=pool.filter(a=>a.id!==lastSuggestionId||pool.length===1);}
  if(!choices.length){setResults([],{surpriseReason:"Предстоящих идей пока нет."});$("#next-surprise").hidden=true;goToResults();changeActivity("search",null,false);return;}
  const selected=choices[Math.floor(Math.random()*choices.length)];
  seenSuggestions.add(selected.id);lastSuggestionId=selected.id;
  setResults([selected],{surpriseReason:selected.surpriseReason||selected.description});
  $("#next-surprise").hidden=pool.length===1;
  goToResults();changeActivity("search",null,true);
}

// Render the local catalog even when an embedded preview disallows native form submission.
$("#search-form button[type=submit]").addEventListener("click", submitSearch);
searchForm.addEventListener("submit", submitSearch);
searchForm.addEventListener("input", () => updateCatalog());
searchForm.addEventListener("change", event => {
  // Не удаляем кнопку под указателем при потере фокуса текстовым полем.
  if (event.target.tagName === "SELECT" || event.target.type === "date") updateCatalog();
});
$("#max-price").addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    if (!event.repeat) updateCatalog(true);
  }
});
$("#surprise-button").addEventListener("click", showSurprise);
$("#next-surprise").addEventListener("click", showSurprise);
$("#back-to-results").addEventListener("click", () => {
  setResults(lastSearchResults);
  updateCatalog();
  goToResults();
});
$("#reset-filters").addEventListener("click", () => {
  searchForm.reset();
  updateCatalog(true, false, false);
});
$("#sort-order").addEventListener("change", () => renderResults(currentResults));

document.addEventListener("click", (event) => {
  const button = event.target.closest(".save-button");
  if (button) changeActivity("saved", Number(button.dataset.id), true, "Занятие сохранено");
  const bookingButton = event.target.closest(".booking-button");
  if (bookingButton) openBookingForm(Number(bookingButton.dataset.id), bookingButton);
  const removeButton = event.target.closest(".remove-saved-button");
  if (removeButton) changeActivity("saved", Number(removeButton.dataset.id), false, "Занятие удалено из избранного");
  const cancelButton = event.target.closest(".cancel-booking-button");
  if (cancelButton) changeActivity("bookings", Number(cancelButton.dataset.id), false, "Занятие удалено из планов");
});

$("#reset-metrics").addEventListener("click", () => { if (window.confirm("Очистить избранное, личные планы и метрики текущего профиля?")) changeActivity("reset", null, false, "Списки и метрики сброшены"); });

// The source catalog is a dated educational fixture. Use its explicit Moscow demo clock.
// The weekly window follows the current Moscow clock.
const collections = {
  workshops: {title:"Творческие хобби", note:"Занятия из направления «Творчество».", items:() => upcomingActivities().filter(a => a.category === "Творчество")},
  trials: {title:"Попробовать впервые", note:"Предстоящие пробные занятия. Условия и цены — учебные.", items:() => upcomingActivities().filter(a => a.trial)},
  hot: {title:"Чем заняться на этой неделе", note:"Ближайшие учебные занятия в течение семи дней по московскому времени.", items:() => {const now=Date.now();return upcomingActivities(now).filter(a=>startMs(a)<now+DEMO_WEEK).sort(byDate);}}
};
let categoryFilter = "";
const route = () => window.location.hash.slice(1) || "top";
function renderCollection() {
  const collection = collections[route()];
  if (!collection) return;
  const items = collection.items();
  const categories = ["", ...new Set(items.map(a => a.category))];
  $("#collection-title").textContent = collection.title;
  $("#collection-note").textContent = collection.note;
  $("#collection-filters").innerHTML = categories.map(name =>
    `<button type="button" data-category="${name}" aria-pressed="${name === categoryFilter}">${name || "Все направления"}</button>`
  ).join("");
  const filtered = items.filter(a => !categoryFilter || a.category === categoryFilter);
  $("#collection-grid").innerHTML = filtered.length ? filtered.map(card).join("") : '<div class="empty">В этой подборке пока нет предстоящих занятий.</div>';
}
$("#collection-filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  categoryFilter = button.dataset.category;
  renderCollection();
  $("#collection-filters [aria-pressed=true]").focus();
});

const pages = {top:["home","how-it-works","recent"], "how-it-works":["how-it-works"], search:["search","results","recent"], results:["search","results","recent"],
  saved:["saved"], bookings:["bookings"], metrics:["metrics"], account:["account"], quiz:["quiz"], detail:["activity-detail"]};
Object.keys(collections).forEach(key => { pages[key] = ["collection"]; });
const pageTitles = {top:"твоё место для хобби","how-it-works":"Как это работает",search:"Каталог",results:"Каталог",saved:"Избранное",bookings:"Мои планы",metrics:"Метрики",account:"Личный кабинет",quiz:"Какое хобби мне подойдёт?"};
function renderPage(event) {
  closeCalendarPreview();
  closeShareMenu(false);
  const key = route();
  if (key === "main-content") return;
  const id = detailId(key);
  const visible = id !== null ? pages.detail : Object.hasOwn(pages,key) ? pages[key] : pages.top;
  for (const sectionId of new Set(Object.values(pages).flat())) $("#" + sectionId).hidden = !visible.includes(sectionId);
  upcomingActivities();
  if (Object.hasOwn(collections,key)) {
    if (lastCollectionRoute !== key) categoryFilter = "";
    lastCollectionRoute = key;
    renderCollection();
  }
  if (id !== null) { if (sessionRestored && !accountLoading) recordView(id); renderDetail(id); }
  if (key === "quiz" && quizParameters) {quizMatches=GoodokProduct.recommend(upcomingActivities(),{...quizParameters,...preferences()});renderQuizResults();}
  if (key === "search" || key === "results") renderResults(currentResults.filter(a=>isUpcoming(a)));
  if (key === "saved") renderSaved();
  if (key === "top" || key === "search" || key === "results") renderRecent();
  if (key === "bookings") { if (lastPageRoute !== "bookings") focusPlanMonth(); renderBookings(); }
  lastPageRoute = key;
  document.title = "Goodok — " + (id !== null ? (activities.find(a=>a.id===id)?.title || "Занятие") : pageTitles[key] || collections[key]?.title || pageTitles.top);
  document.querySelectorAll(".site-header a").forEach(a => {
    if (a.hash === "#" + key) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  if (event) $("#main-content").focus({preventScroll:true});
  if (key === "results") $("#results").scrollIntoView();
  else window.scrollTo({top:0,behavior:"instant"});
}
$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#main-content").focus();
});
// Fragment links in an inline preview otherwise resolve against the embedding page.
if (window.location.href?.startsWith("about:srcdoc")) {
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    window.location.hash = link.hash;
  });
}
window.addEventListener("hashchange", renderPage);

let lastPageRoute="", detailsBack="search",lastCollectionRoute="",quizMatches=null,quizParameters=null;
const ownerKey=()=>activeProfile?"profile:"+activeProfile.email:"guest";
function detailId(key){const m=/^activity-(\d+)$/.exec(key);return m?Number(m[1]):null;}
function preferences(){return {booked:state.bookings,favorites:activities.filter(a=>state.saved.includes(a.id)).map(a=>a.category)}}
function relatedFilters(){
  if(detailsBack!=="quiz" || !quizParameters)return {...readFilters().values,...preferences()};
  const {date,maxPrice,where,location}=quizParameters;
  return {...preferences(),exactDate:date,maxPrice,format:where==="online"?"Онлайн":["center","near"].includes(where)?"Очно":"",
    location:where==="near"?location:where==="center"?"Центральный":""};
}
function renderDetail(id) {
  const a=activities.find(x=>x.id===id);
  $("#detail-back").href="#"+detailsBack;
  $("#detail-title").textContent=a?.title||"Занятие не найдено";
  $("#detail-body").innerHTML=a?`<div class="product-detail">${card(a,true)}<section class="panel"><h2>Условия первого посещения</h2><p class="hint">Все условия и география ниже — учебные примеры; наличие и цену необходимо уточнять у реальной площадки.</p>${GoodokProduct.detailFields(a)}</section>${GoodokProduct.reviewMarkup(a,ownerKey())}<section class="related-section" aria-labelledby="related-title"><h2 id="related-title">Похожие занятия</h2><p class="hint">Похожие по направлению, формату или стоимости.</p><div class="cards">${GoodokProduct.related(upcomingActivities(),a,Date.now(),relatedFilters()).map(item=>'<div><p>'+ (preferences().favorites.includes(item.category)?'Из избранного направления «'+item.category+'»':item.category===a.category?'То же направление · '+a.category:item.format===a.format?'Тот же формат · '+item.format:'Разница в цене до 700 ₽')+'</p>'+card(item)+'</div>').join("")}</div></section></div>`:'<div class="empty">Такого занятия нет в каталоге.</div>';
}
function renderQuizResults(){
  if(quizMatches===null)return;
  $("#quiz-message").textContent=quizMatches.length?`Подобрано: ${quizMatches.length} ${resultWord(quizMatches.length)}. ${quizMatches.length<2?"Других подходящих вариантов пока нет.":""}`:"Не нашли занятия по всем условиям. Попробуй изменить бюджет, местоположение или другие ответы.";
  $("#quiz-results").innerHTML=quizMatches.map(({activity,reason})=>`<div class="quiz-entry"><div class="quiz-reason">Почему подходит: ${GoodokProduct.escape(reason)}</div>${card(activity)}</div>`).join("");
}
function syncFormat(){const online=$("#format").value==="Онлайн";if(online)$("#location").value="";$("#location").disabled=online;}
function syncQuizNear(){const near=$("#quiz-where").value==="near";$("#quiz-near-row").hidden=!near;$("#quiz-location").disabled=!near;$("#quiz-location").required=near;if(!near)$("#quiz-location").value="";}
function initProduct(){
  for (const category of new Set(activities.map(a => a.category))) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = "direction-" + directions.length;
    input.value = category;
    directions.push(input);
    label.append(input, category);
    $("#category").append(label);
  }
  for(const selector of ["#location","#quiz-location"]){const select=$(selector);for(const place of GoodokProduct.locations(activities))select.add(new Option(place,place));}
  $("#format").addEventListener("change",syncFormat);
  $("#quiz-where").addEventListener("change",syncQuizNear);
  $("#quiz-form").addEventListener("submit",event=>{
    event.preventDefault();if(!event.currentTarget.reportValidity())return;
    const max=$("#quiz-budget").value;
    quizParameters={date:$("#quiz-date").value,interest:$("#quiz-interest").value,maxPrice:max==="any"?Infinity:Number(max),company:$("#quiz-company").value,where:$("#quiz-where").value,location:$("#quiz-location").value};
    quizMatches=GoodokProduct.recommend(upcomingActivities(),{...quizParameters,...preferences()});renderQuizResults();changeActivity("search",null,quizMatches.length>0);
  });
  document.addEventListener("click",event=>{const link=event.target.closest(".detail-link");if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&event.button===0&&detailId(route())===null)detailsBack=route();},true);
  document.addEventListener("submit",event=>{
    if(event.target.id!=="review-form")return;event.preventDefault();
    if(accountLoading){toast("Профиль загружается. Повторите действие.");return;}
    if(!event.target.reportValidity())return;
    const id=Number(event.target.dataset.activity);if(!activities.some(a=>a.id===id))return;
    if(window.GOODOK_SERVER)return window.refreshShared("save",id);
    const result=GoodokProduct.saveReview(ownerKey(),id,Object.fromEntries(new FormData(event.target)));
    if(!result.ok){toast("Проверьте оценки и комментарий.");return;}
    renderDetail(id);toast(result.persisted?"Локальный отзыв сохранён":"Отзыв сохранён до перезагрузки страницы");
  });
  syncFormat();syncQuizNear();
}
// Saved plans keep their chosen Moscow date even when the demo catalog advances.
let selectedPlanDay = "";
let calendarMonth = getTodayISO().slice(0,7);
function validSchedule(value) {
  return value && isValidISODate(value.date) && /^([01]\d|2[0-3]):[0-5]\d$/.test(value.time);
}
function restoreBookingDates() {
  const previous = state.bookingDates || {};
  state.bookingDates = {};
  for (const id of state.bookings) {
    const activity = activities.find(a=>a.id===id);
    if (activity) state.bookingDates[id] = validSchedule(previous[id]) ? {...previous[id]} : {date:activity.date,time:activity.time};
  }
  if (!activeProfile) {
    try { localStorage.setItem("bookingDates",JSON.stringify(state.bookingDates)); } catch { /* Session-only plans still work. */ }
  }
}
function migrateProfileDates() {
  if (!activeProfile || !window.goodokAccounts) return;
  const owner = activeProfile.email;
  const schedules = Object.fromEntries(state.bookings.filter(id=>!validSchedule(activeProfile.bookingDates?.[id])).map(id=>[id,state.bookingDates[id]]));
  if (!Object.keys(schedules).length) return;
  accountWrites = accountWrites.then(async()=>{
    const profile = await window.goodokAccounts.request("activity",{owner,kind:"migrateBookings",schedules});
    if (activeProfile?.email !== owner) return;
    activeProfile.bookingDates = profile.bookingDates;
    state.bookingDates = profile.bookingDates;
    renderCollections();
  }).catch(error=>toast(error.message || "Не удалось сохранить даты прежних планов. Повторите вход."));
}
function renderCalendar() {
  const [year,month] = calendarMonth.split('-').map(Number);
  $("#calendar-month").textContent = new Intl.DateTimeFormat('ru-RU',{year:'numeric',month:'long'}).format(new Date(year,month-1,1));
  const offset = (new Date(year,month-1,1).getDay()+6)%7;
  const total = new Date(year,month,0).getDate();
  let html = '<span aria-hidden="true"></span>'.repeat(offset);
  for (let day=1;day<=total;day++) {
    const date = calendarMonth+'-'+String(day).padStart(2,'0');
    const plans = state.bookings.filter(id=>state.bookingDates[id]?.date===date).map(id=>activities.find(a=>a.id===id)).filter(Boolean).sort((a,b)=>state.bookingDates[a.id].time.localeCompare(state.bookingDates[b.id].time));
    html += `<div class="calendar-cell ${plans.length?'has-plans':''}"><button class="calendar-day" type="button" data-date="${date}" aria-pressed="${selectedPlanDay===date}" ${date===getTodayISO()?'aria-current="date"':''} aria-label="${formatDate(date)}, занятий: ${plans.length}">${day}</button><div class="calendar-events">${plans.map(a=>`<button type="button" class="calendar-event" data-id="${a.id}" aria-haspopup="dialog" aria-label="${a.title}, ${state.bookingDates[a.id].time}"><strong>${state.bookingDates[a.id].time}</strong><span>${a.title}</span></button>`).join('')}</div></div>`;
  }
  $("#calendar-days").innerHTML=html;
}
function moveCalendar(amount) {
  const [year,month]=calendarMonth.split('-').map(Number);
  const date=new Date(year,month-1+amount,1);
  calendarMonth=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
  renderCalendar();
}
function renderRecent() {
  const items=GoodokProduct.history(ownerKey()).map(id=>activities.find(a=>a.id===id)).filter(Boolean);
  $("#recent-grid").innerHTML=items.length?items.map(item=>card(item)).join(''):'<p class="empty">Здесь появятся последние просмотренные занятия.</p>';
  $("#clear-history").disabled=!items.length;
}
function recordView(id) {
  if (!activities.some(a=>a.id===id)) return;
  GoodokProduct.remember(ownerKey(),id);
  renderRecent();
}
let shareTrigger = null;
function closeShare() {
  $("#share-fallback").hidden=true;
  shareTrigger?.focus();
}
async function copyActivityLink(id,trigger) {
  if (!activities.some(a=>a.id===id)) return;
  const url = new URL(window.location.href);
  if (!['http:','https:','file:'].includes(url.protocol)) { toast("Откройте сайт в отдельной вкладке, чтобы поделиться ссылкой."); return; }
  url.hash=`activity-${id}`;
  try {
    await navigator.clipboard.writeText(url.href);
    $("#share-fallback").hidden=true;
    toast("Ссылка на занятие скопирована");
  } catch {
    shareTrigger=trigger;
    $("#share-fallback").hidden=false;
    $("#share-url").value=url.href;
    $("#share-url").focus();
    $("#share-url").select();
    toast("Скопируйте выделенную ссылку");
  }
}
$("#previous-month").addEventListener('click',()=>moveCalendar(-1));
$("#next-month").addEventListener('click',()=>moveCalendar(1));
$("#all-plans").addEventListener('click',()=>{selectedPlanDay="";renderBookings();$("#bookings-grid").tabIndex=-1;$("#bookings-grid").focus();});
$("#clear-history").addEventListener('click',()=>{
  const persisted=GoodokProduct.clearHistory(ownerKey());renderRecent();
  toast(persisted?"История просмотров очищена":"История очищена только до перезагрузки: хранилище недоступно");
});
$("#close-share").addEventListener('click',closeShare);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$("#share-fallback").hidden)closeShare();});
document.addEventListener('click',event=>{
  const day=event.target.closest('.calendar-day');
  if(day){selectedPlanDay=day.dataset.date;renderBookings();$(".calendar-day[aria-pressed=true]").focus();}
  const share=event.target.closest('.share-button');
  if(share)openShareMenu(Number(share.dataset.id),share);
  const entry=event.target.closest('.calendar-event');
  if(entry)openCalendarPreview(Number(entry.dataset.id),entry,true);
});
let previewTimer, previewPinned=false, previewTrigger=null, menuActivityId=null, menuTrigger=null;
function focusPlanMonth() {
  const dates=state.bookings.map(id=>state.bookingDates[id]?.date).filter(Boolean).sort();
  if (dates.length) calendarMonth=(dates.find(date=>date>=getTodayISO()) || dates[dates.length-1]).slice(0,7);
}
function closeCalendarPreview(restoreFocus=false) {
  clearTimeout(previewTimer);
  $("#calendar-preview").hidden=true;
  previewPinned=false;
  if(restoreFocus){previewPinned=true;previewTrigger?.focus();previewPinned=false;}
}
function positionFloating(panel,trigger) {
  const rect=trigger.getBoundingClientRect(),gap=8,edge=12;
  panel.style.maxHeight='calc(100dvh - 24px)';
  const width=panel.offsetWidth;
  let left=Math.max(edge,Math.min(rect.left,window.innerWidth-width-edge));
  let top;
  if(rect.right+gap+width<=window.innerWidth-edge){left=rect.right+gap;}
  else if(rect.left-gap-width>=edge){left=rect.left-gap-width;}
  else {
    const below=window.innerHeight-rect.bottom-gap-edge,above=rect.top-gap-edge;
    if(Math.max(below,above)>=180){
      panel.style.maxHeight=Math.max(below,above)+'px';
      top=below>=above?rect.bottom+gap:rect.top-gap-panel.offsetHeight;
    }
  }
  panel.style.left=left+'px';
  panel.style.top=(top??Math.max(edge,Math.min(rect.top,window.innerHeight-panel.offsetHeight-edge)))+'px';
}
function openCalendarPreview(id,trigger,pinned=false) {
  const activity=activities.find(a=>a.id===id);
  if(!activity||!state.bookings.includes(id))return;
  clearTimeout(previewTimer);
  previewPinned=pinned;previewTrigger=trigger;
  $("#calendar-preview-body").innerHTML=card(activity,false,true)+`<div class="preview-fields">${GoodokProduct.detailFields(activity)}</div>`;
  const panel=$("#calendar-preview");panel.hidden=false;positionFloating(panel,trigger);
  if(pinned)$("#close-preview").focus();
}
function delayPreviewClose(){
  clearTimeout(previewTimer);
  if(!previewPinned)previewTimer=setTimeout(()=>{if(!previewPinned)closeCalendarPreview();},220);
}
$("#calendar-days").addEventListener('pointerover',event=>{
  const entry=event.target.closest('.calendar-event');
  if(entry&&window.innerWidth>=600&&event.pointerType!=='touch'&&!previewPinned)openCalendarPreview(Number(entry.dataset.id),entry);
});
$("#calendar-days").addEventListener('pointerout',event=>{const entry=event.target.closest('.calendar-event');if(entry&&!entry.contains(event.relatedTarget))delayPreviewClose();});
$("#calendar-days").addEventListener('focusin',event=>{const entry=event.target.closest('.calendar-event');if(entry&&entry.matches(':focus-visible')&&!previewPinned)openCalendarPreview(Number(entry.dataset.id),entry);});
$("#calendar-days").addEventListener('focusout',delayPreviewClose);
$("#calendar-preview").addEventListener('pointerenter',()=>clearTimeout(previewTimer));
$("#calendar-preview").addEventListener('pointerleave',delayPreviewClose);
$("#calendar-preview").addEventListener('focusin',()=>clearTimeout(previewTimer));
$("#close-preview").addEventListener('click',()=>closeCalendarPreview(true));
$("#nearest-plan").addEventListener('click',()=>{focusPlanMonth();selectedPlanDay="";renderBookings();});
function closeShareMenu(restoreFocus=true){$("#share-menu").hidden=true;if(restoreFocus)menuTrigger?.focus();}
function shareData(id) {
  const activity=activities.find(a=>a.id===id);
  if(!activity)return null;
  const url=new URL(window.location.href);
  if(!['http:','https:','file:'].includes(url.protocol))return null;
  url.hash=`activity-${id}`;
  return {title:activity.title,text:activity.title,url:url.href};
}
function openShareMenu(id,trigger,networks = !trigger.classList.contains("card-more")) {
  const data=shareData(id);
  if(!data){toast("Откройте сайт в отдельной вкладке, чтобы поделиться ссылкой.");return;}
  menuActivityId=id;menuTrigger=trigger;
  if(!networks){
    $("#share-title").textContent="Действия с занятием";
    $("#share-options").innerHTML='<button class="button outline reveal-share-button" type="button">Поделиться</button>';
    const panel=$("#share-menu");panel.hidden=false;positionFloating(panel,trigger);$("#close-share-menu").focus();return;
  }
  $("#share-title").textContent="Поделиться занятием";
  const url=encodeURIComponent(data.url),text=encodeURIComponent(data.title);
  $("#share-options").innerHTML=`<a class="button outline" href="https://t.me/share/url?url=${url}&text=${text}" target="_blank" rel="noopener noreferrer">Telegram</a><a class="button outline" href="https://vk.com/share.php?url=${url}&title=${text}" target="_blank" rel="noopener noreferrer">ВКонтакте</a><a class="button outline" href="https://max.ru/:share?text=${encodeURIComponent(data.title+' '+data.url)}" target="_blank" rel="noopener noreferrer">MAX</a><a class="button outline" href="https://wa.me/?text=${encodeURIComponent(data.title+' '+data.url)}" target="_blank" rel="noopener noreferrer">WhatsApp</a><button type="button" class="button secondary copy-link-button">Скопировать ссылку</button>${typeof navigator.share==='function'?'<button type="button" class="button secondary native-share-button">Другие приложения…</button>':''}`;
  const panel=$("#share-menu");panel.hidden=false;positionFloating(panel,trigger);$("#close-share-menu").focus();
}
$("#close-share-menu").addEventListener('click',()=>closeShareMenu());
$("#share-options").addEventListener('click',async event=>{
  if(event.target.closest('.reveal-share-button')){event.stopPropagation();openShareMenu(menuActivityId,menuTrigger,true);return;}
  if(event.target.closest('.copy-link-button')){closeShareMenu();await copyActivityLink(menuActivityId,menuTrigger);}
  if(event.target.closest('.native-share-button')){
    try{await navigator.share(shareData(menuActivityId));closeShareMenu();}catch(error){if(error.name!=='AbortError')await copyActivityLink(menuActivityId,menuTrigger);}
  }
});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!$("#share-menu").hidden)closeShareMenu();if(!$("#calendar-preview").hidden)closeCalendarPreview(true);}});
document.addEventListener('click',event=>{
  if(!$("#share-menu").hidden&&!event.target.closest('#share-menu, .share-button'))closeShareMenu(false);
});
// Contact details are used only for the demo form and never stored or sent.
let pendingBooking = null;
let bookingBusy = false;
function capacity(a){return a.friend===true&&a.group===true?a.demoSeats:Math.min(1,a.demoSeats)}
function costText(a,n){const price=Object.hasOwn(a,'unit')?a.unit:a.firstPrice;return n+' чел. · '+GoodokProduct.money(price)+' за человека · итого '+GoodokProduct.money(Number.isFinite(price)?price*n:null)}
function openBookingForm(id,trigger) {
  if(accountLoading){toast("Профиль загружается. Повторите действие.");return;}
  const activity=activities.find(a=>a.id===id);
  if(!activity||state.bookings.includes(id))return;
  const schedule={date:trigger.dataset.date||activity.date,time:trigger.dataset.time||activity.time};
  if(!validSchedule(schedule)||!isUpcoming({...activity,...schedule})){toast("Это занятие уже прошло. Обновите поиск.");return;}
  closeCalendarPreview();closeShareMenu(false);
  pendingBooking={id,schedule,owner:ownerKey()};
  $("#booking-form").reset();
  $("#booking-name").setCustomValidity('');$("#booking-phone").setCustomValidity('');
  $("#booking-form").hidden=false;$("#payment-preview").hidden=true;
  $("#booking-name").value=activeProfile?.name||"";
  $("#booking-email").value=activeProfile?.email||"";
  $("#booking-title").textContent=activity.title;
  $("#booking-summary").textContent=`${formatDate(schedule.date)} · ${schedule.time} мск · ${GoodokProduct.money(activity.firstPrice)}`;
  const people=$("#people");
  people.innerHTML=Array.from({length:capacity(activity)},(_,i)=>'<option>'+(i+1)+'</option>').join('');
  people.onchange=()=>{$("#cost").textContent=capacity(activity)?costText(activity,Number(people.value)||1)+(activity.friend!==true||activity.group!==true?' · Совместная запись недоступна или не подтверждена':''):''};
  people.onchange();
  $("#booking-availability").textContent=activity.demoSeats>0?`Свободных мест: ${activity.demoSeats} (демо)`:'Свободных мест нет (демо). Выберите другое занятие.';
  $("#booking-message").textContent="";
  $("#booking-pay").disabled=activity.demoSeats===0;
  $("#booking-pay").textContent=activity.firstPrice===0?'Записаться бесплатно':'Перейти к оплате';
  $("#booking-dialog").showModal();
}
function closeBookingForm(){if(!bookingBusy)$("#booking-dialog").close();}
$("#close-booking").addEventListener('click',closeBookingForm);
$("#booking-dialog").addEventListener('cancel',event=>{if(bookingBusy)event.preventDefault();});
$("#booking-dialog").addEventListener('close',()=>{
  pendingBooking=null;$("#booking-form").reset();
});
$("#booking-name").addEventListener('input',()=>$("#booking-name").setCustomValidity(''));
$("#booking-phone").addEventListener('input',()=>$("#booking-phone").setCustomValidity(''));
$("#booking-form").addEventListener('submit',async event=>{
  event.preventDefault();
  if(bookingBusy||!pendingBooking)return;
  const name=$("#booking-name"),phone=$("#booking-phone");
  name.setCustomValidity(name.value.trim()?'':'Введите имя.');
  const digits=phone.value.replace(/\D/g,'');
  phone.setCustomValidity(/^[+\d\s()-]+$/.test(phone.value)&&digits.length>=10&&digits.length<=15?'':'Укажите телефон: от 10 до 15 цифр.');
  if(!event.target.reportValidity())return;
  const booking=pendingBooking,activity=activities.find(a=>a.id===booking.id);
  if(booking.owner!==ownerKey()||accountLoading){$("#booking-message").textContent="Профиль изменился. Закройте форму и начните запись заново.";return;}
  if(!activity?.demoSeats||!isUpcoming({...activity,...booking.schedule})){$("#booking-message").textContent="Запись недоступна: занятие прошло или нет мест.";return;}
  bookingBusy=true;$("#booking-pay").disabled=true;$("#close-booking").disabled=true;
  try {
    const count=Number($("#people").value);
    if(!Number.isInteger(count)||count<1||count>capacity(activity))throw Error("Проверьте число участников");
    Object.assign(booking.schedule,{people:count,unit:activity.firstPrice});
    changeActivity('bookings',booking.id,true,undefined,booking.schedule);
    await accountWrites;
    if(ownerKey()!==booking.owner||!state.bookings.includes(booking.id))throw Error('Не удалось сохранить запись. Попробуйте ещё раз.');
    $("#booking-form").hidden=true;$("#booking-form").reset();
    $("#payment-preview").hidden=false;
    const bookingId = `GDK-${activity.id}-${booking.schedule.date.replace(/-/g,'')}-${booking.schedule.time.replace(':','')}`;
    $("#payment-title").textContent=activity.firstPrice===0?'Бесплатная учебная запись':'Переход к оплате — демо';
    $("#payment-message").textContent=(activity.firstPrice===0?'Занятие добавлено в ваш календарь. Оплата не требуется. Это учебная запись.':'Занятие добавлено в ваш календарь. Здесь будет страница оплаты. Платёжный сервис пока не подключён: деньги не списаны, бронь у организатора не оформлена.')+` Номер записи: ${bookingId}.`;
  } catch(error){$("#booking-message").textContent=error.message;}
  finally{bookingBusy=false;$("#booking-pay").disabled=false;$("#close-booking").disabled=false;}
});

$("#booking-to-plans").addEventListener('click',()=>{closeBookingForm();window.location.hash='bookings';});
initProduct();
updateCatalog(true, false, false);
restoreBookingDates();
renderHeroStats();
renderCollections();
renderPage();
