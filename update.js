(function () {
  'use strict';

  if (!('serviceWorker' in navigator)) return;

  var notice = null;
  var button = null;
  var reloading = false;

  var CSS =
    '.update-notice{position:fixed;left:50%;bottom:18px;transform:translate(-50%,20px);z-index:80;' +
      'display:flex;align-items:center;gap:12px;width:calc(100% - 32px);max-width:520px;' +
      'padding:12px 14px 12px 16px;border-radius:16px;' +
      'background:linear-gradient(135deg,rgba(56,189,248,0.18),rgba(167,139,250,0.18)),var(--card-2);' +
      'border:1px solid rgba(56,189,248,0.4);box-shadow:0 18px 40px rgba(0,0,0,0.45);' +
      'opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease;}' +
    '.update-notice[hidden]{display:none!important;}' +
    '.update-notice.show{opacity:1;transform:translate(-50%,0);pointer-events:auto;}' +
    '.update-notice-dot{flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px rgba(56,189,248,0.22);}' +
    '.update-notice-txt{flex:1 1 auto;min-width:0;font-size:.9rem;font-weight:700;color:var(--text);line-height:1.45;}' +
    '.update-notice-btn{flex:0 0 auto;border:0;cursor:pointer;font:inherit;font-size:.84rem;font-weight:700;' +
      'color:#fff;padding:9px 18px;border-radius:99px;white-space:nowrap;' +
      'background:linear-gradient(135deg,var(--accent),var(--accent-2));' +
      'box-shadow:0 8px 18px rgba(56,189,248,0.32);}' +
    '.update-notice-btn:active{transform:scale(.96);}' +
    '.update-notice-close{flex:0 0 auto;width:28px;height:28px;border-radius:50%;border:1px solid var(--line);' +
      'background:transparent;color:var(--muted);font:inherit;font-size:.85rem;line-height:1;cursor:pointer;display:grid;place-items:center;}';

  function injectCss() {
    if (document.getElementById('updateNoticeStyle')) return;
    var st = document.createElement('style');
    st.id = 'updateNoticeStyle';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function build() {
    if (notice) return notice;
    injectCss();
    notice = document.createElement('div');
    notice.id = 'updateNotice';
    notice.className = 'update-notice';
    notice.hidden = true;
    notice.setAttribute('role', 'status');

    var dot = document.createElement('span');
    dot.className = 'update-notice-dot';
    dot.setAttribute('aria-hidden', 'true');

    var txt = document.createElement('span');
    txt.className = 'update-notice-txt';
    txt.textContent = 'አዲስ እትም አለ።';

    button = document.createElement('button');
    button.type = 'button';
    button.className = 'update-notice-btn';
    button.id = 'updateNoticeBtn';
    button.textContent = 'አደስ';
    button.addEventListener('click', function () {
      if (reloading) return;
      reloading = true;
      button.disabled = true;
      button.textContent = 'በመጫን ላይ…';
      try {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          setTimeout(function () { window.location.reload(); }, 150);
        }).catch(function () { window.location.reload(); });
      } catch (e) {
        window.location.reload();
      }
    });

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'update-notice-close';
    close.setAttribute('aria-label', 'ዘጋ');
    close.textContent = '✕';
    close.addEventListener('click', function () {
      hide();
    });

    notice.appendChild(dot);
    notice.appendChild(txt);
    notice.appendChild(button);
    notice.appendChild(close);
    document.body.appendChild(notice);
    return notice;
  }

  function show() {
    var el = build();
    el.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('show'); });
    });
  }

  function hide() {
    if (!notice) return;
    notice.classList.remove('show');
    setTimeout(function () { notice.hidden = true; }, 260);
  }

  var hadController = !!navigator.serviceWorker.controller;

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadController || reloading) return;
    hadController = true;
    show();
  });

  function watch(reg) {
    if (!reg) return;
    if (reg.waiting && navigator.serviceWorker.controller) show();
    reg.addEventListener('updatefound', function () {
      var sw = reg.installing;
      if (!sw) return;
      sw.addEventListener('statechange', function () {
        if (sw.state === 'installed' && navigator.serviceWorker.controller) show();
      });
    });
  }

  navigator.serviceWorker.ready.then(function (reg) {
    watch(reg);
    if (reg.waiting && navigator.serviceWorker.controller) show();
    function check() {
      try { reg.update(); } catch (e) {}
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') check();
    });
    window.addEventListener('load', check);
    setInterval(check, 60000);
  }).catch(function () {});
})();
