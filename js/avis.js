/* Avis Google : la bande défile doucement toute seule, en boucle.
   Elle s'arrête dès qu'on la survole, la touche, la fait défiler ou y entre au clavier,
   et reprend ensuite. Rien ne bouge si le visiteur a demandé moins d'animations. */
(function () {
    'use strict';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var rails = document.querySelectorAll('.avis-rail');
    if (!rails.length) return;

    Array.prototype.forEach.call(rails, function (rail) {
        if (rail.dataset.ready) return;
        rail.dataset.ready = '1';
        var track = rail.querySelector('.avis-track');
        if (!track) return;
        // The second copy of the cards exists only to make the loop seamless
        Array.prototype.forEach.call(track.querySelectorAll('.avis-card[aria-hidden="true"]'), function (c) {
            c.setAttribute('inert', '');
        });
        if (reduce) {
            rail.classList.add('avis-rail--static');
            return;
        }

        var SPEED = 0.028; // px per ms, about 28 px per second
        var pos = rail.scrollLeft;
        var hover = false, focus = false, holdUntil = 0, visible = false, last = 0, raf = 0;

        function half() { return track.scrollWidth / 2; }
        function hold(ms) { holdUntil = Date.now() + ms; pos = rail.scrollLeft; }

        rail.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
        rail.addEventListener('pointerleave', function () { hover = false; pos = rail.scrollLeft; });
        rail.addEventListener('focusin', function () { focus = true; });
        rail.addEventListener('focusout', function () { focus = false; pos = rail.scrollLeft; });
        rail.addEventListener('touchstart', function () { hold(6000); }, { passive: true });
        rail.addEventListener('wheel', function () { hold(4000); }, { passive: true });
        rail.addEventListener('keydown', function () { hold(6000); });

        function frame(t) {
            raf = 0;
            if (!visible) return;
            var dt = last ? Math.min(t - last, 50) : 0;
            last = t;
            if (!hover && !focus && Date.now() > holdUntil) {
                var h = half();
                // A manual scroll moved us: continue from there
                if (Math.abs(rail.scrollLeft - pos) > 2) pos = rail.scrollLeft;
                pos += dt * SPEED;
                if (h > 0 && pos >= h) pos -= h;
                rail.scrollLeft = pos;
            } else {
                var hh = half();
                if (hh > 0 && rail.scrollLeft >= hh) rail.scrollLeft -= hh;
                pos = rail.scrollLeft;
            }
            raf = requestAnimationFrame(frame);
        }

        function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (visible) start();
            }).observe(rail);
        } else {
            visible = true;
            start();
        }
    });
})();
