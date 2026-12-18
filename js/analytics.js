/* Portfolio analytics: opt-in only; no external analytics code before consent. */
(() => {
  'use strict';
  const ID = 'G-8KYX2CW379';
  const KEY = 'er-analytics-consent-v1';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const flag = 'ga-disable-' + ID;
  const live = location.protocol === 'https:' && location.hostname === 'robertson-portfolio.netlify.app' && !location.pathname.endsWith('/privacy.html');
  let loaded = false;
  window[flag] = true;
  const denied = {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  function readChoice() {
    try {
      const entry = JSON.parse(localStorage.getItem(KEY));
      return entry && ['allow','decline'].includes(entry.choice) && Number.isFinite(entry.at) &&
        Date.now() >= entry.at && Date.now() - entry.at < MAX_AGE ? entry.choice : null;
    } catch (_) { return null; }
  }
  function saveChoice(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({choice,at:Date.now()})); } catch (_) {}
  }
  function clearAnalyticsCookies() {
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name) && name !== '_gid' && name !== '_gat') continue;
      const expires = name + '=; Max-Age=0; Path=/';
      document.cookie = expires;
      document.cookie = expires + '; Domain=' + location.hostname;
    }
  }
  function cleanUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.origin + url.pathname : '';
    } catch (_) { return ''; }
  }
  function startAnalytics() {
    if (!live || loaded) return;
    loaded = true;
    window[flag] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent','default',denied);
    window.gtag('consent','update',{...denied,analytics_storage:'granted'});
    window.gtag('set','allow_google_signals',false);
    window.gtag('set','allow_ad_personalization_signals',false);
    window.gtag('js',new Date());
    window.gtag('config',ID,{page_location:cleanUrl(location.href),page_referrer:cleanUrl(document.referrer)});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(tag);
  }
  const settings = document.querySelector('[data-analytics-settings]');
  const status = document.querySelector('[data-analytics-status]');
  const panel = document.querySelector('[data-analytics-panel]');
  const allow = document.querySelector('[data-analytics-allow]');
  const decline = document.querySelector('[data-analytics-decline]');
  if (!settings || !status || !panel || !allow || !decline) return;
  settings.hidden = false;
  function setStatus(choice) {
    status.textContent = choice === 'allow' ? 'Analytics allowed' : choice === 'decline' ? 'Analytics declined' : 'Analytics not enabled';
  }
  let choice = readChoice();
  setStatus(choice);
  panel.hidden = choice !== null;
  if (choice === 'allow') startAnalytics();
  else clearAnalyticsCookies();
  function apply(next) {
    const wasLoaded = loaded;
    choice = next;
    saveChoice(next);
    if (next === 'allow') startAnalytics();
    else {
      window[flag] = true;
      if (wasLoaded) window.gtag('consent','update',denied);
      clearAnalyticsCookies();
    }
    setStatus(next);
    panel.hidden = true;
    settings.focus({preventScroll:true});
    // Remove the already-loaded Google runtime when consent is withdrawn.
    if (next === 'decline' && wasLoaded) location.reload();
  }
  settings.addEventListener('click',() => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) allow.focus();
  });
  allow.addEventListener('click',() => apply('allow'));
  decline.addEventListener('click',() => apply('decline'));
  window.addEventListener('storage',event => {
    if (event.key !== KEY && event.key !== null) return;
    const next = readChoice();
    if (next !== choice) {
      if (next !== 'allow') {
        window[flag] = true;
        if (loaded) window.gtag('consent','update',denied);
        clearAnalyticsCookies();
      }
      choice = next;
      setStatus(choice);
      panel.hidden = choice !== null;
      if (loaded && next !== 'allow') location.reload();
      else if (next === 'allow') startAnalytics();
    }
  });
})();
