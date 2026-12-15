const authors = {
  1: "Tojimatova Durdonaxon",
  10: "Status 401",
  "11:4": "Pavithra mallan",
  "12:2": "Exchanges Photos",
  "12:3": "Exchanges Photos",
  13: "Shoodho",
  15: "ZeroEntry",
  "15:1": "Abinayasekar357",
  "16:2": "THE GOKUL",
  "19:2": "Tomwsulcer",
  26: "Timiadekola",
  37: "Tim Arterbury",
  5: "Samson Ssemakadde",
  57: "Unknowed",
  63: "Rajasekhar1961",
  72: "Coccine",
  77: "Fabian.aichwald",
  86: "Kanimozhi Vennila",
  98: "www.photos-public-domain.com",
};
const panel = $("#extra"),
  inside = $("#inside"),
  P = GoodokProduct,
  lesson = (id) => activities.find((a) => a.id === +id);
function show(html) {
  inside.innerHTML = html;
  if (!panel.open) panel.showModal();
}
function planMode(month) {
  $(".calendar").hidden = !month;
  for (const [id, on] of [
    ["listMode", !month],
    ["monthMode", month],
  ])
    $("#" + id).setAttribute("aria-pressed", on);
  if (!month) {
    selectedPlanDay = "";
    renderBookings();
  }
  try {
    localStorage.setItem("month", JSON.stringify(month));
  } catch {}
}
$("#listMode").onclick = () => planMode(false);
$("#monthMode").onclick = () => planMode(true);
planMode(readStoredValue("month", false, (x) => typeof x === "boolean"));
function galleryKeys(id) {
  const sets = [
    [7, 73],
    [12, 20],
    [5, 38, 40, 36],
    [9, 11, 41, 42, 45, 46, 47, 49],
    [10, 54, 60, 66],
    [15, 56, 62, 65],
    [4, 63, 58, 67],
    [57, 61, 80],
    [18, 98, 96],
    [8, 81, 82, 83, 84, 85],
    [76, 77],
    [41, 47],
    [51, 50, 53, 55],
    [72, 71, 79],
  ];
  return id === 2
    ? ["38:1", "38:3", "38:2"]
    : [
        ...new Set(
          [id, ...(sets.find((g) => g.includes(id)) || [])].map(
            (i) => photoIndex[i - 1],
          ),
        ),
      ].slice(0, 5);
}
window.gallery = (a, i = 0, big = false) => {
  const src = goodokSources[a.sourceId];
  const keys = galleryKeys(a.id),
    k = keys[i],
    [thumb, full, url] = photoUrls[k];
  return `<section class="gallery" data-frame="${i}" data-lesson="${a.id}" tabindex="0">
 <img ${big ? "" : 'tabindex="0" role="button" data-zoom'} src="${big ? full : thumb}" data-original="${full}" data-backup="${P.image(a)}" alt="${P.escape(a.title)} · кадр ${i + 1}" referrerpolicy="no-referrer">
 <div class="tools">${keys.length > 1 ? '<button data-step="-1" aria-label="Назад">←</button>' : ""}<span aria-live="polite">${i + 1} / ${keys.length}</span>${keys.length > 1 ? '<button data-step="1" aria-label="Вперёд">→</button>' : ""}${big ? "" : "<button data-zoom>Увеличить</button>"}</div>
 <small>Тематическое фото, не адрес занятия · <a href="${url}" target="_blank" rel="noreferrer">Commons · CC0</a> · ${P.escape(authors[k] || "автор не уточнён")}</small>${src && !big ? `<p><a href="${src[1]}" target="_blank" rel="noreferrer">Пример программы · ${P.escape(src[0])} ↗</a></p>` : ""}</section>`;
};
function slide(el, n) {
  const box = el.closest(".gallery");
  if (!box) return;
  const id = +box.dataset.lesson,
    len = galleryKeys(id).length,
    parent = box.parentNode;
  box.outerHTML = gallery(
    lesson(id),
    (+box.dataset.frame + n + len) % len,
    !!box.closest("dialog"),
  );
  parent.querySelector(".gallery").focus({ preventScroll: true });
}
let touch;
document.addEventListener("touchstart", (e) => (touch = e.touches[0].clientX));
document.addEventListener("touchend", (e) => {
  const dx = touch - e.changedTouches[0].clientX;
  if (Math.abs(dx) > 50) slide(e.target, Math.sign(dx));
});
document.addEventListener("keydown", (e) => {
  if (
    e.target.matches("[data-zoom]") &&
    e.key === "Enter" &&
    e.target.tagName === "IMG"
  )
    e.target.click();
  if (["ArrowRight", "ArrowLeft"].includes(e.key))
    slide(
      panel.open ? inside.querySelector(".gallery") || e.target : e.target,
      e.key === "ArrowRight" ? 1 : -1,
    );
});
let picked = [];
function syncPicks() {
  document
    .querySelectorAll("[data-open]")
    .forEach(
      (b) =>
        (b.textContent = "Сравнение (" + picked.length + "/3) и подбор вдвоём"),
    );
  document.querySelectorAll("[data-pick]").forEach((b) => {
    const on = picked.includes(+b.dataset.pick);
    b.textContent = on ? "В сравнении · " + picked.length : "Сравнить";
    b.setAttribute("aria-pressed", on);
  });
}
function compare() {
  const list = picked.map(lesson);
  const rows = {
    "Первый визит": (a) => P.money(a.firstPrice),
    Длительность: (a) => a.duration && a.duration + " мин",
    Когда: (a) => formatDate(a.date) + " " + interval(a),
    Район: (a) => a.district,
    Метро: (a) => a.metro,
    Формат: (a) => a.format,
    "Для новичков": (a) => P.yesNo(a.beginner),
    Материалы: (a) =>
      typeof a.materials === "boolean" ? P.yesNo(a.materials) : a.materials,
    "С другом": (a) => P.yesNo(a.friend),
  };
  show(
    "<h2>Сравнение</h2>" +
      (list.length < 2
        ? "<p>Выберите 2–3 занятия кнопкой «Сравнить».</p>"
        : '<button id="pair">Подобрать вдвоём</button>') +
      "<table><tr><th>Занятие</th>" +
      list
        .map(
          (a) =>
            `<th><a href="#activity-${a.id}" onclick="panel.close()">${a.title} → к записи</a><button data-drop="${a.id}">Убрать</button></th>`,
        )
        .join("") +
      "</tr>" +
      Object.entries(rows)
        .map(
          ([name, get]) =>
            "<tr><th>" +
            name +
            "</th>" +
            list
              .map((a) => "<td>" + P.escape(get(a) ?? "Уточняется") + "</td>")
              .join("") +
            "</tr>",
        )
        .join("") +
      "</table>",
  );
}
document.addEventListener("click", (e) => {
  const t = e.target,
    d = t.dataset;
  if (d.step) slide(t, +d.step);
  if (t.matches("[data-zoom]")) {
    const b = t.closest(".gallery");
    show(gallery(lesson(b.dataset.lesson), +b.dataset.frame, true));
  }
  if (t.matches("[data-open]")) compare();
  if (d.pick || d.drop) {
    const id = +(d.pick || d.drop);
    if (picked.includes(id)) picked = picked.filter((x) => x !== id);
    else if (picked.length < 3) picked.push(id);
    else return toast("В сравнении уже три занятия");
    syncPicks();
    if (d.drop) compare();
    else if (picked.length >= 2)
      toast("Сравнение доступно над списком занятий");
  }
});
new MutationObserver(syncPicksIfAdded).observe(document.body, {
  childList: true,
  subtree: true,
});
function syncPicksIfAdded(records) {
  if (records.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1))) {
    syncPicks();
    window.paintStars?.();
  }
}
if (detailId(location.hash.slice(1)))
  renderDetail(detailId(location.hash.slice(1)));
const coords = {
  Сокол: [55.805564, 37.515245],
  Аэропорт: [55.800441, 37.530477],
  Тверская: [55.765343, 37.603918],
  Бауманская: [55.772405, 37.67904],
  Арбатская: [55.752122, 37.601553],
  Киевская: [55.74361, 37.56735],
  "Славянский бульвар": [55.729722, 37.470556],
  "Улица 1905 года": [55.763944, 37.562271],
  Таганская: [55.742396, 37.653334],
  Новослободская: [55.779606, 37.601252],
};
$("#mapOpen").onclick = () => {
  const groups = new Map();
  for (const a of currentResults.filter((x) => x.format === "Очно")) {
    const k = a.metro || a.district;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(a);
  }
  let dots = "",
    links = "";
  let i = 0;
  for (const [name, list] of groups) {
    i++;
    if (coords[name]) {
      const [lat, lon] = coords[name];
      dots += `<g transform="translate(${30 + (lon - 37.46) * 1560},${320 - (lat - 55.73) * 3750})"><circle r="13" fill="#165747"/><text fill="white" text-anchor="middle" y="6">${i}</text></g>`;
    }
    links +=
      `<details id="station${i}"><summary>${i}. ${name} · ${list.length}</summary>` +
      list
        .map(
          (a) =>
            `<p><a onclick="panel.close()" href="#activity-${a.id}">${a.title}</a></p>`,
        )
        .join("") +
      "</details>";
  }
  show(`<h2>Москва · станции метро</h2>Примерная география, без адресов студий. <a href="https://api.hh.ru/metro/1" target="_blank" rel="noreferrer">Координаты hh.ru</a>
 <svg viewBox="0 0 480 340" style="width:100%;max-height:42vh;background:#eff4ed"><text x="15" y="26">↑ С</text>${dots}</svg>${links || "Очных занятий нет"}`);
};
async function api(path, body) {
  const res = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw Error(data.error);
  return data;
}
window.paintStars = () => {
  const rows = P.reviews();
  for (const el of document.querySelectorAll("[data-stars]")) {
    const all = rows.filter((r) => r.activityId === +el.dataset.stars);
    el.textContent =
      (GOODOK_SERVER ? "Общие" : "Локальные") +
      " · " +
      (all.length
        ? "★ " +
          (all.reduce((s, r) => s + r.overall, 0) / all.length).toFixed(1) +
          " · оценок " +
          all.length
        : "нет оценок");
  }
};
let revision = 0;
window.refreshShared = async (action = "read", id) => {
  if (!GOODOK_SERVER) return;
  const seq = ++revision;
  try {
    const body = { action, id, owner: activeProfile?.email };
    if (action === "save")
      for (const [k, v] of new FormData($("#review-form")))
        body[k] = k === "comment" ? v : Number(v);
    const rows = await api("reviews", body);
    if (seq !== revision) return;
    P.setShared(rows);
    paintStars();
    const current = detailId(route());
    if (current) renderDetail(current);
  } catch (e) {
    toast(e.message);
  }
};
if (GOODOK_SERVER) {
  P.setShared([]);
  refreshShared();
}
paintStars();
document.addEventListener("click", (e) => {
  if (e.target.id !== "removeReview") return;
  const id = detailId(route());
  if (GOODOK_SERVER) return refreshShared("remove", id);
  P.remove(ownerKey(), id);
  renderDetail(id);
  paintStars();
});
const linkBox = (label, hash) =>
  `<label>${label}<input style="width:100%" readonly onclick="this.select()" value="${P.escape(location.href.split("#")[0] + "#" + hash)}"></label>`;
function ballot(ids, submit) {
  inside.insertAdjacentHTML(
    "beforeend",
    ids
      .map(
        (id) =>
          `<p><label><input type="checkbox" value="${id}"> ${lesson(id).title} · ${P.money(lesson(id).firstPrice)}</label></p>`,
      )
      .join("") + '<button id="vote">Завершить выбор</button>',
  );
  $("#vote").onclick = () =>
    submit([...inside.querySelectorAll(":checked")].map((el) => +el.value));
}
function matches(ids) {
  return (
    "<h3>Совпадения</h3>" +
    (ids
      .map(
        (id) =>
          `<p><a onclick="panel.close()" href="#activity-${id}">${lesson(id).title}</a></p>`,
      )
      .join("") || "Совпадений нет")
  );
}
async function live(token, action = "read", ids, invite = "") {
  try {
    const r = await api("pair", { action, token, ids });
    if (action === "delete") {
      show("Подборка удалена");
      return;
    }
    show(
      "<h2>Подбор вдвоём · 7 дней</h2>" +
        (r.host
          ? linkBox(
              "Личная ссылка автора · сохраните отдельно",
              "duo-" + token,
            ) +
            (invite ? linkBox("Отправьте другу", "duo-" + invite) : "") +
            '<button id="erase">Удалить подборку</button>'
          : "Выбор друга"),
    );
    if (r.host) $("#erase").onclick = () => live(token, "delete");
    if (!r.voted) ballot(r.ids, (v) => live(token, "vote", v, invite));
    else if (r.matches)
      inside.insertAdjacentHTML("beforeend", matches(r.matches));
    else {
      inside.insertAdjacentHTML(
        "beforeend",
        '<p>Ждём второй выбор</p><button id="checkVotes">Проверить совпадения</button>',
      );
      $("#checkVotes").onclick = () => live(token, "read", null, invite);
    }
  } catch (e) {
    show(P.escape(e.message));
  }
}
const offline = "Без синхронизации · выбор доступен в ссылке. ";
document.addEventListener("click", async (e) => {
  if (e.target.id !== "pair") return;
  const ids = [...picked];
  if (!GOODOK_SERVER) {
    show(offline + "Отметьте свои варианты.");
    ballot(ids, (v) =>
      show(
        offline +
          linkBox(
            "Ссылка другу",
            "choose-" + ids.join(".") + "-" + v.join("."),
          ),
      ),
    );
    return;
  }
  try {
    const r = await api("pair", { action: "create", ids });
    live(r.host, "read", null, r.guest);
  } catch (e) {
    show(P.escape(e.message));
  }
});
function visitPair() {
  const hash = location.hash.slice(1);
  if (hash.startsWith("duo-") && GOODOK_SERVER) return live(hash.slice(4));
  if (!/^(choose|answer)-/.test(hash)) return;
  const parts = hash.split("-"),
    mode = parts.shift();
  const [ids, v, w] = parts.map((s) =>
    s ? s.split(".").map((x) => (/^[1-9]\d{0,2}$/.test(x) ? +x : 0)) : [],
  );
  if (
    parts.length !== (mode === "choose" ? 2 : 3) ||
    ids.length < 2 ||
    ids.length > 3 ||
    !ids.every(lesson) ||
    [ids, v, w || []].some(
      (a) => new Set(a).size !== a.length || !a.every((x) => ids.includes(x)),
    )
  )
    return show("Некорректная ссылка");
  if (w) return show(offline + matches(w.filter((x) => v.includes(x))));
  show(offline + "Выберите занятия");
  ballot(ids, (a) =>
    show(
      offline +
        matches(a.filter((x) => v.includes(x))) +
        linkBox(
          "Ответ автору",
          "answer-" + parts.join("-") + "-" + a.join("."),
        ),
    ),
  );
}
window.addEventListener("hashchange", visitPair);
visitPair();
$("#parse").onclick = () => {
  const s = $("#phrase").value.toLowerCase(),
    two = /вдво[её]м|двоих/.test(s),
    day = /суббот/.test(s) ? "6" : /воскресен/.test(s) ? "0" : "";
  const station =
    Object.keys(coords).find((k) =>
      s.includes(k.toLowerCase().replace(/ая$/, "")),
    ) || "";
  const amount = s.match(/до\s*([\d\s]+)/)?.[1]?.replace(/\s/g, "");
  const ambiguous =
    two && amount && !/на человека|кажд|общ|всего|на двоих/.test(s);
  const format =
    station || /очно/.test(s) ? "Очно" : /онлайн/.test(s) ? "Онлайн" : "";
  const result = $("#parsed");
  result.innerHTML = [
    two ? "Два места" : "",
    day === "6" ? "Суббота" : day ? "Воскресенье" : "",
    station,
    format,
    amount
      ? "До " +
        amount +
        " ₽ " +
        (ambiguous
          ? '<select id="scope"><option value="">Уточните бюджет</option><option>На человека</option><option>На двоих</option></select>'
          : two && /общ|всего|на двоих/.test(s)
            ? "всего"
            : "на человека")
      : "",
  ]
    .filter(Boolean)
    .join(" · ");
  if (!result.innerHTML) {
    result.textContent =
      "Не распознано. Например, вдвоём в субботу до 2000 ₽ на человека рядом с Киевской";
    return;
  }
  result.innerHTML +=
    '<p>Остальные фильтры будут сброшены.</p><button id="usePhrase">Применить</button>';
  $("#usePhrase").onclick = () => {
    if (ambiguous && !$("#scope").value) return $("#scope").focus();
    searchForm.reset();
    $("#format").value = format;
    $("#location").value = station;
    $("#weekday").value = day;
    $("#two").checked = two;
    $("#max-price").value = amount
      ? Math.floor(
          +amount /
            (two &&
            (ambiguous
              ? $("#scope").selectedIndex === 2
              : /общ|всего|на двоих/.test(s))
              ? 2
              : 1),
        )
      : "";
    updateCatalog(true, true);
  };
};
$("#phrase").oninput = () => $("#parsed").replaceChildren();
if (window.MODEL_ENABLED) {
  $("#parse").insertAdjacentHTML(
    "afterend",
    '<button id="external">Разобрать через внешнюю модель</button>',
  );
  $("#external").onclick = async () => {
    const phrase = $("#phrase").value;
    if (
      !confirm(
        "Передать только текст запроса внешней модели? Возможны расходы. Не включайте личные данные.",
      )
    )
      return;
    try {
      const result = await api("parse", { phrase, consent: true });
      if ($("#phrase").value !== phrase) return;
      $("#phrase").value = result.phrase;
      $("#parse").click();
      $("#phrase").value = phrase;
    } catch (e) {
      toast(e.message);
    }
  };
}
