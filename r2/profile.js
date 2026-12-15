(() => {
  const api = window.goodokAccounts.request;
  let mode = "register";
  let busy = false;
  const message = text => { $("#account-message").textContent = text; };

  function drawAvatar(element, profile) {
    element.textContent = profile ? Array.from(profile.name)[0].toLocaleUpperCase("ru") : "◉";
    if (profile?.avatar) {
      const img = new Image();
      img.src = profile.avatar;
      img.alt = "";
      element.replaceChildren(img);
    }
  }

  function renderProfile() {
    const profile = activeProfile;
    $("#auth-box").hidden = !!profile;
    $("#profile-box").hidden = !profile;
    $("#account-label").textContent = profile ? profile.name : "Войти";
    drawAvatar($(".mini-avatar"), profile);
    if (profile) {
      $("#profile-name").textContent = profile.name;
      $("#profile-email").textContent = profile.email;
      drawAvatar($(".profile-avatar"), profile);
      $("#remove-avatar").hidden = !profile.avatar;
    }
  }
  function setMode(value) {
    mode = value;
    const register = mode === "register";
    $("#name-row").hidden = !register;
    $("#account-name").disabled = !register;
    $("#account-password").autocomplete = register ? "new-password" : "current-password";
    $("#auth-submit").textContent = register ? "Создать аккаунт" : "Войти";
    document.querySelectorAll("[data-auth]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.auth === mode)));
    message("");
  }

  async function update(action, success = "") {
    if (busy) return;
    busy = true;
    accountLoading = true;
    $("#auth-submit").disabled = $("#logout").disabled = $("#avatar-file").disabled = $("#remove-avatar").disabled = true;
    try {
      await accountWrites;
      const profile = await action();
      applyProfile(profile);
      renderProfile();
      message(success);
    } catch (error) {
      message(error instanceof TypeError ? "Не удалось связаться с хранилищем. Попробуйте ещё раз." : error.message);
    } finally {
      busy = false;
      accountLoading = false;
      $("#auth-submit").disabled = $("#logout").disabled = $("#avatar-file").disabled = $("#remove-avatar").disabled = false;
    }
  }

  async function thumbnail(file) {
    if (!["image/jpeg","image/png","image/webp"].includes(file.type)) throw new Error("Выберите изображение JPG, PNG или WebP.");
    if (file.size > 5 * 1024 * 1024) throw new Error("Выберите изображение размером до 5 МБ.");
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      try { await img.decode(); } catch { throw new Error("Не удалось прочитать изображение. Выберите другой файл."); }
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 192;
      const size = Math.min(img.naturalWidth,img.naturalHeight);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0,0,192,192);
      ctx.drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,0,0,192,192);
      return canvas.toDataURL("image/jpeg",.84);
    } finally { URL.revokeObjectURL(url); }
  }

  document.querySelectorAll("[data-auth]").forEach(b => b.addEventListener("click", () => { if (!busy) setMode(b.dataset.auth); }));
  $("#auth-form").addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#account-name").value.trim();
    const email = $("#account-email").value.trim().toLowerCase();
    const password = $("#account-password").value;
    if (mode === "register" && !name) { message("Введите имя."); $("#account-name").focus(); return; }
    const action = mode;
    update(async () => {
      const profile = await api(action,{name,email,password});
      $("#auth-form").reset();
      return profile;
    }, action === "register" ? "Аккаунт создан. Теперь можно добавить аватар." : "Вы вошли в аккаунт.");
  });
  $("#logout").addEventListener("click", () => update(() => api("logout",{owner:activeProfile.email}),"Вы вышли из аккаунта."));
  $("#avatar-file").addEventListener("change", event => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const owner = activeProfile.email;
    update(async () => api("avatar",{owner, avatar:await thumbnail(file)}),"Аватар сохранён.");
  });
  $("#remove-avatar").addEventListener("click", () => update(() => api("avatar",{owner:activeProfile.email,avatar:""}),"Аватар удалён."));
  $("#account-mode").textContent = window.GOODOK_SERVER
    ? "Профиль, аватар и ваши занятия доступны с другого устройства после входа."
    : "Локальный деморежим. Аккаунт, аватар и планы хранятся в этом браузере.";
  // Restore the session before allowing account or activity mutations.
  update(() => api("session"));
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && window.GOODOK_SERVER && !busy) update(() => api("session"));
  });
  window.addEventListener("pageshow", e => {
    if (e.persisted) update(() => api("session"));
  });
})();
