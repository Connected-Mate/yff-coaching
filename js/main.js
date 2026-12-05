/* ============================================
   YFF COACHING - Main JavaScript
   Progressive enhancement only: every page is complete and readable
   without this file. Nothing here writes page content, titles or metas.
   Loaded with "defer" from the shared <head> (see /_partials/README.md).
   ============================================ */
(function () {
    'use strict';

    var doc = document;
    var body = doc.body;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

    // --- Scroll lock shared by drawer, modal and lightbox ---
    var locks = 0;
    function lockScroll() { locks += 1; body.style.overflow = 'hidden'; }
    function unlockScroll() { locks = Math.max(0, locks - 1); if (!locks) body.style.overflow = ''; }

    // Keep Tab inside an open panel
    function trapTab(container, e) {
        if (e.key !== 'Tab') return;
        var items = Array.prototype.filter.call(container.querySelectorAll(FOCUSABLE), function (el) {
            return el.offsetParent !== null || el === doc.activeElement;
        });
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    // --- Navbar background on scroll + active link for in-page anchors ---
    var navbar = doc.getElementById('navbar');
    var hashLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-link[href^="#"]'));
    var spySections = hashLinks.length ? Array.prototype.slice.call(doc.querySelectorAll('section[id]')) : [];
    var ticking = false;

    function onScroll() {
        ticking = false;
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
        if (!hashLinks.length) return;
        var current = '';
        spySections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 200) current = section.id;
        });
        hashLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    // --- Mobile menu (drawer) ---
    var navToggle = doc.getElementById('navToggle');
    var navMenu = doc.getElementById('navMenu');

    function setMenu(open, returnFocus) {
        if (!navToggle || !navMenu) return;
        var wasOpen = navMenu.classList.contains('open');
        if (open === wasOpen) return;
        navMenu.classList.toggle('open', open);
        navToggle.classList.toggle('active', open);
        body.classList.toggle('nav-open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        // hide the page behind the open drawer from assistive tech (the nav itself stays reachable)
        ['main', 'footer'].forEach(function (sel) {
            var el = doc.querySelector(sel);
            if (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); }
        });
        if (open) {
            lockScroll();
            // the drawer becomes visible on the next frame: focus its first link then
            var firstLink = navMenu.querySelector('a');
            if (firstLink) window.setTimeout(function () {
                if (navMenu.classList.contains('open')) firstLink.focus();
            }, 60);
        } else {
            unlockScroll();
            if (returnFocus) navToggle.focus();
        }
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            setMenu(!navMenu.classList.contains('open'), false);
        });

        navMenu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false, false);
        });

        doc.addEventListener('click', function (e) {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                setMenu(false, false);
            }
        });

        navMenu.addEventListener('keydown', function (e) {
            if (!navMenu.classList.contains('open')) return;
            if (e.key !== 'Tab') return;
            // Tab cycles between the drawer links and the close (toggle) button
            var links = navMenu.querySelectorAll('a');
            var last = links[links.length - 1];
            if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); navToggle.focus(); }
            else if (e.shiftKey && doc.activeElement === links[0]) { e.preventDefault(); navToggle.focus(); }
        });

        navToggle.addEventListener('keydown', function (e) {
            if (!navMenu.classList.contains('open') || e.key !== 'Tab') return;
            var links = navMenu.querySelectorAll('a');
            if (!links.length) return;
            e.preventDefault();
            (e.shiftKey ? links[links.length - 1] : links[0]).focus();
        });

        // Leaving the mobile layout with the drawer open: reset it
        window.addEventListener('resize', function () {
            if (window.innerWidth > 1200) setMenu(false, false);
        });
    }

    // --- Contact modal ---
    // Contact buttons are real links (WhatsApp). With JavaScript they open a small
    // chooser instead; a modified click (new tab) keeps the plain link behaviour.
    var modal = doc.getElementById('contactModal');
    var modalClose = doc.getElementById('modalClose');
    var modalOpener = null;

    function openContact(e) {
        if (!modal) return;
        if (e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
            e.preventDefault();
            modalOpener = e.currentTarget;
        }
        setMenu(false, false);
        if (modal.classList.contains('active')) return;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        lockScroll();
        var target = modal.querySelector('.modal-link') || modalClose;
        if (target) window.setTimeout(function () { target.focus(); }, 60);
    }

    function closeContact() {
        if (!modal || !modal.classList.contains('active')) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        unlockScroll();
        if (modalOpener && modalOpener.focus) modalOpener.focus();
        modalOpener = null;
    }

    if (modal) {
        Array.prototype.forEach.call(doc.querySelectorAll('.open-contact'), function (btn) {
            btn.addEventListener('click', openContact);
        });
        if (modalClose) modalClose.addEventListener('click', closeContact);
        modal.addEventListener('click', function (e) { if (e.target === modal) closeContact(); });
        modal.addEventListener('keydown', function (e) { trapTab(modal, e); });
    }

    // --- Image lightbox (images with .stack-main / .stack-secondary / [data-zoom]) ---
    var lightbox = doc.getElementById('imageLightbox');
    var lightboxClose = doc.getElementById('lightboxClose');
    var lightboxImage = doc.getElementById('lightboxImage');
    var lightboxOpener = null;

    function openLightbox(img) {
        if (!lightbox || !lightboxImage) return;
        lightboxOpener = img;
        lightboxImage.src = img.currentSrc || img.src;
        lightboxImage.alt = img.alt || '';
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        lockScroll();
        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        lightboxImage.removeAttribute('src');
        unlockScroll();
        if (lightboxOpener && lightboxOpener.focus) lightboxOpener.focus();
        lightboxOpener = null;
    }

    if (lightbox && lightboxImage) {
        Array.prototype.forEach.call(doc.querySelectorAll('.stack-main, .stack-secondary, img[data-zoom]'), function (img) {
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', function () { openLightbox(img); });
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img); }
            });
        });
        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
        lightbox.addEventListener('keydown', function (e) { trapTab(lightbox, e); });
    }

    // --- Escape closes whatever is open ---
    doc.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (lightbox && lightbox.classList.contains('active')) closeLightbox();
        else if (modal && modal.classList.contains('active')) closeContact();
        else if (navMenu && navMenu.classList.contains('open')) setMenu(false, true);
    });

    // --- Reveal on scroll (only hidden when the <html> has the "js" class) ---
    var revealEls = doc.querySelectorAll('.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale');
    if (revealEls.length) {
        if ('IntersectionObserver' in window && !reduceMotion) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
            Array.prototype.forEach.call(revealEls, function (el) { observer.observe(el); });
        } else {
            Array.prototype.forEach.call(revealEls, function (el) { el.classList.add('in-view'); });
        }
    }

    // --- Smooth scroll for in-page anchors (native jump when motion is reduced) ---
    Array.prototype.forEach.call(doc.querySelectorAll('a[href^="#"]'), function (anchor) {
        anchor.addEventListener('click', function (e) {
            var id = anchor.getAttribute('href');
            if (!id || id === '#') return;
            var target;
            try { target = doc.querySelector(id); } catch (err) { return; }
            if (!target) return;
            e.preventDefault();
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 80,
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
            if (history.replaceState) history.replaceState(null, '', id);
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    });

    // --- Decorative hero particles + light parallax (home hero only, motion allowed) ---
    var particles = doc.getElementById('particles');
    if (particles && !reduceMotion) {
        var frag = doc.createDocumentFragment();
        for (var i = 0; i < 15; i += 1) {
            var p = doc.createElement('div');
            var size = Math.random() * 3 + 1;
            p.style.cssText = 'position:absolute;width:' + size + 'px;height:' + size + 'px;' +
                'background:rgba(230,48,25,' + (Math.random() * 0.25 + 0.08) + ');border-radius:50%;' +
                'top:' + (Math.random() * 100) + '%;left:' + (Math.random() * 100) + '%;' +
                'animation:floatP ' + (Math.random() * 5 + 4) + 's ease-in-out infinite ' + (Math.random() * 3) + 's;';
            frag.appendChild(p);
        }
        particles.appendChild(frag);
        var style = doc.createElement('style');
        style.textContent = '@keyframes floatP{0%,100%{transform:translate(0,0);opacity:.2}' +
            '33%{transform:translate(' + (Math.random() * 30 - 15) + 'px,' + (Math.random() * -40) + 'px);opacity:.5}' +
            '66%{transform:translate(' + (Math.random() * -20) + 'px,' + (Math.random() * -50) + 'px);opacity:.3}}';
        doc.head.appendChild(style);
    }

    var heroImg = doc.querySelector('.hero-img-wrapper');
    if (heroImg && !reduceMotion && window.matchMedia('(min-width: 769px)').matches) {
        window.addEventListener('scroll', function () {
            if (window.scrollY < window.innerHeight) {
                heroImg.style.transform = 'translateY(' + (window.scrollY * 0.06) + 'px)';
            }
        }, { passive: true });
    }
})();
