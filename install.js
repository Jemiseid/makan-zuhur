(function () {
  'use strict';

  var DISMISS_KEY = 'makan-zuhur-install-dismissed';
  var deferredPrompt = null;
  var banner = null;

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function wasDismissed() {
    try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; }
  }

  var CSS =
    '.install-banner{' +
      'display:flex;align-items:center;gap:12px;' +
      'margin:0 0 16px;padding:14px 16px;' +
      'border-radius:18px;border:1px solid rgba(56,189,248,0.35);' +
      'background:linear-gradient(135deg,rgba(56,189,248,0.16),rgba(167,139,250,0.16)),var(--card);' +
      'box-shadow:0 14px 30px rgba(0,0,0,0.28);' +
      'animation:installRise .35s ease both;' +
    '}' +
    '.install-banner[hidden]{display:none!important;}' +
    '.install-banner-ico{flex:0 0 auto;width:42px;height:42px;border-radius:12px;overflow:hidden;display:grid;place-items:center;background:linear-gradient(135deg,#38bdf8,#a78bfa);}' +
    '.install-banner-ico img{width:100%;height:100%;display:block;}' +
    '.install-banner-txt{flex:1 1 auto;min-width:0;}' +
    '.install-banner-title{display:block;font-size:.95rem;font-weight:700;line-height:1.4;color:var(--text);}' +
    '.install-banner-sub{display:block;font-size:.78rem;line-height:1.55;color:var(--muted);}' +
    '.install-banner-btn{flex:0 0 auto;border:0;cursor:pointer;font:inherit;font-size:.84rem;font-weight:700;' +
      'color:#fff;padding:10px 16px;border-radius:99px;white-space:nowrap;' +
      'background:linear-gradient(135deg,var(--accent),var(--accent-2));' +
      'box-shadow:0 8px 18px rgba(56,189,248,0.32);transition:transform .15s ease;}' +
    '.install-banner-btn:active{transform:scale(.96);}' +
    '.install-banner-btn:disabled{opacity:.65;cursor:default;}' +
    '.install-banner-close{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);' +
      'background:transparent;color:var(--muted);font:inherit;font-size:.9rem;line-height:1;cursor:pointer;display:grid;place-items:center;}' +
    '.install-banner-close:hover{color:var(--text);border-color:var(--accent);}' +
    '@keyframes installRise{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:none;}}' +
    '@media (max-width:420px){' +
      '.install-banner{flex-wrap:wrap;}' +
      '.install-banner-txt{flex-basis:calc(100% - 100px);}' +
      '.install-banner-btn{flex:1 1 100%;order:5;padding:11px 16px;}' +
    '}';

  function injectCss() {
    if (document.getElementById('installBannerStyle')) return;
    var st = document.createElement('style');
    st.id = 'installBannerStyle';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function buildBanner() {
    if (banner) return banner;
    injectCss();
    banner = document.createElement('div');
    banner.id = 'installBanner';
    banner.className = 'install-banner';
    banner.hidden = true;
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'ወደ ስልክ ጫን');

    var ico = document.createElement('div');
    ico.className = 'install-banner-ico';
    var img = document.createElement('img');
    img.src = 'icons/icon-192.png';
    img.alt = '';
    img.width = 42;
    img.height = 42;
    ico.appendChild(img);

    var txt = document.createElement('div');
    txt.className = 'install-banner-txt';
    var title = document.createElement('span');
    title.className = 'install-banner-title';
    title.textContent = 'መካነ ዙሁርን ወደ ስልክ ጫን';
    var sub = document.createElement('span');
    sub.className = 'install-banner-sub';
    sub.textContent = 'እንደ አፕ ሆኖ ይከፈታል፤ ያለ ኢንተርኔትም ይሰራል።';
    txt.appendChild(title);
    txt.appendChild(sub);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'install-banner-btn';
    btn.id = 'installBannerBtn';
    btn.textContent = 'ወደ ስልክ ጫን';
    btn.addEventListener('click', onInstallClick);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'install-banner-close';
    close.setAttribute('aria-label', 'ዘጋ');
    close.textContent = '✕';
    close.addEventListener('click', function () {
      hideBanner();
      try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) {}
    });

    banner.appendChild(ico);
    banner.appendChild(txt);
    banner.appendChild(btn);
    banner.appendChild(close);

    var app = document.querySelector('.app');
    var topbar = document.querySelector('.topbar');
    if (app && topbar && topbar.parentNode === app) {
      app.insertBefore(banner, topbar.nextSibling);
    } else if (app) {
      app.insertBefore(banner, app.firstChild);
    } else {
      document.body.appendChild(banner);
    }
    return banner;
  }

  function showBanner() {
    if (isStandalone() || wasDismissed()) return;
    if (!deferredPrompt) return;
    buildBanner().hidden = false;
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  function onInstallClick() {
    if (!deferredPrompt) return;
    var btn = document.getElementById('installBannerBtn');
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    if (btn) btn.disabled = true;
    hideBanner();
    try {
      promptEvent.prompt();
      if (promptEvent.userChoice && typeof promptEvent.userChoice.then === 'function') {
        promptEvent.userChoice.then(function () {
          if (btn) btn.disabled = false;
        }, function () {
          if (btn) btn.disabled = false;
        });
      }
    } catch (e) {
      if (btn) btn.disabled = false;
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    showBanner();
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    hideBanner();
  });

  window.addEventListener('load', function () {
    if (deferredPrompt && !isStandalone() && !wasDismissed()) showBanner();
  });
})();
