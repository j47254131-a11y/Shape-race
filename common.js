(function () {
  const cfg = window.APP_CONFIG || {};
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_KEY) {
    console.error('config.js의 SUPABASE_URL 또는 SUPABASE_KEY가 비어 있습니다.');
  }

  const supabaseLib = window.supabase;
  const db = supabaseLib
    ? supabaseLib.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false }
      })
    : null;

  let clockOffset = 0;

  function syncClock(serverNow) {
    if (!serverNow) return;
    const ms = new Date(serverNow).getTime();
    if (!Number.isNaN(ms)) {
      clockOffset = ms - Date.now();
    }
  }

  function nowMs() {
    return Date.now() + clockOffset;
  }

  async function call(fnName, params = {}) {
    if (!db) {
      throw new Error('Supabase 클라이언트가 초기화되지 않았습니다. config.js를 확인해 주세요.');
    }
    const { data, error } = await db.rpc(fnName, params);
    if (error) {
      throw new Error(error.message || fnName + ' 호출 실패');
    }
    if (data && data.server_now) {
      syncClock(data.server_now);
    }
    return data;
  }

  function watch(roomId, onChange) {
    if (!db || !roomId) {
      return { unsubscribe() {} };
    }

    const channel = db
      .channel('shape-race-' + roomId + '-' + Math.random().toString(36).slice(2, 8))
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'rooms', filter: 'id=eq.' + roomId },
        (payload) => onChange('rooms', payload)
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'players', filter: 'room_id=eq.' + roomId },
        (payload) => onChange('players', payload)
      )
      .subscribe();

    return {
      unsubscribe() {
        db.removeChannel(channel);
      }
    };
  }

  function toast(msg) {
    let node = document.getElementById('sr-toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'sr-toast';
      node.className = 'toast';
      document.body.appendChild(node);
    }
    node.textContent = msg;
    node.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      node.classList.remove('show');
    }, 2400);
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null) return;
      if (k === 'className') {
        node.className = v;
      } else if (k === 'text') {
        node.textContent = v;
      } else if (k === 'html') {
        node.innerHTML = v;
      } else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else {
        node.setAttribute(k, String(v));
      }
    });

    const list = Array.isArray(children) ? children : [children];
    list.forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      if (typeof child === 'string' || typeof child === 'number') {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    });
    return node;
  }

  const AVATAR_MAP = {
    panda: '🐼',
    fox: '🦊',
    frog: '🐸',
    bunny: '🐰',
    tiger: '🐯',
    penguin: '🐧'
  };

  function avatarEl(key, sizeClass = '') {
    const safeKey = AVATAR_MAP[key] ? key : 'panda';
    const cls = ['avatar', 'av-' + safeKey, sizeClass].filter(Boolean).join(' ');
    return el('span', { className: cls, text: AVATAR_MAP[safeKey] });
  }

  function fmtTime(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  window.SR = {
    db,
    call,
    watch,
    toast,
    el,
    avatarEl,
    avatarEmoji: (k) => AVATAR_MAP[k] || '🐼',
    avatarList: () => Object.keys(AVATAR_MAP),
    nowMs,
    fmtTime
  };
})();
