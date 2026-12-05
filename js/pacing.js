/*
 * HYROX pace calculator (page /guide-hyrox/allure-pacing/).
 * Target finish time -> average pace per km, Roxzone budget and a time budget per station.
 * Reference splits: Yohan Plier's official results on results.hyrox.com
 *   Open: HYROX Washington D.C. 2025 (1:09:17), Pro: HYROX Vancouver 2025 (1:09:30).
 * No network, no storage. The page shows a pre-computed table when JavaScript does not run.
 */
(function (root) {
    'use strict';

    var NBSP = ' ';

    var STATIONS = [
        'SkiErg, 1 000' + NBSP + 'm',
        'Sled Push, 50' + NBSP + 'm',
        'Sled Pull, 50' + NBSP + 'm',
        'Burpee Broad Jumps, 80' + NBSP + 'm',
        'Rameur, 1 000' + NBSP + 'm',
        'Farmers Carry, 200' + NBSP + 'm',
        'Sandbag Lunges, 100' + NBSP + 'm',
        'Wall Balls, 100 répétitions'
    ];

    // Station times in seconds, in race order, from the two official results above.
    var PROFILES = {
        open: [270, 144, 220, 239, 268, 113, 263, 265],
        pro: [267, 222, 313, 187, 260, 102, 274, 365]
    };

    var LIMITS = {
        minTotal: 45 * 60,
        maxTotal: 4 * 3600,
        minRun: 30,
        maxRun: 65,
        minRox: 3,
        maxRox: 15,
        minStations: 25
    };

    function pad(n) {
        return (n < 10 ? '0' : '') + n;
    }

    // 754 -> "12:34", 4164 -> "1:09:24"
    function fmt(sec) {
        sec = Math.round(sec);
        var h = Math.floor(sec / 3600);
        var m = Math.floor((sec % 3600) / 60);
        var s = sec % 60;
        return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
    }

    // Split an integer total into parts proportional to weights, keeping the exact sum.
    function share(total, weights) {
        var sum = weights.reduce(function (a, b) { return a + b; }, 0);
        var raw = weights.map(function (w) { return total * w / sum; });
        var out = raw.map(Math.floor);
        var left = total - out.reduce(function (a, b) { return a + b; }, 0);
        var order = raw.map(function (r, i) { return { i: i, f: r - Math.floor(r) }; })
            .sort(function (a, b) { return b.f - a.f; });
        for (var k = 0; k < left; k++) out[order[k % order.length].i] += 1;
        return out;
    }

    function validate(totalSec, runPct, roxPct) {
        if (!isFinite(totalSec) || totalSec < LIMITS.minTotal || totalSec > LIMITS.maxTotal) {
            return { field: 'time', msg: 'Indique un temps visé entre 0' + NBSP + 'h' + NBSP + '45 et 4' + NBSP + 'h.' };
        }
        if (!isFinite(runPct) || runPct < LIMITS.minRun || runPct > LIMITS.maxRun) {
            return { field: 'run', msg: 'La part de course doit être comprise entre ' + LIMITS.minRun + NBSP + '% et ' + LIMITS.maxRun + NBSP + '%.' };
        }
        if (!isFinite(roxPct) || roxPct < LIMITS.minRox || roxPct > LIMITS.maxRox) {
            return { field: 'rox', msg: 'La part de Roxzone doit être comprise entre ' + LIMITS.minRox + NBSP + '% et ' + LIMITS.maxRox + NBSP + '%.' };
        }
        if (100 - runPct - roxPct < LIMITS.minStations) {
            return { field: 'run', msg: 'Il doit rester au moins ' + LIMITS.minStations + NBSP + '% du temps pour les ateliers.' };
        }
        return null;
    }

    function compute(totalSec, runPct, roxPct, profile) {
        totalSec = Math.round(totalSec);
        var runTotal = Math.round(totalSec * runPct / 100);
        var rox = Math.round(totalSec * roxPct / 100);
        var stationsTotal = totalSec - runTotal - rox;
        var runs = share(runTotal, [1, 1, 1, 1, 1, 1, 1, 1]);
        var stations = share(stationsTotal, PROFILES[profile] || PROFILES.open);
        var roxEach = share(rox, [1, 1, 1, 1, 1, 1, 1, 1]);
        var rows = [];
        var clock = 0;
        for (var i = 0; i < 8; i++) {
            clock += runs[i];
            rows.push({ kind: 'run', name: 'Course ' + (i + 1) + ', 1' + NBSP + 'km', sec: runs[i], at: clock });
            clock += roxEach[i] + stations[i];
            rows.push({ kind: 'station', name: STATIONS[i], sec: stations[i], rox: roxEach[i], at: clock });
        }
        return {
            total: totalSec,
            runTotal: runTotal,
            perKm: runTotal / 8,
            rox: rox,
            stationsTotal: stationsTotal,
            rows: rows
        };
    }

    function rowsHtml(res) {
        return res.rows.map(function (r) {
            var label = r.kind === 'run' ? r.name : r.name + '<small>précédé de ' + fmt(r.rox) + ' de Roxzone</small>';
            return '<tr class="pc-' + r.kind + '"><th scope="row">' + label + '</th><td>' + fmt(r.sec) + '</td><td>' + fmt(r.at) + '</td></tr>';
        }).join('');
    }

    var api = { compute: compute, validate: validate, fmt: fmt, rowsHtml: rowsHtml, PROFILES: PROFILES, LIMITS: LIMITS };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
        return;
    }

    var doc = root.document;
    var form = doc.getElementById('pacing-form');
    if (!form) return;

    var el = {
        h: doc.getElementById('pc-hours'),
        m: doc.getElementById('pc-minutes'),
        run: doc.getElementById('pc-run'),
        rox: doc.getElementById('pc-rox'),
        error: doc.getElementById('pc-error'),
        result: doc.getElementById('pc-result'),
        perKm: doc.getElementById('pc-perkm'),
        runTotal: doc.getElementById('pc-runtotal'),
        stTotal: doc.getElementById('pc-sttotal'),
        roxTotal: doc.getElementById('pc-roxtotal'),
        stShare: doc.getElementById('pc-stshare'),
        body: doc.getElementById('pc-body'),
        summary: doc.getElementById('pc-summary'),
        wa: doc.getElementById('pc-wa')
    };
    var waBase = el.wa ? el.wa.getAttribute('data-wa-base') : '';

    function num(input) {
        var v = String(input.value).replace(',', '.').trim();
        return v === '' ? NaN : Number(v);
    }

    function profile() {
        var checked = form.querySelector('input[name="profil"]:checked');
        return checked ? checked.value : 'open';
    }

    function clearErrors() {
        [el.h, el.m, el.run, el.rox].forEach(function (i) { i.removeAttribute('aria-invalid'); });
        el.error.textContent = '';
        el.error.hidden = true;
    }

    function update(announce) {
        clearErrors();
        var h = String(el.h.value).trim() === '' ? 0 : num(el.h);
        var m = String(el.m.value).trim() === '' ? 0 : num(el.m);
        var runPct = num(el.run), roxPct = num(el.rox);
        var total = NaN;
        if (isFinite(h) && isFinite(m) && h % 1 === 0 && m % 1 === 0 && h >= 0 && m >= 0 && m <= 59) {
            total = h * 3600 + m * 60;
        }
        var bad = validate(total, runPct, roxPct);
        if (bad) {
            var target = bad.field === 'time' ? [el.h, el.m] : bad.field === 'run' ? [el.run] : [el.rox];
            target.forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
            el.error.textContent = bad.msg;
            el.error.hidden = false;
            el.result.setAttribute('aria-busy', 'true');
            el.result.classList.add('is-stale');
            return;
        }
        el.result.removeAttribute('aria-busy');
        el.result.classList.remove('is-stale');
        var res = compute(total, runPct, roxPct, profile());
        el.perKm.textContent = fmt(res.perKm) + NBSP + '/km';
        el.runTotal.textContent = fmt(res.runTotal);
        el.stTotal.textContent = fmt(res.stationsTotal);
        el.roxTotal.textContent = fmt(res.rox);
        el.stShare.textContent = String(Math.round((100 - runPct - roxPct) * 10) / 10).replace('.', ',') + NBSP + '%';
        el.body.innerHTML = rowsHtml(res);
        if (announce) {
            el.summary.textContent = 'Pour ' + fmt(total) + ' : course à ' + fmt(res.perKm) + ' par kilomètre, ' +
                fmt(res.stationsTotal) + ' d’ateliers et ' + fmt(res.rox) + ' de Roxzone.';
        }
        if (el.wa && waBase) {
            var text = 'Bonjour Yohan, je vise ' + fmt(total) + ' sur ma prochaine HYROX. Le calculateur me donne ' +
                fmt(res.perKm) + ' au km en course. Tu peux m’aider à construire mon plan de course' + NBSP + '?';
            el.wa.href = waBase + encodeURIComponent(text);
        }
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        update(true);
    });
    form.addEventListener('change', function () { update(true); });
    form.addEventListener('input', function () { update(false); });
    form.addEventListener('reset', function () {
        root.setTimeout(function () { update(true); }, 0);
    });
    update(false);
})(typeof window !== 'undefined' ? window : this);
