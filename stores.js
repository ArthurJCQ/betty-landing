// Store pages of the app, shared by / and /app. Leave a URL empty while the app
// is not on that store: its links then stay disabled.
var APP_STORE_URL = 'https://apps.apple.com/fr/app/betty-pronos-au-bureau/id6838358344';
var GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=dev.artysan.betty';
var ANDROID_PACKAGE = 'dev.artysan.betty';

var BettyStores = (function () {
    var ua = navigator.userAgent || '';
    var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    var platform = ios ? 'ios' : android ? 'android' : 'desktop';

    // iOS opens apps.apple.com links in the App Store app by itself. On Android an
    // intent opens the Play Store app directly, and falls back to the web page
    // when there is none (or the browser ignores intents).
    function playHref() {
        if (!android || !GOOGLE_PLAY_URL) {
            return GOOGLE_PLAY_URL;
        }
        return 'intent://details?id=' + ANDROID_PACKAGE + '#Intent;scheme=market;package=com.android.vending;'
            + 'S.browser_fallback_url=' + encodeURIComponent(GOOGLE_PLAY_URL) + ';end';
    }

    // Points every <a data-store="app-store|google-play"> to its store.
    function wireLinks() {
        var hrefs = { 'app-store': APP_STORE_URL, 'google-play': playHref() };
        Array.prototype.forEach.call(document.querySelectorAll('a[data-store]'), function (a) {
            var href = hrefs[a.getAttribute('data-store')];
            if (href) {
                a.href = href;
                a.removeAttribute('aria-disabled');
            }
        });
    }

    // Lets the pages show a phone only its own store (html.ios / html.android).
    document.documentElement.classList.add(platform);

    return {
        platform: platform,
        // The store of this phone, for redirects without a tap ('' on a computer).
        ownStore: ios ? APP_STORE_URL : android ? GOOGLE_PLAY_URL : '',
        wireLinks: wireLinks
    };
})();
