(() => {
  const params = new URLSearchParams(location.search);
  const respondent = (params.get('uxtest') || '').trim();
  if (!/^[A-Za-z0-9_-]{1,24}$/.test(respondent)) return;

  const SENSITIVE_IDS = new Set([
    'query', 'account-name', 'account-email', 'account-password',
    'booking-name', 'booking-email', 'booking-phone', 'avatar-file'
  ]);

  const DEMO_NAMES = ['Алексей Демо', 'Мария Демо', 'Дмитрий Демо', 'Анна Демо', 'Иван Демо'];
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const autofillBookingForm = () => {
    const nameEl = document.getElementById('booking-name');
    const emailEl = document.getElementById('booking-email');
    const phoneEl = document.getElementById('booking-phone');
    if (!nameEl || !emailEl || !phoneEl) return;

    const code = randInt(100, 999);
    const safeId = respondent.toLowerCase().replace(/[^a-z0-9]/g, '') || 'user';
    if (!nameEl.value.trim()) {
      nameEl.value = DEMO_NAMES[randInt(0, DEMO_NAMES.length - 1)];
    }
    if (!emailEl.value.trim()) {
      emailEl.value = `demo.${safeId}.${code}@example.test`;
    }
    if (!phoneEl.value.trim()) {
      phoneEl.value = `+7 999 ${code}-${randInt(10, 99)}-${randInt(10, 99)}`;
    }
  };

  const startedAt = Date.now();
  const events = [];
  const screenTimeMs = Object.create(null);

  const getScreen = () => {
    const dialog = document.getElementById('booking-dialog');
    if (dialog && dialog.open) return 'dialog:booking';
    return /^#(?:[a-z]+|activity-\d+)$/.test(location.hash) ? location.hash : (location.hash ? '#other' : '#top');
  };

  let currentScreen = getScreen();
  let screenEnteredAt = startedAt;
  let reachedPlansAt = null;

  const fmtTime = (ms) => {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const commitScreenTime = (now = Date.now()) => {
    const delta = Math.max(0, now - screenEnteredAt);
    screenTimeMs[currentScreen] = (screenTimeMs[currentScreen] || 0) + delta;
    screenEnteredAt = now;
  };

  const log = (type, detail) => {
    const now = Date.now();
    events.push({
      t: fmtTime(now - startedAt),
      ms: now - startedAt,
      screen: currentScreen,
      type,
      detail
    });
  };

  window.recordCatalogCount = (n, applied) => {
    if (Number.isInteger(n) && n >= 0) log(applied ? 'RESULTS' : 'FORECAST', String(n));
  };
  const onScreenChange = () => {
    const next = getScreen();
    if (next === 'dialog:booking') autofillBookingForm();
    if (next === currentScreen) return;
    const now = Date.now();
    commitScreenTime(now);
    const prev = currentScreen;
    currentScreen = next;
    log('SCREEN', `${prev} -> ${next}`);
    if (next === '#bookings' && reachedPlansAt === null) {
      reachedPlansAt = now - startedAt;
    }
  };

  log('START', `viewport=${window.innerWidth}x${window.innerHeight}`);

  window.addEventListener('hashchange', onScreenChange);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      commitScreenTime();
      log('TAB', 'hidden');
    } else {
      screenEnteredAt = Date.now();
      log('TAB', 'visible');
    }
  });

  const dialog = document.getElementById('booking-dialog');
  if (dialog) {
    new MutationObserver(onScreenChange).observe(dialog, {
      attributes: true,
      attributeFilter: ['open']
    });
  }

  document.addEventListener('click', (e) => {
    const bar = document.getElementById('ux-tracker-bar');
    if (bar && bar.contains(e.target)) return;
    const el = e.target.closest('button, a, summary, input[type="checkbox"], [role="button"]');
    if (!el) return;
    const label = (el.dataset.track || el.getAttribute('aria-label') || el.textContent || el.value || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 60);
    const idPart = el.id ? `#${el.id}` : '';
    const hrefPart = '';
    log('CLICK', `${el.tagName.toLowerCase()}${idPart}: "${label}"${hrefPart}`);
    if (el.id === 'booking-to-plans' && reachedPlansAt === null) {
      reachedPlansAt = Date.now() - startedAt;
    }
  }, true);

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || !el.id || SENSITIVE_IDS.has(el.id)) return;
    if (el.id === 'phrase') { log('FILTER', '#phrase edited'); return; }
    if (!el.matches('select,input[type="checkbox"],input[type="date"],input[type="number"]')) return;
    const val = el.type === 'checkbox' ? String(el.checked) : String(el.value || '').slice(0, 40);
    log('FILTER', `#${el.id} = ${val}`);
  }, true);

  document.addEventListener('submit', (e) => {
    const form = e.target;
    log('SUBMIT', form && form.id ? `#${form.id}` : 'form');
  }, true);

  const buildReport = () => {
    commitScreenTime();
    const totalMs = Date.now() - startedAt;
    const clicks = events.filter((ev) => ev.type === 'CLICK').length;
    const submits = events.filter((ev) => ev.type === 'SUBMIT').length;

    const lines = [
      `# UX-отчёт респондента ${respondent}`,
      `Дата: ${new Date().toISOString()}`,
      `Экран устройства: ${window.innerWidth}x${window.innerHeight}`,
      `Общее время: ${fmtTime(totalMs)} (${Math.round(totalMs / 1000)} сек)`,
      `Всего кликов: ${clicks} | Отправок форм: ${submits}`,
      `Дошёл до «Мои планы»: ${reachedPlansAt !== null ? `да (за ${fmtTime(reachedPlansAt)})` : 'нет'}`,
      '',
      '## Время по экранам'
    ];

    Object.entries(screenTimeMs)
      .sort((a, b) => b[1] - a[1])
      .forEach(([scr, ms]) => {
        lines.push(`- ${scr}: ${(ms / 1000).toFixed(1)} сек`);
      });

    lines.push('', '## Хронология действий');
    events.forEach((ev) => {
      lines.push(`[${ev.t}] (${ev.screen}) ${ev.type}: ${ev.detail}`);
    });

    return lines.join('\n');
  };

  const bar = document.createElement('div');
  bar.id = 'ux-tracker-bar';
  bar.style.cssText =
    'position:fixed;right:6px;bottom:6px;max-width:calc(100vw - 12px);flex-wrap:wrap;box-sizing:border-box;z-index:99999;display:flex;gap:6px;align-items:center;' +
    'background:#111;color:#fff;padding:8px 10px;border-radius:12px;font:13px/1.2 system-ui,sans-serif;' +
    'box-shadow:0 6px 20px rgba(0,0,0,.25);';

  bar.innerHTML =
    `<span style="opacity:.8">Тест ${respondent}</span>` +
    `<button type="button" id="ux-copy" style="background:#2b6cb0;color:#fff;border:0;padding:6px 9px;border-radius:8px;cursor:pointer">Скопировать</button>` +
    `<button type="button" id="ux-dl" style="background:#2f855a;color:#fff;border:0;padding:6px 9px;border-radius:8px;cursor:pointer">Скачать .txt</button>`;

  document.body.appendChild(bar);

  document.getElementById('ux-copy').addEventListener('click', async () => {
    const text = buildReport();
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById('ux-copy').textContent = 'Скопировано ✓';
    } catch {
      prompt('Скопируйте отчёт и отправьте автору теста:', text);
    }
  });

  document.getElementById('ux-dl').addEventListener('click', () => {
    const blob = new Blob([buildReport()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ux-report-${respondent}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });
})();
