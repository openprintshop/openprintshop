// Shared language preference for the Telegram Mini App and the desktop admin.
(function () {
  'use strict';

  var storageKey = 'openprintshop.locale';
  var url = new URL(window.location.href);
  var requested = url.searchParams.get('lang');
  var saved;

  function supported(language) {
    return language === 'en' || language === 'ru';
  }

  try {
    if (supported(requested)) window.localStorage.setItem(storageKey, requested);
    saved = window.localStorage.getItem(storageKey);
  } catch (error) {
    // Some embedded browsers block storage. The current URL still selects the language.
  }

  var lang = supported(requested) ? requested : supported(saved) ? saved : 'ru';
  document.documentElement.lang = lang;

  window.PSLocale = Object.freeze({
    lang: lang,
    t: function (russian, english) { return lang === 'en' ? english : russian; },
    switchUrl: function (language) {
      var next = new URL(window.location.href);
      if (supported(language)) next.searchParams.set('lang', language);
      return next.href;
    }
  });
})();
