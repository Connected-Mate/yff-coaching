/*
 * YFF Coaching - click events for Umami (cookieless audience measurement).
 *
 * One delegated click listener for the whole site. Nothing here can break a page:
 * if Umami is blocked, not loaded yet, refused by the visitor or throws, the click
 * simply goes on as usual.
 *
 * Events (each carries `location` = where on the page, and `page` = the path):
 *   contact_open      a contact button that opens the contact chooser (.open-contact)
 *   whatsapp_click    any wa.me / WhatsApp link
 *   instagram_click   any Instagram link
 *   phone_click       tel: links
 *   email_click       mailto: links
 *   directions_click  map links (Google Maps, Apple Maps, Waze, OpenStreetMap)
 *   booking_click     links tagged data-book (sent in addition to the event above)
 *   language_switch   the FR/EN link (.lang-switch)
 *
 * The opt-out button on /confidentialite/ ([data-analytics-optout]) is handled here too.
 */
(function () {
    'use strict';

    var OPT_OUT_KEY = 'umami.disabled'; // key read by the Umami script itself

    function optedOut() {
        try { return window.localStorage.getItem(OPT_OUT_KEY) === '1'; } catch (e) { return false; }
    }

    function track(name, data) {
        try {
            if (optedOut()) return;
            var u = window.umami;
            if (u && typeof u.track === 'function') u.track(name, data);
        } catch (e) { /* tracker blocked or failing: never disturb the visitor */ }
    }

    // Where on the page the click happened.
    function area(el) {
        if (!el.closest) return 'content';
        if (el.closest('#contactModal')) return 'modal';
        if (el.closest('#navbar')) return 'nav';
        if (el.closest('footer')) return 'footer';
        if (el.closest('.cta-band')) return 'cta';
        if (el.closest('.page-hero, #hero')) return 'hero';
        if (el.closest('.faq')) return 'faq';
        var section = el.closest('section[id]');
        return section ? section.id : 'content';
    }

    function kind(link) {
        var href = link.getAttribute('href') || '';
        if (/^tel:/i.test(href)) return 'phone_click';
        if (/^mailto:/i.test(href)) return 'email_click';
        var host = '';
        var path = '';
        try {
            var url = new URL(href, window.location.href);
            host = url.hostname.toLowerCase();
            path = url.pathname;
        } catch (e) { return null; }
        if (host === 'wa.me' || /(^|\.)whatsapp\.com$/.test(host)) return 'whatsapp_click';
        if (/(^|\.)instagram\.com$/.test(host) || host === 'ig.me') return 'instagram_click';
        if (host === 'maps.app.goo.gl' || host === 'maps.apple.com' || host === 'maps.google.com' ||
            host === 'waze.com' || host === 'www.waze.com' ||
            (/(^|\.)google\.[a-z.]+$/.test(host) && /^\/maps(\/|$)/.test(path)) ||
            (host === 'goo.gl' && /^\/maps(\/|$)/.test(path)) ||
            (/(^|\.)openstreetmap\.org$/.test(host))) return 'directions_click';
        return null;
    }

    function onClick(e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var link = t.closest('a[href]');
        if (!link) return;

        var data = { location: area(link), page: window.location.pathname };

        if (link.classList.contains('lang-switch')) {
            data.to = link.getAttribute('hreflang') || '';
            track('language_switch', data);
            return;
        }

        // A contact button opens the chooser only when the chooser is on the page and the click
        // is a plain one (same rule as js/main.js). Otherwise the link goes straight to WhatsApp.
        var plain = !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0);
        var name = (link.classList.contains('open-contact') && plain && document.getElementById('contactModal'))
            ? 'contact_open'
            : kind(link);

        if (name) track(name, data);
        if (link.hasAttribute('data-book')) track('booking_click', data);
    }

    // Capture phase: runs before any other handler, whatever that handler does with the event.
    document.addEventListener('click', onClick, true);

    // --- Opt-out button (privacy page) ---
    function initOptOut() {
        var buttons = document.querySelectorAll('[data-analytics-optout]');
        if (!buttons.length) return;
        var status = document.querySelector('[data-analytics-status]');
        var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
        var text = en ? {
            on: 'You have not turned off audience measurement on this device.',
            off: 'Audience measurement is turned off on this device.',
            refuse: 'Turn off audience measurement',
            allow: 'Turn audience measurement back on',
            error: 'Your browser blocks local storage: turn on “Do Not Track” in its settings instead.'
        } : {
            on: 'Tu n’as pas refusé la mesure d’audience sur cet appareil.',
            off: 'La mesure d’audience est désactivée sur cet appareil.',
            refuse: 'Refuser la mesure d’audience',
            allow: 'Réactiver la mesure d’audience',
            error: 'Ton navigateur bloque l’enregistrement du choix : active plutôt l’option « Ne pas me pister » dans ses réglages.'
        };

        function render(error) {
            var off = optedOut();
            if (status) status.textContent = error ? text.error : (off ? text.off : text.on);
            Array.prototype.forEach.call(buttons, function (b) {
                b.hidden = false;
                b.textContent = off ? text.allow : text.refuse;
                b.setAttribute('aria-pressed', off ? 'true' : 'false');
            });
        }

        Array.prototype.forEach.call(buttons, function (b) {
            b.addEventListener('click', function () {
                var failed = false;
                try {
                    if (optedOut()) window.localStorage.removeItem(OPT_OUT_KEY);
                    else window.localStorage.setItem(OPT_OUT_KEY, '1');
                } catch (e) { failed = true; }
                render(failed);
            });
        });
        render(false);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initOptOut);
    else initOptOut();
})();
