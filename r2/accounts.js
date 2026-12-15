/* Local profiles for static hosting. The same interface is backed by SQLite on the server. */
window.goodokAccounts = (() => {
  const localKey = "goodok.account";
  const expired = "Войдите в аккаунт ещё раз.";
  let opening;

  function openDatabase() {
    if (!opening) opening = new Promise((resolve, reject) => {
      const request = indexedDB.open("goodok-profiles", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("profiles", { keyPath: "email" });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error("Не удалось открыть хранилище профилей в этом браузере."));
    });
    return opening;
  }

  async function transaction(mode, action) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("profiles", mode);
      const store = tx.objectStore("profiles");
      let result;
      let error;
      const fail = message => { error = new Error(message); tx.abort(); };
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(error || new Error("Не удалось сохранить данные профиля."));
      action(store, value => { result = value; }, fail);
    });
  }

  const toHex = bytes => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, "0")).join("");
  async function passwordHash(password, salt) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    return toHex(await crypto.subtle.deriveBits({
      name:"PBKDF2", hash:"SHA-256", salt:Uint8Array.from(salt.match(/../g), hex => parseInt(hex,16)), iterations:600000
    }, key, 256));
  }

  function publicProfile(row) {
    if (!row) return null;
    const {email, name, avatar, saved, bookings, searches} = row;
    return {email, name, avatar, saved, bookings, searches, bookingDates:row.bookingDates || {}};
  }
  function lookup(email) {
    return transaction("readonly", (store, done) => {
      store.get(email).onsuccess = e => done(e.target.result);
    });
  }
  async function local(path, data) {
    if (path === "session") {
      const email = sessionStorage.getItem(localKey);
      return email ? publicProfile(await lookup(email)) : null;
    }
    if (path === "logout") { sessionStorage.removeItem(localKey); return null; }
    if (path === "register" || path === "login") {
      const {email, name, password} = data;
      let row;
      if (path === "register") {
        const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
        row = {email, name, avatar:"", saved:[], bookings:[], searches:0, salt, hash:await passwordHash(password,salt)};
        await transaction("readwrite", (store, done, fail) => {
          store.get(email).onsuccess = e => {
            if (e.target.result) { fail("Эта почта уже зарегистрирована. Откройте вкладку «Вход»."); return; }
            store.add(row);
          };
        });
      } else {
        row = await lookup(email);
        if (!row || (await passwordHash(password,row.salt)) !== row.hash) throw new Error("Проверьте почту и пароль.");
      }
      sessionStorage.setItem(localKey,email);
      return publicProfile(row);
    }
    const email = sessionStorage.getItem(localKey);
    if (!email || email !== data.owner) throw new Error(expired);
    return transaction("readwrite", (store, done, fail) => {
      store.get(email).onsuccess = e => {
        const row = e.target.result;
        if (!row) { fail(expired); return; }
        if (path === "avatar") row.avatar = data.avatar;
        else if (data.kind === "search") row.searches++;
        else if (data.kind === "reset") { row.saved = []; row.bookings = []; row.searches = 0; row.bookingDates = {}; }
        else if (data.kind === "migrateBookings") {
          row.bookingDates ||= {};
          for (const id of row.bookings) if (!row.bookingDates[id] && validSchedule(data.schedules?.[id])) row.bookingDates[id] = data.schedules[id];
        }
        else {
          row.bookingDates ||= {};
          if (data.kind === "bookings") {
            if (data.add && !validSchedule(data.schedule)) { fail("Некорректная дата занятия."); return; }
            if (data.add && !row.bookingDates[data.id]) row.bookingDates[data.id] = data.schedule;
            if (!data.add) delete row.bookingDates[data.id];
          }
          const values = new Set(row[data.kind]);
          if (data.add) values.add(data.id); else values.delete(data.id);
          row[data.kind] = [...values];
        }
        store.put(row);
        done(publicProfile(row));
      };
    });
  }

  async function request(path, data) {
    if (!window.GOODOK_SERVER) return local(path, data);
    const response = await fetch("./api/" + path, { method:data ? "POST" : "GET",
      credentials:"same-origin", cache:"no-store", headers:data ? {"Content-Type":"application/json"} : {},
      body:data ? JSON.stringify(data) : undefined });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Не удалось выполнить действие. Повторите попытку.");
    return body.profile;
  }
  return {request};
})();
